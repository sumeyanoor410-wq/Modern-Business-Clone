import React from 'react';
import Card from './common/Card';

export default function Services() {
  const services = [
    {
      title: "Consulting",
      description: "Expert advice to boost your business.",
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-10 h-10 text-blue-600">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7zm-1 19c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1z"/>
        </svg>
      )
    },
    {
      title: "Digital Marketing",
      description: "Effective online marketing solutions.",
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-10 h-10 text-blue-600">
          <path d="M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM6.24 5h11.52l.83 1H5.42l.82-1zM5 19V8h14v11H5zm6-6h2v-4h-2v4z" />
        </svg>
      )
    },
    {
      title: "IT Solutions",
      description: "Reliable and secure IT services.",
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-10 h-10 text-blue-600">
          <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.06-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.488.488 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.56-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.73 8.87a.49.49 0 00.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.06.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .43-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.49-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="py-20 md:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2f4c] mb-4 relative inline-block">
            Our Services
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-16 h-[3px] bg-blue-600 rounded-full"></div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-[3px] bg-blue-400 rounded-full blur-[2px]"></div>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto text-center">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col items-center">
              <div className="mb-6 bg-blue-50 p-4 rounded-full">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
              <p className="text-slate-500 text-[15px]">{service.description}</p>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}
