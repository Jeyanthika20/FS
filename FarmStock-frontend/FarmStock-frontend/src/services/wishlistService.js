import api from './api';

export const wishlistService = {
  /**
   * Get the current user's wishlist
   * @returns {Promise<Array>} Array of wishlist items with product details
   */
  getWishlist: async () => {
    const response = await api.get('/wishlist');
    return response.data;
  },

  /**
   * Add a product to wishlist
   * @param {number} productId - The product ID to add
   * @returns {Promise<Object>} Created wishlist item
   */
  addToWishlist: async (productId) => {
    const response = await api.post('/wishlist/add', { product_id: productId });
    return response.data;
  },

  /**
   * Remove a product from wishlist
   * @param {number} productId - The product ID to remove
   * @returns {Promise<Object>} Confirmation message
   */
  removeFromWishlist: async (productId) => {
    const response = await api.delete(`/wishlist/remove/${productId}`);
    return response.data;
  },
};

export default wishlistService;
