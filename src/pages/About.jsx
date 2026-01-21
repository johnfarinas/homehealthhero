import React from 'react';
import { Heart, Shield, Zap, Check } from 'lucide-react';
import teamImg from '../assets/images/team-meeting.jpg';

const About = () => {
  return (
    <div className="font-sans text-slate-600 animate-in fade-in duration-500">
      <section className="bg-slate-900 py-24 px-6 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Empowering the <span className="text-blue-400">Heroes</span> of Healthcare</h1>
        <p className="text-slate-300 text-lg max-w-2xl mx-auto">We handle the compliance so you can focus on patient care.</p>
      </section>

      <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <img src={teamImg} alt="Team" className="rounded-xl shadow-xl w-full" />
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-6">The Origin Story</h2>
          <p className="mb-6">We started Homehealthhero.net with a simple premise: Data accuracy drives clinical excellence.</p>
          <div className="space-y-3">
            {[ "Certified Experts", "24-Hour TAT", "CHAP Verified" ].map((item, i) => (
              <div key={i} className="flex items-center gap-3"><Check className="text-green-500" size={20} /><span>{item}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          {[
            { icon: <Heart />, t: "Integrity", d: "We code for truth, ensuring every chart reflects true acuity." },
            { icon: <Shield />, t: "Compliance", d: "We act as your shield against PDGM and RCD audits." },
            { icon: <Zap />, t: "Speed", d: "97% of charts processed in under 24 hours." },
          ].map((val, i) => (
            <div key={i} className="bg-white p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">{val.icon}</div>
              <h3 className="font-bold text-slate-900 mb-2">{val.t}</h3>
              <p className="text-sm text-slate-500">{val.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;