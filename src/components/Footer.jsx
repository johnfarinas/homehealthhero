import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 px-6 text-sm">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div><h4 className="text-white font-bold mb-6">Company</h4><ul className="space-y-3"><li><Link to="/about">About Us</Link></li><li><Link to="/contact">Contact</Link></li></ul></div>
        <div><h4 className="text-white font-bold mb-6">Services</h4><ul className="space-y-3"><li>Oasis Review</li><li>ICD-10 Coding</li></ul></div>
        <div><h4 className="text-white font-bold mb-6">Accreditation</h4><span className="border border-slate-600 p-2 rounded text-xs font-bold text-white">CHAP VERIFIED</span></div>
        <div className="text-right"><p className="text-xl font-bold text-white mb-2">Homehealthhero</p><p>1-800-555-HERO</p></div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 flex justify-between items-center text-xs">
        <p>© 2026 Homehealthhero.net. All rights reserved.</p>
        <button onClick={() => window.scrollTo(0,0)} className="bg-blue-600 p-2 rounded text-white"><ArrowRight className="rotate-[-90deg]" size={16} /></button>
      </div>
    </footer>
  );
};
export default Footer;