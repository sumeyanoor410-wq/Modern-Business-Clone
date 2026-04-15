import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-slate-50">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
          
          {/* Text Content */}
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2f4c] mb-6">About Our Platform</h2>
            <div className="text-slate-600 text-lg leading-relaxed space-y-4">
              <p>
                When you enter our ecosystem, you leave behind fragmented legacy processes. We exist to build and deploy state-of-the-art digital infrastructure for ambitious businesses.
              </p>
              <p>
                From deploying secure IT architecture to managing your data and marketing strategy, our integrated platform acts as your digital operational hub. We actively eliminate organizational friction, ensuring your business workflows are as efficient, transparent, and scalable as possible without any unnecessary complexity.
              </p>
            </div>
          </div>

          {/* Image Content */}
          <div className="w-full md:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Our Team" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
