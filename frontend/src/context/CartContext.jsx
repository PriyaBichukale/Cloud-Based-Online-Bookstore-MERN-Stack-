import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCart([]);
    }
  }, [user]);

  useEffect(() => {
    if (!cart) {
      setCartTotal(0);
      return;
    }
    let total = 0;
    cart.forEach(item => {
      // populate handling: book_id might be populated object initially
      const price = item.book_id?.price || 0;
      total += price * item.quantity;
    });
    setCartTotal(total);
  }, [cart]);

  const fetchCart = async () => {
    try {
      const res = await axios.get('https://bookstore-backend-78mt.onrender.com/api/cart');
      setCart(res.data.items || []);
    } catch (err) {
      console.error('Error fetching cart:', err);
    }
  };

  const addToCart = async (book_id) => {
    if (!user) {
      alert("Please login to add to cart");
      return;
    }
    try {
      await axios.post('https://bookstore-backend-78mt.onrender.com/api/cart/add', { book_id, quantity: 1 });
      fetchCart();
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  };

  const removeFromCart = async (book_id) => {
    if (!user) return;
    try {
      await axios.delete(`https://bookstore-backend-78mt.onrender.com/api/cart/remove/${book_id}`);
      fetchCart();
    } catch (err) {
      console.error('Error removing from cart:', err);
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, cartTotal, addToCart, removeFromCart, fetchCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
