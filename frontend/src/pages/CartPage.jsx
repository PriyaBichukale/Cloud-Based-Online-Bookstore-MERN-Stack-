import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { ShoppingBag, Trash2, ArrowRight, ArrowLeft } from 'lucide-react';

const CartPage = () => {
  const { cart, cartTotal, removeFromCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="text-center py-20 animate-in fade-in">
        <ShoppingBag className="mx-auto h-20 w-20 text-slate-200 mb-6" />
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Your cart is waiting</h2>
        <p className="text-slate-500 mb-8 max-w-md mx-auto">Please sign in to view your cart and continue shopping.</p>
        <button onClick={() => navigate('/login')} className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:-translate-y-1 transition-all">
          Sign In
        </button>
      </div>
    );
  }

  return (
    <div className="py-8 max-w-6xl mx-auto animate-in fade-in duration-500">
      <h1 className="text-3xl font-extrabold text-slate-900 mb-8 flex items-center gap-3">
        <ShoppingBag className="text-primary-500" size={32} /> Shopping Cart
      </h1>

      {cart && cart.length > 0 ? (
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3 space-y-4">
            {cart.map((item, index) => {
              const book = item.book_id;
              if (!book) return null; // Safety check
              return (
                <div key={index} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col sm:flex-row items-center gap-6 group hover:shadow-md transition-shadow">
                  <div className="w-24 h-32 bg-slate-100 rounded-lg overflow-hidden shrink-0">
                    <img src={book.imageUrl || 'https://via.placeholder.com/150'} alt={book.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow text-center sm:text-left">
                    <h3 className="text-lg font-bold text-slate-900 mb-1 line-clamp-1">{book.title}</h3>
                    <p className="text-slate-500 text-sm mb-3">{book.author}</p>
                    <div className="flex items-center justify-center sm:justify-start gap-4">
                      <span className="font-semibold text-slate-700 bg-slate-100 px-3 py-1 rounded-md">Qty: {item.quantity}</span>
                      <span className="font-black text-primary-600">${book.price?.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between h-full shrink-0 gap-4">
                    <span className="text-lg font-bold text-slate-900 sm:block hidden">${(book.price * item.quantity).toFixed(2)}</span>
                    <button 
                      onClick={() => removeFromCart(book._id)}
                      className="text-slate-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors"
                      title="Remove from cart"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:w-1/3">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-24">
              <h3 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">Order Summary</h3>
              <div className="flex justify-between items-center mb-4 text-slate-600">
                <span>Subtotal ({cart.length} items)</span>
                <span className="font-medium">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center mb-6 text-slate-600">
                <span>Cloud Delivery</span>
                <span className="text-emerald-500 font-medium">Free</span>
              </div>
              <div className="flex justify-between items-center mb-8 pt-4 border-t border-slate-100">
                <span className="text-xl font-bold text-slate-900">Total</span>
                <span className="text-2xl font-black text-primary-600">${cartTotal.toFixed(2)}</span>
              </div>
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-500/30 hover:-translate-y-1 hover:shadow-primary-500/50 transition-all flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
          <ShoppingBag className="mx-auto h-20 w-20 text-slate-200 mb-6" />
          <h2 className="text-2xl font-bold text-slate-700 mb-2">Your cart is empty</h2>
          <p className="text-slate-500 mb-8 max-w-sm mx-auto">Looks like you haven't added any books to your cart yet.</p>
          <Link to="/books" className="inline-flex items-center justify-center bg-primary-50 text-primary-700 font-bold py-3 px-8 rounded-full border border-primary-200 hover:bg-primary-100 transition-colors gap-2">
            <ArrowLeft size={18} /> Continue Shopping
          </Link>
        </div>
      )}
    </div>
  );
};

export default CartPage;
