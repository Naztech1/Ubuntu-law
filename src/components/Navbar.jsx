import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isPortal = location.pathname.startsWith('/portal');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = isPortal
    ? [
      { name: 'Dashboard', path: '/portal/dashboard' },
      { name: 'My Cases', path: '/portal/cases' },
      { name: 'Court Dates', path: '/portal/court-dates' },
      { name: 'Documents', path: '/portal/documents' },
      { name: 'Billing', path: '/portal/billing' },
    ]
    : [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
      { name: 'Practice Areas', path: '/practice' },
      { name: 'Contact', path: '/contact' },
    ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || isPortal ? 'bg-navy py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group transition-transform hover:scale-105 active:scale-95">
          <div className="font-serif text-xl md:text-2xl font-bold tracking-tight text-gold">
            Ubuntu Law <span className="text-white font-light">& Associates</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xs font-bold uppercase tracking-widest transition-colors hover:text-gold ${
                location.pathname === link.path ? 'text-gold' : 'text-slate-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          {!isPortal ? (
            <Link to="/login" className="btn-primary py-2 px-6 text-xs uppercase tracking-widest no-underline">
              Client Portal
            </Link>
          ) : (
            <button 
              onClick={() => { localStorage.removeItem('isLoggedIn'); window.location.href = '/'; }}
              className="text-gold border border-gold hover:bg-gold hover:text-navy px-4 py-1.5 rounded text-xs font-bold uppercase tracking-widest transition-all"
            >
              Sign Out
            </button>
          )}
        </div>

        {/* Mobile Toggle Placeholder */}
        <div className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
