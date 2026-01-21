import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  
  const isActive = (path) => 
    location.pathname === path ? "text-blue-600 font-bold" : "text-slate-600 hover:text-blue-600";

  return (
    <div className="w-full font-sans shadow-sm sticky top-0 z-50 bg-white">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white text-xs py-2 px-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Phone size={14} className="text-red-500" />
          <span>Call 24/7 - 1-800-555-HERO</span>
        </div>
        <div className="flex gap-4">
          <Link to="/contact" className="hover:text-blue-300">Support</Link>
          <span className="bg-blue-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase">CHAP VERIFIED</span>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="py-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Reverted Text Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl group-hover:rotate-12 transition">
              H
            </div>
            <span className="text-2xl font-bold text-slate-800 tracking-tight">
              Homehealth<span className="text-blue-600">hero</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link to="/" className={isActive('/')}>Home</Link>
            <Link to="/about" className={isActive('/about')}>About Us</Link>
            <Link to="/contact">
              <button className="bg-blue-600 text-white px-5 py-2.5 rounded hover:bg-blue-700 transition shadow-md shadow-blue-200">
                Partner With Us
              </button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-slate-700" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-t mt-4 p-4 flex flex-col gap-4 text-sm font-medium text-slate-600 animate-in slide-in-from-top duration-300">
             <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
             <Link to="/about" onClick={() => setIsOpen(false)}>About Us</Link>
             <Link to="/contact" onClick={() => setIsOpen(false)} className="text-blue-600 font-bold">
               Partner With Us
             </Link>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;