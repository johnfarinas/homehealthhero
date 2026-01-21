import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import mapImg from '../assets/images/map-location.jpg';

const Contact = () => {
  const [sent, setSent] = useState(false);
  const handleSubmit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-6 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-blue-600">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Contact Us</h3>
            <div className="space-y-6 text-sm">
              <div className="flex gap-4"><Phone className="text-blue-600" /><div><p className="font-bold">1-800-555-HERO</p></div></div>
              <div className="flex gap-4"><Mail className="text-blue-600" /><div><p className="font-bold">hello@homehealthhero.net</p></div></div>
              <div className="flex gap-4"><MapPin className="text-blue-600" /><div><p className="font-bold">Tampa, FL 33602</p></div></div>
            </div>
            <div className="mt-6 rounded-lg overflow-hidden h-40">
               <img src={mapImg} alt="Map" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl shadow-xl p-8 md:p-12">
          {sent ? (
            <div className="text-center py-20">
              <CheckCircle size={60} className="text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold">Request Received!</h2>
              <p className="text-slate-500">We will be in touch shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-900">Get a Free Audit</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <input required type="text" className="w-full p-3 border rounded-lg" placeholder="Name" />
                <input required type="text" className="w-full p-3 border rounded-lg" placeholder="Agency Name" />
              </div>
              <input required type="email" className="w-full p-3 border rounded-lg" placeholder="Email" />
              <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg hover:bg-blue-700 flex justify-center gap-2">Send Request <Send size={20} /></button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;