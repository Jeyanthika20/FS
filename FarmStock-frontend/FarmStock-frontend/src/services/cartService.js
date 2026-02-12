import api from './api';

export const cartService = {
  /**
   * Get the current user's cart
   * @returns {Promise<Object>} Cart with items, total_items, total_price
   */
  getCart: async () => {
    const response = await api.get('/cart');
    return response.data;
  },

  /**
   * Add a product to cart
   * @param {number} productId - The product ID to add
   * @param {number} quantity - Quantity to add (default 1)
   * @returns {Promise<Object>} Created cart item
   */
  addToCart: async (productId, quantity = 1) => {
    const response = await api.post('/cart/add', { product_id: productId, quantity });
    return response.data;
  },

  /**
   * Update quantity of a cart item
   * @param {number} cartId - The cart item ID
   * @param {number} quantity - New quantity
   * @returns {Promise<Object>} Updated cart item
   */
  updateQuantity: async (cartId, quantity) => {
    const response = await api.put(`/cart/update/${cartId}`, { quantity });
    return response.data;
  },

  /**
   * Remove a cart item
   * @param {number} cartId - The cart item ID to remove
   * @returns {Promise<Object>} Confirmation message
   */
  removeFromCart: async (cartId) => {
    const response = await api.delete(`/cart/remove/${cartId}`);
    return response.data;
  },

  /**
   * Place an order from the current cart
   * @returns {Promise<Object>} Order confirmation with message
   */
  placeOrder: async () => {
    const response = await api.post('/cart/place-order');
    return response.data;
  },
};

export default cartService;
