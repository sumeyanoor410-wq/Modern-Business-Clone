import React from 'react';
import About from '../components/About';
import Card from '../components/common/Card';

export default function AboutPage() {
  return (
    <div className="pb-20">
      
      {/* Hero Header matching Home Page style */}
      <section className="relative h-[400px] md:h-[500px] flex items-center pt-20 mb-16">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')` }}
        ></div>
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-slate-900/90 to-slate-900/50"></div>

        <div className="w-full max-w-[1280px] mx-auto px-4 md:px-8 relative z-10 text-white text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Behind The Platform</h1>
          <p className="text-lg md:text-xl text-slate-200 max-w-2xl">
            Discover how we engineer digital ecosystems. Learn about the team, the technology, and the core mission that drives us to eliminate legacy operations for our clients.
          </p>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 md:px-8 space-y-24">
        
        {/* Core Component */}
        <section>
           <About />
        </section>

        {/* Our Mission */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12 text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1a2f4c] mb-6">Our Mission</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Our mission is to accelerate the transition to fully connected, digital-first business ecosystems. 
            We believe that robust, scalable software is the foundation of future commerce. 
            By providing top-tier solutions directly to ambitious enterprises, we aim to eliminate the 
            friction inherent in legacy operations.
          </p>
        </section>

        {/* The Team */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1a2f4c] mb-4">Meet The Team</h2>
            <div className="w-16 h-[3px] bg-blue-600 rounded-full mx-auto"></div>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "Alice Johnson", role: "CEO & Founder", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80" },
              { name: "Marcus Smith", role: "CTO", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80" },
              { name: "Serena Davis", role: "Lead Designer", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80" },
              { name: "David Chen", role: "Head of Marketing", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80" },
            ].map((member, i) => (
              <Card key={i} className="text-center !p-6 flex flex-col items-center">
                <img src={member.img} alt={member.name} className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-blue-100" />
                <h3 className="text-lg font-bold text-slate-800">{member.name}</h3>
                <p className="text-blue-600 text-sm">{member.role}</p>
              </Card>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
