import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-24 bg-slate-100/50">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        
        <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
          
          {/* Contact Info */}
          <div className="w-full md:w-5/12 pt-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2f4c] mb-4 relative inline-block">
              Contact Us
              <div className="absolute -bottom-3 left-0 w-16 h-[3px] bg-blue-600 rounded-full"></div>
              <div className="absolute -bottom-3 left-0 w-8 h-[3px] bg-blue-400 rounded-full blur-[2px]"></div>
            </h2>
            
            <div className="mt-12 space-y-6">
              <div className="flex items-center gap-4 text-slate-700">
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-800 shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <p className="font-bold text-[#1a2f4c]">Email:</p>
                  <p>info@example.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-700">
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-800 shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <p className="font-bold text-[#1a2f4c]">Phone:</p>
                  <p>(123) 456-7890</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="w-full md:w-7/12">
            <form className="bg-white p-8 rounded-xl border-[1px] border-slate-100 shadow-sm flex flex-col gap-6">
              <div>
                <input 
                  type="text" 
                  placeholder="Name" 
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-slate-50 focus:bg-white transition-colors"
                  required
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-slate-50 focus:bg-white transition-colors"
                  required
                />
              </div>
              <div>
                <textarea 
                  placeholder="Message" 
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-slate-50 focus:bg-white transition-colors resize-none"
                  required
                ></textarea>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded transition-colors shadow-lg shadow-blue-500/30">
                  Send Message
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
