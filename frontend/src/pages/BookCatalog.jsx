import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Search, Filter, BookText, Loader2 } from 'lucide-react';

const BookCatalog = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  
  // Extract unique categories from books (or predefine)
  const categories = ['Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 'Biography'];

  useEffect(() => {
    fetchBooks();
  }, [searchTerm, categoryFilter]);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      let url = 'https://bookstore-backend-78mt.onrender.com/api/books';
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (categoryFilter) params.append('category', categoryFilter);
      
      const res = await axios.get(`${url}?${params.toString()}`);
      setBooks(res.data);
    } catch (err) {
      console.error('Error fetching books', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between md:items-end mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-2 flex items-center gap-3">
            <BookText className="text-primary-500" size={36} /> Book Catalog
          </h1>
          <p className="text-slate-500 text-lg">Browse our extensive cloud library</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by title..." 
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative w-full sm:w-48">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
            <select 
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all appearance-none bg-white shadow-sm"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="animate-spin text-primary-500" size={48} />
        </div>
      ) : books.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {books.map(book => (
            <div key={book._id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-slate-100 group flex flex-col">
              <div className="h-64 overflow-hidden relative bg-slate-100">
                <img src={book.imageUrl || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop'} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-sm font-bold px-3 py-1 rounded-full shadow-sm text-slate-800">
                  ${book.price.toFixed(2)}
                </div>
              </div>
              <div className="p-5 flex-grow flex flex-col">
                <span className="text-xs font-bold text-primary-500 tracking-wider uppercase mb-2 block">{book.category}</span>
                <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight line-clamp-2" title={book.title}>{book.title}</h3>
                <p className="text-sm text-slate-500 mb-4 flex-grow">{book.author}</p>
                <Link to={`/books/${book._id}`} className="block w-full text-center bg-slate-50 hover:bg-primary-50 hover:text-primary-700 text-slate-700 font-bold py-2.5 rounded-xl border border-slate-200 transition-colors mt-auto">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-slate-300">
          <BookText className="mx-auto h-16 w-16 text-slate-300 mb-4" />
          <h3 className="text-xl font-bold text-slate-700 mb-1">No books found</h3>
          <p className="text-slate-500">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
};

export default BookCatalog;
