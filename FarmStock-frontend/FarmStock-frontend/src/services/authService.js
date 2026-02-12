import api from './api';

export const authService = {
  /**
   * LOGIN — sends application/x-www-form-urlencoded
   * Backend uses OAuth2PasswordRequestForm which requires form-data, not JSON.
   * `username` field must be the email (FastAPI OAuth2 standard).
   */
  login: async (credentials) => {
    const formData = new URLSearchParams();
    formData.append('username', credentials.email);   // FastAPI expects 'username'
    formData.append('password', credentials.password);

    return api.post('/login', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
  },

  /**
   * REGISTER — sends JSON body
   * Includes role, name, phone, address so the backend saves them correctly.
   */
  register: (userData) => api.post('/register', userData),
};

export const productService = {
  // Farmer: get my products
  getMyProducts: () => api.get('/products'),

  // Farmer: add product manually
  addProduct: (productData) => api.post('/products/add', productData),

  // Farmer: update product
  updateProduct: (id, productData) => api.put(`/products/${id}`, productData),

  // Farmer: delete product
  deleteProduct: (id) => api.delete(`/products/${id}`),

  // Buyer: browse marketplace
  getMarketplace: () => api.get('/marketplace'),

  // Farmer: ML-powered price prediction
  predictPrice: (predictionData) => api.post('/predict-price', predictionData),
};

export const orderService = {
  // Farmer: get orders for my products
  getFarmerOrders: () => api.get('/orders/farmer'),

  // Buyer: get my orders
  getBuyerOrders: () => api.get('/orders/buyer'),

  // Buyer: place an order
  placeOrder: (productId, quantity) =>
    api.post('/orders/place', { product_id: productId, quantity }),

  // Farmer: update order status
  updateOrderStatus: (orderId, status) =>
    api.put(`/orders/${orderId}/status`, { status }),
};

export const analyticsService = {
  getFarmerAnalytics: () => api.get('/analytics/farmer'),
};
