import api from './api';

export const predictionService = {
  predictPrice: async (predictionData) => {
    try {
      // Backend expects: state, market, commodity, month, year, quantity
      const response = await api.post('/predict-price', predictionData);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Prediction failed'
      };
    }
  },
  
  getMyProducts: async () => {
    try {
      const response = await api.get('/products');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || 'Failed to fetch products'
      };
    }
  }
};