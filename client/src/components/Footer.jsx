import React from 'react';
import { Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black text-white/70 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-2 mb-4 md:mb-0">
          <Landmark className="w-6 h-6 text-museum-accent" />
          <span className="text-lg font-bold text-white tracking-wider">DharoHive</span>
        </div>
        <div className="flex space-x-6 text-sm">
          <Link to="/" className="hover:text-museum-accent transition">Terms</Link>
          <Link to="/" className="hover:text-museum-accent transition">Privacy</Link>
          <Link to="/contact" className="hover:text-museum-accent transition">Contact</Link>
        </div>
        <div className="mt-4 md:mt-0 text-sm">
          &copy; {new Date().getFullYear()} DharoHive AR Museum. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
