import React, { useState, useEffect } from 'react';
import { api } from './services/api';
import ProductCatalog from './components/ProductCatalog';
import CartDrawer from './components/CartDrawer';
import OrderTracker from './components/OrderTracker';

export default function App() {
  const [user, setUser] = useState(localStorage.getItem('ecom_user') || '');
  const [activeTab, setActiveTab] = useState('catalog');
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState({ items: [], total_items: 0, total_amount: 0 });
  const [orders, setOrders] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [authForm, setAuthForm] = useState({ username: '', password: '', email: '', shipping_address: '' });
  const [isRegister, setIsRegister] = useState(false);
  const [toast, setToast] = useState('');

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  useEffect(() => {
    api.getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    api.getProducts(selectedCategory, searchQuery).then(setProducts).catch(() => {});
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    if (user) {
      api.getCart().then(setCart).catch(() => {});
      api.getOrders().then(setOrders).catch(() => {});
    }
  }, [user]);

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      const data = isRegister
        ? await api.register(authForm)
        : await api.login(authForm.username, authForm.password);
      localStorage.setItem('ecom_token', data.token);
      localStorage.setItem('ecom_user', data.username);
      setUser(data.username);
      notify(`Welcome, ${data.username}!`);
    } catch (err) {
      notify(err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('ecom_token');
    localStorage.removeItem('ecom_user');
    setUser('');
    setCart({ items: [], total_items: 0, total_amount: 0 });
    setOrders([]);
  };

  const handleAddToCart = async (productId) => {
    if (!user) {
      setActiveTab('auth');
      notify('Please sign in to add items to your cart.');
      return;
    }
    try {
      const updated = await api.addToCart(productId, 1);
      setCart(updated);
      notify('Added to cart!');
    } catch (err) {
      notify(err.message);
    }
  };

  const handleCheckout = async (shippingAddress) => {
    try {
      const order = await api.checkout(shippingAddress);
      setCart({ items: [], total_items: 0, total_amount: 0 });
      setOrders((prev) => [order, ...prev]);
      setShowCart(false);
      setActiveTab('orders');
      notify(`Order ${order.order_number} confirmed!`);
    } catch (err) {
      notify(err.message);
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand" onClick={() => setActiveTab('catalog')}>
          🛒 ShopSphere <small>Django REST + React</small>
        </div>
        <nav className="nav-links">
          <button className={activeTab === 'catalog' ? 'active' : ''} onClick={() => setActiveTab('catalog')}>
            Catalog
          </button>
          {user && (
            <button className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}>
              My Orders ({orders.length})
            </button>
          )}
          <button className="btn-cart" onClick={() => setShowCart(true)}>
            Cart ({cart.total_items || 0})
          </button>
          {user ? (
            <button className="btn-outline" onClick={handleLogout}>Logout ({user})</button>
          ) : (
            <button className="btn-primary" onClick={() => setActiveTab('auth')}>Sign In</button>
          )}
        </nav>
      </header>

      {toast && <div className="toast-banner">{toast}</div>}

      <main className="main-content">
        {activeTab === 'catalog' && (
          <ProductCatalog
            products={products}
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onAddToCart={handleAddToCart}
          />
        )}

        {activeTab === 'orders' && <OrderTracker orders={orders} />}

        {activeTab === 'auth' && (
          <div className="auth-card">
            <h2>{isRegister ? 'Create Customer Account' : 'Customer Sign In'}</h2>
            <form onSubmit={handleAuth}>
              <input
                type="text"
                placeholder="Username"
                required
                value={authForm.username}
                onChange={(e) => setAuthForm({ ...authForm, username: e.target.value })}
              />
              {isRegister && (
                <>
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    value={authForm.email}
                    onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Shipping Address"
                    value={authForm.shipping_address}
                    onChange={(e) => setAuthForm({ ...authForm, shipping_address: e.target.value })}
                  />
                </>
              )}
              <input
                type="password"
                placeholder="Password"
                required
                value={authForm.password}
                onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
              />
              <button type="submit" className="btn-primary full-width">
                {isRegister ? 'Register & Sign In' : 'Sign In'}
              </button>
            </form>
            <p className="toggle-auth" onClick={() => setIsRegister(!isRegister)}>
              {isRegister ? 'Already have an account? Sign In' : 'New customer? Create an account'}
            </p>
          </div>
        )}
      </main>

      {showCart && (
        <CartDrawer
          cart={cart}
          onUpdateQty={(id, qty) => api.updateCartItem(id, qty).then(setCart)}
          onRemoveItem={(id) => api.removeCartItem(id).then(setCart)}
          onCheckout={handleCheckout}
          onClose={() => setShowCart(false)}
        />
      )}
    </div>
  );
}
