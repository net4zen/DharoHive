import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Landmark, Menu, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="fixed w-full z-50 top-0 left-0 bg-museum-dark/80 backdrop-blur-md border-b border-white/10 text-museum-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Landmark className="w-8 h-8 text-museum-accent" />
            <span className="text-xl font-bold tracking-wider">DharoHive</span>
          </Link>
          
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/museum" className="hover:text-museum-accent transition-colors">Museum</Link>
            <Link to="/events" className="hover:text-museum-accent transition-colors">Events</Link>
            <Link to="/reviews" className="hover:text-museum-accent transition-colors">Reviews</Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                {user.role === 'admin' && (
                  <Link to="/admin" className="text-museum-accent hover:text-museum-accent-hover">Dashboard</Link>
                )}
                <Link to="/profile" className="hover:text-museum-accent">
                  <User className="w-5 h-5" />
                </Link>
                <button onClick={logout} className="hover:text-red-400">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link to="/login" className="hover:text-museum-accent">Login</Link>
                <Link to="/register" className="btn-primary py-1 px-4 text-sm">Register</Link>
              </div>
            )}
          </div>
          
          <div className="md:hidden flex items-center">
            <button className="text-museum-light hover:text-museum-accent">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
