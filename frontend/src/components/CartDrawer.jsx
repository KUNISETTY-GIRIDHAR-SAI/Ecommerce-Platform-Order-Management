import React, { useState } from 'react';

export default function CartDrawer({ cart, onUpdateQty, onRemoveItem, onCheckout, onClose }) {
  const [address, setAddress] = useState('');

  return (
    <div className="drawer-overlay">
      <div className="drawer">
        <div className="drawer-header">
          <h2>Shopping Cart ({cart.total_items || 0})</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <div className="drawer-body">
          {(!cart.items || cart.items.length === 0) ? (
            <p className="empty-msg">Your cart is empty. Add items from the catalog.</p>
          ) : (
            cart.items.map((item) => (
              <div key={item.id} className="cart-item">
                <div>
                  <h4>{item.product_name}</h4>
                  <span className="muted">${Number(item.unit_price).toFixed(2)} each</span>
                </div>
                <div className="cart-actions">
                  <button onClick={() => onUpdateQty(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onUpdateQty(item.id, item.quantity + 1)}>+</button>
                  <button className="btn-danger" onClick={() => onRemoveItem(item.id)}>Remove</button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.items && cart.items.length > 0 && (
          <div className="drawer-footer">
            <div className="total-row">
              <span>Total:</span>
              <strong>${Number(cart.total_amount || 0).toFixed(2)}</strong>
            </div>
            <input
              type="text"
              className="address-input"
              placeholder="Shipping address (optional if saved in profile)"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <button className="btn-checkout" onClick={() => onCheckout(address)}>
              Complete Order Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
