import React, { useState } from 'react';
import { api } from '../services/api';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Extract form data
    const formData = new FormData(e.target);
    const data = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      email: formData.get('email'),
      message: formData.get('message')
    };

    await api.createContact(data);
    
    setSuccess(true);
    setIsSubmitting(false);
    e.target.reset(); // clear form

    // Reset success after 5s
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div className="pt-24 min-h-screen bg-slate-50 pb-20">
      
      {/* Title */}
      <div className="text-center px-4 max-w-3xl mx-auto mb-10 mt-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#1a2f4c] mb-4">Get In Touch</h1>
        <p className="text-lg text-slate-600">
          Our dedicated team is ready to provide you with the answers and integration support you need. Fill out the form below.
        </p>
      </div>

      {/* Integrated Unified Form + Image Split Block */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="bg-white rounded-[2rem] overflow-hidden shadow-2xl border border-slate-100 flex flex-col lg:flex-row">
          
          {/* Left Side: Form */}
          <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white relative">
            
            {success && (
               <div className="absolute top-0 left-0 w-full bg-emerald-500 text-white p-4 text-center font-bold text-sm z-10 transition-all">
                  Successfully Submitted! We'll be in touch soon.
               </div>
            )}

            <div className="mb-10 mt-4">
               <h2 className="text-3xl font-bold text-[#1a2f4c] mb-2">Send us a message</h2>
               <p className="text-slate-500">We typically respond within 24 business hours.</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">First Name</label>
                  <input name="firstName" type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50" placeholder="John" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Last Name</label>
                  <input name="lastName" type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50" placeholder="Doe" required />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                <input name="email" type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50" placeholder="john@example.com" required />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">How can we help?</label>
                <textarea 
                  name="message"
                  rows="5"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 resize-none"
                  placeholder="Tell us about your project or inquiry..."
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`mt-4 px-8 py-4 ${isSubmitting ? 'bg-slate-400' : 'bg-blue-600 hover:bg-blue-700'} text-white font-bold rounded-xl transition-colors shadow-lg w-full flex items-center justify-center gap-2`}
              >
                {isSubmitting ? 'Sending Request...' : 'Send Message'}
              </button>
            </form>

            <div className="mt-12 flex items-center justify-between border-t border-slate-100 pt-8">
               <div>
                  <p className="text-sm text-slate-500 font-medium">Direct Support line</p>
                  <p className="text-lg font-bold text-[#1a2f4c]">+254 (123) 456-7890</p>
               </div>
               <div>
                  <p className="text-sm text-slate-500 font-medium">Email Inquiry</p>
                  <p className="text-lg font-bold text-[#1a2f4c]">contact@modernbiz.com</p>
               </div>
            </div>
          </div>

          {/* Right Side: Integrated Image */}
          <div className="w-full lg:w-1/2 relative min-h-[400px] lg:min-h-full">
             <img 
               src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
               alt="Customer Service Representative" 
               className="absolute inset-0 w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply"></div>
          </div>

        </div>
      </div>

    </div>
  );
}
