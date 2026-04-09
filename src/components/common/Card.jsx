import React from 'react';

export default function Card({ children, className = "" }) {
  return (
    <div className={`bg-white rounded-xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.08)] p-8 sm:p-10 transition-transform duration-300 hover:-translate-y-1 ${className}`}>
      {children}
    </div>
  );
}
