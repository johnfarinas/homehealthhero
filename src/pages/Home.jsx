import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Activity, FileText, ShieldCheck, TrendingUp, Users, CheckCircle, Clock, ArrowRight } from 'lucide-react';

// Images
import nurseImg from '../assets/images/nurse-portrait.jpg';
import videoThumb from '../assets/images/hero-video-thumb.jpg';
import blog1 from '../assets/images/blog-finance.jpg';
import blog2 from '../assets/images/blog-patient.jpg';
import blog3 from '../assets/images/blog-writing.jpg';

const Home = () => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero */}
      <section className="relative bg-gradient-to-b from-indigo-50 via-white to-white pt-16 pb-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
            Clinical Reviews <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">at the Speed of Care.</span>
          </h1>
          <p className="text-slate-600 text-lg mb-10 max-w-2xl mx-auto">
            Streamline your agency's operations by offloading the burden of complex documentation to our dedicated clinical team. We provide the administrative shield you need to ensure compliance while returning your primary focus to patient-centered care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/contact" className="bg-blue-600 text-white px-8 py-3 rounded font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-200">Connect With Us</Link>
            <button className="flex items-center gap-2 text-slate-700 bg-white border border-slate-200 px-6 py-3 rounded hover:bg-slate-50 transition">
              Play Video <Play size={16} fill="currentColor" />
            </button>
          </div>
          <div className="mt-12 max-w-2xl mx-auto rounded-xl overflow-hidden shadow-2xl border-4 border-white">
             <img src={videoThumb} alt="Video Thumbnail" className="w-full" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="bg-white py-10 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: <Users />, val: "378+", label: "Qualified Coders" },
            { icon: <FileText />, val: "20M", label: "Charts Processed" },
            { icon: <CheckCircle />, val: "98%", label: "Accuracy Rate" },
            { icon: <Clock />, val: "97%", label: "TAT < 24 hrs" },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center gap-2">
              <div className="mb-2 text-blue-600 scale-125">{item.icon}</div>
              <h3 className="text-2xl font-bold text-slate-800">{item.val}</h3>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Quality, Compliance, and Outcomes</h2>
          <p className="text-slate-600 mb-6 font-medium">We help our clients discover innovative approaches to growth.</p>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Our strategic processes help organizations across the industry develop a steadfast commitment to becoming more customer-centric.
          </p>
          <Link to="/about" className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            Learn More <ArrowRight size={18} className="bg-blue-600 text-white rounded-full p-1 w-6 h-6" />
          </Link>
        </div>
        <div className="bg-amber-50 rounded-tr-[100px] rounded-bl-[100px] p-4">
           <img src={nurseImg} alt="Nurse" className="rounded-tr-[80px] rounded-bl-[80px] w-full h-auto object-cover shadow-xl" />
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Our Services</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Oasis Review", icon: <Activity size={24} />, bg: "bg-blue-500" },
              { title: "ICD-10 Coding", icon: <FileText size={24} />, bg: "bg-rose-400" },
              { title: "SN Notes Review", icon: <ShieldCheck size={24} />, bg: "bg-amber-400" },
              { title: "PT Notes Review", icon: <TrendingUp size={24} />, bg: "bg-cyan-400" },
            ].map((svc, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
                <div className={`w-12 h-12 ${svc.bg} rounded-full flex items-center justify-center mb-6 text-white group-hover:scale-110 transition`}>{svc.icon}</div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">{svc.title}</h3>
                <p className="text-slate-500 text-sm mb-6">Ensure clinical accuracy and regulatory compliance with every assessment. Our experts meticulously review each chart to optimize your reimbursement while safeguarding your agency against audit risks.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
           <h2 className="text-3xl font-bold text-slate-900 mb-12">Trends in Home Health</h2>
           <div className="grid md:grid-cols-3 gap-8">
            {[
              { t: "Maximizing PDGM Reimbursement", img: blog1 },
              { t: "Avoiding Functional Scoring Errors", img: blog2 },
              { t: "Defensible Documentation for PT", img: blog3 },
            ].map((post, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="overflow-hidden rounded-2xl mb-4 h-56 bg-slate-100">
                  <img src={post.img} alt={post.t} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition">{post.t}</h3>
              </div>
            ))}
           </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-16">
        <div className="max-w-7xl mx-auto bg-slate-800 rounded-3xl p-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">Ready for Extraordinary Results?</h2>
            <p className="text-slate-300">Schedule a time to speak with our team.</p>
          </div>
          <Link to="/contact" className="bg-blue-600 text-white font-semibold px-8 py-4 rounded hover:bg-blue-500 transition">Schedule Free Consultation</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;