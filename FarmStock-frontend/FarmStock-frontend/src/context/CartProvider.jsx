import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';
import toast from 'react-hot-toast';
import { CartContext } from './CartContext';

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [], total_items: 0, total_price: 0 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && user.role === 'buyer') {
      fetchCart();
    } else {
      setCart({ items: [], total_items: 0, total_price: 0 });
    }
  }, [user]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await api.get('/cart');
      setCart(response.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      await api.post('/cart/add', { product_id: productId, quantity });
      toast.success('Added to cart!');
      fetchCart();
      return true;
    } catch (error) {
      console.error('Failed to add to cart:', error);
      toast.error('Failed to add to cart');
      return false;
    }
  };

  const updateQuantity = async (cartId, quantity) => {
    try {
      await api.put(`/cart/update/${cartId}`, { quantity });
      fetchCart();
      return true;
    } catch (error) {
      console.error('Failed to update quantity:', error);
      toast.error('Failed to update quantity');
      return false;
    }
  };

  const removeFromCart = async (cartId) => {
    try {
      await api.delete(`/cart/remove/${cartId}`);
      toast.success('Removed from cart');
      fetchCart();
      return true;
    } catch (error) {
      console.error('Failed to remove from cart:', error);
      toast.error('Failed to remove from cart');
      return false;
    }
  };

  const placeOrder = async () => {
    try {
      const response = await api.post('/cart/place-order');
      toast.success(response.data.message);
      fetchCart();
      return true;
    } catch (error) {
      console.error('Failed to place order:', error);
      toast.error(error.response?.data?.detail || 'Failed to place order');
      return false;
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        placeOrder,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
