import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="animate-fade-in">
      <div className="hero relative py-24 md:py-32 px-4 text-center overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="section-tag text-gold mb-4 tracking-widest uppercase text-xs">Established 1999 · Lusaka, Zambia</p>
          <h1 className="text-4xl md:text-6xl font-serif text-white leading-tight mb-6">
            Justice Is Not Just <em className="text-gold not-italic">Our Work</em> — It's Our Promise
          </h1>
          <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Ubuntu Law & Associates is a premier law firm delivering expert legal counsel across corporate, criminal, family, and civil law with over 23 years of trusted service.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary no-underline text-center">FREE CONSULTATION</Link>
            <Link to="/practice" className="btn-outline no-underline text-center">OUR PRACTICE AREAS</Link>
          </div>
        </div>
      </div>

      <div className="bg-white border-b-4 border-gold grid grid-cols-2 md:grid-cols-4 shadow-sm">
        <div className="p-8 text-center border-r border-slate-100">
          <div className="text-3xl font-serif font-bold text-navy">1,200+</div>
          <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">Cases Won</div>
        </div>
        <div className="p-8 text-center border-r border-slate-100">
          <div className="text-3xl font-serif font-bold text-navy">23yrs</div>
          <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">Experience</div>
        </div>
        <div className="p-8 text-center border-r border-slate-100">
          <div className="text-3xl font-serif font-bold text-navy">14</div>
          <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">Attorneys</div>
        </div>
        <div className="p-8 text-center">
          <div className="text-3xl font-serif font-bold text-navy">98%</div>
          <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">Client Satisfaction</div>
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <p className="section-tag">What We Do</p>
          <h2 className="section-title">Areas of Practice</h2>
          <p className="section-sub">Comprehensive legal representation across the full spectrum of law</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card">
            <div className="text-3xl mb-4">⚖️</div>
            <h3 className="text-lg font-serif font-bold text-navy mb-2">Criminal Law</h3>
            <p className="text-sm text-slate-600 leading-relaxed">Expert defence from arrest through trial, including bail applications and appeals.</p>
          </div>
          <div className="card">
            <div className="text-3xl mb-4">🏢</div>
            <h3 className="text-lg font-serif font-bold text-navy mb-2">Corporate Law</h3>
            <p className="text-sm text-slate-600 leading-relaxed">Company formation, contracts, M&A, compliance and commercial litigation.</p>
          </div>
          <div className="card">
            <div className="text-3xl mb-4">👨‍👩‍👧</div>
            <h3 className="text-lg font-serif font-bold text-navy mb-2">Family Law</h3>
            <p className="text-sm text-slate-600 leading-relaxed">Divorce, child custody, maintenance orders and estate administration.</p>
          </div>
          <div className="card">
            <div className="text-3xl mb-4">📋</div>
            <h3 className="text-lg font-serif font-bold text-navy mb-2">Civil Litigation</h3>
            <p className="text-sm text-slate-600 leading-relaxed">Property disputes, debt recovery, negligence claims and injunctions.</p>
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 px-4 text-center">
        <p className="text-gold text-xs tracking-widest uppercase mb-4">CLIENT PORTAL</p>
        <h2 className="text-3xl font-serif text-white mb-4">Manage Your Case Online</h2>
        <p className="text-slate-400 max-w-xl mx-auto mb-8">
          Track your case status, view court dates, access documents and communicate with your attorney — all in one secure place.
        </p>
        <Link to="/login" className="btn-primary no-underline">ACCESS PORTAL</Link>
      </section>

      <footer className="bg-navy py-12 px-4 text-center border-t border-slate-800">
        <div className="text-slate-400 text-sm">
          <strong className="text-gold">Ubuntu Law & Associates</strong> · Plot 4512, mitender Road, Lusaka · +260 211 234 567
        </div>
        <div className="text-slate-600 text-xs mt-4">© 2025 Ubuntu Law & Associates. All rights reserved.</div>
      </footer>
    </div>
  );
};

export default Home;
