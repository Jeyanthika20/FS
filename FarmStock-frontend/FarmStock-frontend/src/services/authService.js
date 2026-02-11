import api from './api';

export const authService = {
  // Fix login to match backend format
  login: async (credentials) => {
    // Convert to form data format
    const formData = new URLSearchParams();
    formData.append('username', credentials.email);
    formData.append('password', credentials.password);
    
    return api.post('/login', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
  },
  
  // Fix register endpoint
  register: (userData) => api.post('/register', userData),
  
  // Remove these (not implemented in backend)
  // logout: () => api.post('/auth/logout'),
  // getCurrentUser: () => api.get('/auth/me'),
};

export const productService = {
  // These endpoints need to be updated to match backend
  getAllProducts: () => api.get('/products'),
  getMyProducts: () => api.get('/products'),
  
  // This will use /predict-price endpoint
  createProduct: (productData) => api.post('/predict-price', productData),
};