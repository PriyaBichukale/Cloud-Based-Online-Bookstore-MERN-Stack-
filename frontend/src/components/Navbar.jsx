import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, BookOpen, LogOut, User as UserIcon } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const cartItemCount = cart ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm fixed w-full z-10 top-0 transition-all duration-300">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-primary-600 hover:text-primary-700 transition-colors">
          <BookOpen size={28} className="text-primary-500" />
          <span className="text-xl font-bold tracking-tight">CloudBooks</span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link to="/books" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Catalog</Link>
          
          <Link to="/cart" className="relative text-slate-600 hover:text-primary-600 transition-colors">
            <ShoppingCart size={24} />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                {cartItemCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-slate-700 hidden sm:block">Hello, {user.name}</span>
              {user.role === 'admin' && (
                <Link to="/admin" className="text-sm font-medium text-purple-600 hover:text-purple-700 transition-colors">Admin Dashboard</Link>
              )}
              <Link to="/checkout" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Orders</Link>
              <button onClick={handleLogout} className="flex items-center gap-1 text-red-500 hover:text-red-700 transition-colors">
                <LogOut size={18} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Login</Link>
              <Link to="/register" className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium shadow-md shadow-primary-500/30 transition-all hover:shadow-primary-500/50 hover:-translate-y-0.5">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
