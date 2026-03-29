import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { CheckCircle2, History, Package, Loader2 } from 'lucide-react';

const OrderPage = () => {
  const { cart, cartTotal, fetchCart, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      fetchOrders();
    }
  }, [user, navigate]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('https://bookstore-backend-78mt.onrender.com/api/orders');
      setOrders(res.data);
    } catch (err) {
      console.error('Error fetching orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return;
    setPlacingOrder(true);
    try {
      await axios.post('https://bookstore-backend-78mt.onrender.com/api/orders', {
        items: cart.map(item => ({ book_id: item.book_id._id, quantity: item.quantity })),
        total_price: cartTotal
      });
      // Clear the cart in backend
      for (const item of cart) {
        await axios.delete(`https://bookstore-backend-78mt.onrender.com/api/cart/remove/${item.book_id._id}`);
      }
      clearCart();
      setOrderSuccess(true);
      fetchOrders();
      setTimeout(() => setOrderSuccess(false), 5000);
    } catch (err) {
      console.error('Error placing order:', err);
      // In a real app we would show an error message
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-[60vh]">
      <Loader2 className="animate-spin text-primary-500" size={48} />
    </div>
  );

  return (
    <div className="py-8 max-w-5xl mx-auto animate-in fade-in duration-500">
      
      {orderSuccess && (
        <div className="mb-8 p-6 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-4 shadow-sm animate-in slide-in-from-top-4">
          <CheckCircle2 className="text-emerald-500 h-12 w-12 shrink-0" />
          <div>
            <h3 className="text-emerald-800 font-bold text-lg">Order Placed Successfully!</h3>
            <p className="text-emerald-600">Your cloud books are now available in your library. Thank you for your purchase.</p>
          </div>
        </div>
      )}

      {cart.length > 0 && !orderSuccess && (
        <div className="mb-12 bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-100 px-8 py-6">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
              <Package className="text-primary-500" /> Checkout Pending Order
            </h2>
          </div>
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <span className="text-slate-600 text-lg">Order Total:</span>
              <span className="text-3xl font-black text-primary-600">${cartTotal.toFixed(2)}</span>
            </div>
            <button 
              onClick={handlePlaceOrder}
              disabled={placingOrder}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-500/30 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {placingOrder ? (
                <><Loader2 className="animate-spin" size={24} /> Processing...</>
              ) : (
                <><CheckCircle2 size={24} /> Confirm & Pay Now</>
              )}
            </button>
          </div>
        </div>
      )}

      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 mb-6 flex items-center gap-3">
          <History className="text-slate-400" /> Order History
        </h2>

        {orders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200">
            <p className="text-slate-500 text-lg">You haven't placed any orders yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map(order => (
              <div key={order._id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 pb-4 border-b border-slate-100 gap-4">
                  <div>
                    <span className="text-sm font-semibold text-slate-400 uppercase tracking-wider block mb-1">Order #{order._id.substring(0, 8)}</span>
                    <span className="text-slate-700 font-medium">{new Date(order.order_date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-1">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-100">
                      {order.status}
                    </span>
                    <span className="text-xl font-bold text-slate-900">${order.total_price.toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex gap-4 items-center">
                      <div className="w-12 h-16 bg-slate-100 rounded overflow-hidden shrink-0">
                        <img src={item.book_id?.imageUrl || 'https://via.placeholder.com/150'} alt="book" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-semibold text-slate-800 line-clamp-1">{item.book_id?.title || 'Deleted Book'}</h4>
                        <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderPage;
