import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Settings, Plus, Edit2, Trash2, Box, Users } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [books, setBooks] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('books');

  const [newBook, setNewBook] = useState({
    title: '', author: '', price: '', category: '', description: '', stock: '', imageUrl: ''
  });

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchData();
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const booksRes = await axios.get('https://bookstore-backend-78mt.onrender.com/api/books');
      setBooks(booksRes.data);
      const ordersRes = await axios.get('https://bookstore-backend-78mt.onrender.com/api/orders/all');
      setOrders(ordersRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      await axios.post('https://bookstore-backend-78mt.onrender.com/api/books', newBook);
      setNewBook({ title: '', author: '', price: '', category: '', description: '', stock: '', imageUrl: '' });
      fetchData();
      alert('Book added successfully');
    } catch (err) {
      alert('Failed to add book');
    }
  };

  const handleDeleteBook = async (id) => {
    if (window.confirm('Delete this book?')) {
      try {
        await axios.delete(`https://bookstore-backend-78mt.onrender.com/api/books/${id}`);
        fetchData();
      } catch (err) {
        alert('Failed to delete');
      }
    }
  };

  if (loading) return <div className="p-20 text-center"><span className="animate-pulse text-primary-500 font-bold">Loading Cloud Dashboard...</span></div>;

  return (
    <div className="py-8 max-w-6xl mx-auto animate-in fade-in duration-500">
      <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl mb-8">
        <div className="p-8 pb-0 flex flex-col sm:flex-row justify-between items-start sm:items-end">
          <div>
            <h1 className="text-3xl font-extrabold text-white mb-2 flex items-center gap-3">
              <Settings className="text-primary-400" size={32} /> Admin Cloud Panel
            </h1>
            <p className="text-slate-400 mb-8">Manage the bookstore inventory and monitor orders</p>
          </div>
          
          <div className="flex bg-slate-800 rounded-t-xl overflow-hidden w-full sm:w-auto">
            <button 
              onClick={() => setActiveTab('books')}
              className={`flex-1 sm:flex-none px-6 py-4 font-bold text-sm transition-colors flex items-center justify-center gap-2 ${activeTab === 'books' ? 'bg-primary-600 text-white' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`}
            >
              <Box size={18} /> Inventory
            </button>
            <button 
              onClick={() => setActiveTab('orders')}
              className={`flex-1 sm:flex-none px-6 py-4 font-bold text-sm transition-colors flex items-center justify-center gap-2 ${activeTab === 'orders' ? 'bg-primary-600 text-white' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`}
            >
              <Users size={18} /> Orders Monitor
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'books' && (
        <div className="space-y-8">
          {/* Add Book Form */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Plus className="text-primary-500" /> Add New Book
            </h2>
            <form onSubmit={handleAddBook} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input required type="text" placeholder="Title" value={newBook.title} onChange={e => setNewBook({...newBook, title: e.target.value})} className="px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
              <input required type="text" placeholder="Author" value={newBook.author} onChange={e => setNewBook({...newBook, author: e.target.value})} className="px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
              <input required type="number" step="0.01" placeholder="Price" value={newBook.price} onChange={e => setNewBook({...newBook, price: e.target.value})} className="px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
              <input required type="text" placeholder="Category" value={newBook.category} onChange={e => setNewBook({...newBook, category: e.target.value})} className="px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
              <input required type="number" placeholder="Stock Quantity" value={newBook.stock} onChange={e => setNewBook({...newBook, stock: e.target.value})} className="px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
              <input type="text" placeholder="Image URL (optional)" value={newBook.imageUrl} onChange={e => setNewBook({...newBook, imageUrl: e.target.value})} className="px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
              <div className="md:col-span-2">
                <textarea required placeholder="Description" value={newBook.description} onChange={e => setNewBook({...newBook, description: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none h-24"></textarea>
              </div>
              <div className="md:col-span-2 flex justify-end">
                <button type="submit" className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transition-all">Add to Catalog</button>
              </div>
            </form>
          </div>

          {/* Book List */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 text-sm font-semibold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Title</th>
                    <th className="px-6 py-4">Author</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Stock</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {books.map(book => (
                    <tr key={book._id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-800">{book.title}</td>
                      <td className="px-6 py-4 text-slate-500">{book.author}</td>
                      <td className="px-6 py-4 text-slate-800 font-semibold">${book.price.toFixed(2)}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${book.stock > 10 ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'}`}>{book.stock} left</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => handleDeleteBook(book._id)} className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded transition-colors inline-block" title="Delete Book">
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Users className="text-primary-500" /> Customer Orders
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 text-sm font-semibold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map(order => (
                  <tr key={order._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-mono text-sm text-slate-500">{order._id.substring(0,8)}...</td>
                    <td className="px-6 py-4 font-medium text-slate-800">{order.user_id?.name || 'Unknown'} <div className="text-xs text-slate-400 font-normal">{order.user_id?.email}</div></td>
                    <td className="px-6 py-4 text-slate-500 text-sm">{new Date(order.order_date).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-slate-800 font-bold">${order.total_price.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">{order.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
