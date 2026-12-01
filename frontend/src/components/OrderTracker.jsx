import React from 'react';

export default function OrderTracker({ orders }) {
  const stages = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED'];

  return (
    <section className="orders-section">
      <h2>Order History & Live Tracking</h2>
      {orders.length === 0 ? (
        <p className="empty-msg">No orders placed yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <strong>{order.order_number}</strong>
                  <span className="muted"> • {new Date(order.created_at).toLocaleDateString()}</span>
                </div>
                <span className={`status-badge status-${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>

              <div className="progress-track">
                {stages.map((st, idx) => {
                  const activeIdx = stages.indexOf(order.status);
                  const reached = idx <= activeIdx;
                  return (
                    <div key={st} className={`track-step ${reached ? 'reached' : ''}`}>
                      <span className="dot" />
                      <small>{st}</small>
                    </div>
                  );
                })}
              </div>

              <div className="order-items">
                {order.items.map((item) => (
                  <div key={item.id} className="order-line">
                    <span>{item.product_name} × {item.quantity}</span>
                    <span>${Number(item.subtotal).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="order-total">
                <span>Ship to: {order.shipping_address}</span>
                <strong>Total: ${Number(order.total_amount).toFixed(2)}</strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
