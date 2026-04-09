import React from 'react';
import Card from './common/Card';

export default function Testimonials() {
  const testimonials = [
    {
      name: "John Smith",
      role: "CEO of TechCorp",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      content: "Excellent service. They helped us grow our business significantly."
    },
    {
      name: "Sarah Lee",
      role: "Marketing Director",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      content: "Highly professional team. Great results and support!"
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2f4c] mb-4 relative inline-block">
            What Our Clients Say
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-16 h-[3px] bg-blue-600 rounded-full"></div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-[3px] bg-blue-400 rounded-full blur-[2px]"></div>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="flex flex-col border-[1px] border-slate-100/50">
              <div className="flex items-center gap-4 mb-4">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-[#1a2f4c]">{testimonial.name} <span className="text-slate-400 font-normal">|</span> <span className="text-blue-600 text-sm font-medium">{testimonial.role}</span></h4>
                </div>
              </div>
              <p className="text-slate-600 italic">"{testimonial.content}"</p>
            </Card>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-8">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-200"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-200"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-200"></div>
        </div>

      </div>
    </section>
  );
}
