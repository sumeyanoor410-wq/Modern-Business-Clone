import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Use a slight dark background if we aren't on the Home page so we can see the text
  const isHome = location.pathname === '/';
  const navBg = isScrolled || !isHome ? 'bg-slate-900/95 backdrop-blur-md shadow-md py-4 text-white' : 'bg-transparent py-6 text-white';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl">
          <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 12l3 3 7-7 7 7 3-3L12 2z"/>
            <path d="M12 7l-5 5v7h10v-7l-5-5z" opacity="0.8"/>
          </svg>
          <span>Your Company</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium">
          <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
          <Link to="/about" className="hover:text-blue-400 transition-colors">About</Link>
          <Link to="/services" className="hover:text-blue-400 transition-colors">Services</Link>
          <Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link>
        </div>

        {/* Social Icons (Desktop) & CTA */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-4">
             <a href="#" className="hover:text-blue-400 transition-colors">
               <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
             </a>
          </div>
          <Link to="/get-started" className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded transition-colors shadow-lg shadow-blue-500/30 text-sm">
            Get Started
          </Link>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-t border-slate-800 shadow-xl py-4 flex flex-col items-center gap-4">
          <Link to="/" className="hover:text-blue-400" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/about" className="hover:text-blue-400" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          <Link to="/services" className="hover:text-blue-400" onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
          <Link to="/contact" className="hover:text-blue-400" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
          <Link to="/get-started" className="px-5 py-2 mt-4 bg-blue-600 rounded text-center text-sm w-3/4" onClick={() => setIsMobileMenuOpen(false)}>Get Started</Link>
        </div>
      )}
    </nav>
  );
}
