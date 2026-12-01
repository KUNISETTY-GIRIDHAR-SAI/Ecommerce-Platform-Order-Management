const API_BASE = 'http://127.0.0.1:8000/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('ecom_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Token ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.detail || 'API request failed');
  }
  return data;
}

export const api = {
  // Store & Catalog
  getCategories: () => request('/store/categories/'),
  getProducts: (category = '', search = '') => {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (search) params.append('search', search);
    const qs = params.toString();
    return request(`/store/products/${qs ? `?${qs}` : ''}`);
  },

  // Auth & Profile
  login: (username, password) =>
    request('/auth/login/', { method: 'POST', body: JSON.stringify({ username, password }) }),
  register: (payload) =>
    request('/auth/register/', { method: 'POST', body: JSON.stringify(payload) }),
  getProfile: () => request('/auth/profile/'),
  updateProfile: (payload) =>
    request('/auth/profile/', { method: 'PUT', body: JSON.stringify(payload) }),

  // Cart & Orders
  getCart: () => request('/orders/cart/'),
  addToCart: (productId, quantity = 1) =>
    request('/orders/cart/', { method: 'POST', body: JSON.stringify({ product_id: productId, quantity }) }),
  updateCartItem: (itemId, quantity) =>
    request(`/orders/cart/items/${itemId}/`, { method: 'PATCH', body: JSON.stringify({ quantity }) }),
  removeCartItem: (itemId) =>
    request(`/orders/cart/items/${itemId}/`, { method: 'DELETE' }),
  checkout: (shippingAddress) =>
    request('/orders/checkout/', { method: 'POST', body: JSON.stringify({ shipping_address: shippingAddress }) }),
  getOrders: () => request('/orders/'),
};
