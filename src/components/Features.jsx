import React from 'react';
import Card from './common/Card';

export default function Features() {
  const features = [
    {
      title: "Fast & Efficient",
      description: "Quick and effective solutions.",
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-10 h-10 text-blue-600">
           <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" clipRule="evenodd" />
        </svg>
      )
    },
    {
      title: "Reliable Support",
      description: "24/7 customer support.",
      icon: (
         <svg fill="currentColor" viewBox="0 0 24 24" className="w-10 h-10 text-blue-600">
            <path d="M11.99 22c5.52 0 10-4.48 10-10V7l-10-4L2 7v5c0 5.52 4.47 10 9.99 10zm-1.88-6.12L6.7 12.46l1.41-1.41 2.01 2.01 5.17-5.17 1.42 1.42-6.6 6.57z"/>
         </svg>
      )
    },
    {
      title: "Secure & Trusted",
      description: "Your data is safe with us.",
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-10 h-10 text-blue-600">
           <path fillRule="evenodd" d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 6c1.4 0 2.8 1.4 2.8 2.8 0 1.54-1.4 2.8-2.8 2.8s-2.8-1.26-2.8-2.8C9.2 8.4 10.6 7 12 7zm0 9c-2.33 0-5.36 1.47-6.05 2.58C7.45 19.92 9.61 21 12 21s4.55-1.08 6.05-2.42C17.36 17.47 14.33 16 12 16z" clipRule="evenodd" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-slate-50">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2f4c] mb-4 relative inline-block">
            Why Choose Us
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-16 h-[3px] bg-blue-600 rounded-full"></div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-[3px] bg-blue-400 rounded-full blur-[2px]"></div>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto text-center">
          {features.map((feature, index) => (
            <Card key={index} className="flex flex-col items-center border-[1px] border-slate-100">
              <div className="mb-6 bg-white p-2 rounded-full shadow-inner">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-[#1a2f4c] mb-2">{feature.title}</h3>
              <p className="text-slate-500 text-[14px]">{feature.description}</p>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}
