import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowRight, BookMarked, Globe, ShieldCheck } from 'lucide-react';

const Home = () => {
  const [featuredBooks, setFeaturedBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get('https://bookstore-backend-78mt.onrender.com/api/books');
        // Just take the first 4 for featured
        setFeaturedBooks(res.data.slice(0, 4));
      } catch (err) {
        console.error('Failed to fetch books', err);
      }
    };
    fetchBooks();
  }, []);

  return (
    <div className="animate-in fade-in duration-700 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-900 via-primary-800 to-indigo-900 text-white min-h-[500px] flex items-center justify-center px-6 py-20 my-6 shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay"></div>
        <div className="relative z-10 text-center max-w-3xl">
          <span className="inline-block py-1 px-3 rounded-full bg-primary-500/30 border border-primary-400/30 text-primary-200 text-sm font-semibold tracking-wider mb-6 backdrop-blur-sm">CLOUD-POWERED</span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Discover Your Next <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">Great Read</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-100 mb-10 opacity-90 max-w-2xl mx-auto">
            Experience literature like never before. Access thousands of titles instantly from anywhere in the world on our highly scalable cloud platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/books" className="bg-white text-primary-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2">
              Browse Catalog <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
            <Globe size={28} />
          </div>
          <h3 className="text-xl font-bold mb-3 text-slate-800">Cloud Hosted</h3>
          <p className="text-slate-500 leading-relaxed">Deployed on high-availability cloud infrastructure ensuring zero downtime and blazing fast access anywhere.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
            <ShieldCheck size={28} />
          </div>
          <h3 className="text-xl font-bold mb-3 text-slate-800">Secure Payments</h3>
          <p className="text-slate-500 leading-relaxed">End-to-end encryption and industry-standard security protocols keep your data and transactions safe.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
            <BookMarked size={28} />
          </div>
          <h3 className="text-xl font-bold mb-3 text-slate-800">Vast Collection</h3>
          <p className="text-slate-500 leading-relaxed">From timeless classics to modern bestsellers, find everything you need in our consistently updated repository.</p>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Featured Books</h2>
            <p className="text-slate-500">Hand-picked selections for you</p>
          </div>
          <Link to="/books" className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1 group">
            View all <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        {featuredBooks.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featuredBooks.map(book => (
              <div key={book._id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-slate-100 group">
                <div className="h-64 overflow-hidden relative bg-slate-100">
                  <img src={book.imageUrl || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop'} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-xs font-bold px-2 py-1 rounded-md shadow-sm text-slate-700">
                    ${book.price.toFixed(2)}
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-primary-500 tracking-wider uppercase mb-1 block">{book.category}</span>
                  <h3 className="text-lg font-bold text-slate-900 mb-1 truncate" title={book.title}>{book.title}</h3>
                  <p className="text-sm text-slate-500 mb-4">{book.author}</p>
                  <Link to={`/books/${book._id}`} className="block w-full text-center bg-slate-50 hover:bg-primary-50 text-primary-700 font-medium py-2 rounded-lg border border-slate-200 transition-colors">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <p className="text-slate-500">Loading catalog from the cloud...</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
