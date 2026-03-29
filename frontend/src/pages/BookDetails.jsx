import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { ShoppingCart, ArrowLeft, Check, Loader2, BookOpen } from 'lucide-react';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [added, setAdded] = useState(false);
  
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`https://bookstore-backend-78mt.onrender.com/api/books/${id}`);
        setBook(res.data);
      } catch (err) {
        console.error('Error fetching book details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    setAddingToCart(true);
    await addToCart(book._id);
    setAddingToCart(false);
    setAdded(true);
    
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return (
    <div className="flex justify-center items-center h-[60vh]">
      <Loader2 className="animate-spin text-primary-500" size={48} />
    </div>
  );

  if (!book) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold text-slate-800">Book not found</h2>
      <Link to="/books" className="text-primary-600 hover:underline mt-4 inline-block">Return to Catalog</Link>
    </div>
  );

  return (
    <div className="py-8 max-w-5xl mx-auto animate-in fade-in duration-500">
      <Link to="/books" className="inline-flex items-center text-slate-500 hover:text-primary-600 font-medium mb-8 transition-colors">
        <ArrowLeft size={18} className="mr-2" /> Back to Catalog
      </Link>

      <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Book Image */}
          <div className="md:w-2/5 md:min-w-[400px] h-96 md:h-auto relative bg-slate-100 p-8 flex items-center justify-center">
            <img 
              src={book.imageUrl || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop'} 
              alt={book.title} 
              className="max-h-full max-w-full object-contain rounded-lg shadow-2xl shadow-black/20" 
            />
          </div>

          {/* Book Info */}
          <div className="p-8 md:p-12 md:w-3/5 flex flex-col justify-center">
            <span className="inline-block py-1 px-3 rounded-full bg-primary-50 text-primary-700 text-xs font-bold tracking-wider uppercase mb-4 w-max">
              {book.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-2 leading-tight">
              {book.title}
            </h1>
            <p className="text-xl text-slate-500 mb-6 font-medium">By {book.author}</p>
            
            <div className="flex items-center justify-between mb-8 pb-8 border-b border-slate-100">
              <div className="text-4xl font-black text-primary-600">
                ${book.price.toFixed(2)}
              </div>
              <div className={`px-4 py-2 rounded-lg font-bold text-sm ${book.stock > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                {book.stock > 0 ? `In Stock (${book.stock} available)` : 'Out of Stock'}
              </div>
            </div>

            <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <BookOpen size={20} className="text-slate-400" /> Description
            </h3>
            <p className="text-slate-600 leading-relaxed mb-8">
              {book.description || "No description available for this book."}
            </p>

            <button 
              onClick={handleAddToCart}
              disabled={book.stock === 0 || addingToCart || added}
              className={`w-full md:w-auto py-4 px-8 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all ${
                added 
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 cursor-default' 
                  : book.stock === 0 
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-primary-600 hover:bg-primary-700 text-white shadow-xl shadow-primary-600/30 hover:-translate-y-1'
              }`}
            >
              {addingToCart ? (
                <Loader2 className="animate-spin" size={24} />
              ) : added ? (
                <>
                  <Check size={24} /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart size={24} /> Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
