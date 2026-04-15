import React from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center pt-20">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')` }}
      ></div>
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-slate-900/80 to-slate-900/40"></div>

      {/* Content */}
      <div className="w-full max-w-[1280px] mx-auto px-4 md:px-8 relative z-10 text-white">
        <div className="max-w-2xl mt-16 text-left">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Digital Transformation for Modern Enterprises
          </h1>
          <p className="text-xl text-slate-200 mb-10 w-full max-w-2xl">
            We replace outdated legacy systems with robust, scalable software ecosystems. Streamline your operations, automate complex workflows, and accelerate growth with our complete suite of IT, digital marketing, and strategic consulting platforms.
          </p>
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <Link to="/get-started" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded transition-colors shadow-lg shadow-blue-500/30 text-center w-full sm:w-auto">
              Get Started
            </Link>
            <Link to="/about" className="px-8 py-3 bg-white text-slate-900 hover:bg-slate-100 font-medium rounded transition-colors text-center w-full sm:w-auto">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
