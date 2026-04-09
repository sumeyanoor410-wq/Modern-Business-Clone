import React, { useState } from 'react';
import Card from '../components/common/Card';
import { api } from '../services/api';

export default function GetStartedPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const plans = [
    {
      name: "Starter Suit",
      price: "Ksh 250,000",
      period: "/ month",
      description: "Perfect for growing businesses requiring foundational strategy.",
      image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      features: ["Basic Business Audit", "Social Media Setup", "Email Support", "Monthly Reporting"],
      isPopular: false
    },
    {
      name: "Enterprise Suit",
      price: "Ksh 850,000",
      period: "/ month",
      description: "A complete overhaul and aggressive growth campaign suite.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      features: ["Full IT Overhaul", "Dedicated Account Manager", "Custom Software Solutions", "24/7 Priority Support"],
      isPopular: true
    },
    {
      name: "Custom Deployment",
      price: "Let's Talk",
      period: "",
      description: "Tailored highly specific solutions for multi-national scale.",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      features: ["Global Cloud Migration", "Compliance Auditing", "Multi-Region Marketing", "On-site Consulting Team"],
      isPopular: false
    }
  ];

  const handleScrollToForm = (e) => {
    e.preventDefault();
    document.getElementById('request-form').scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      company: formData.get('company'),
      suiteSelection: formData.get('suiteSelection'),
      message: formData.get('message')
    };

    await api.createSuiteRequest(data);
    
    setSuccess(true);
    setIsSubmitting(false);
    e.target.reset();

    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-[#1a2f4c]">Choose Your Suite</h1>
          <p className="text-xl text-slate-600">
            Get everything you need and much more. Select the ultimate package or submit a request for a highly tailored deployment for your business.
          </p>
        </div>

        {/* Pricing Tiers */}
        <div className="grid md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto mb-24">
          {plans.map((plan, index) => (
            <Card key={index} className={`flex flex-col relative !p-0 border-2 overflow-hidden ${plan.isPopular ? 'border-blue-500 shadow-2xl scale-105 z-10' : 'border-slate-100 shadow-md'}`}>
              
              {plan.isPopular && (
                <div className="absolute top-4 right-4 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg z-20">
                  Most Popular
                </div>
              )}

              {/* Suite Image Header */}
              <div className="w-full h-48 relative">
                <img src={plan.image} alt={plan.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <h3 className="absolute bottom-4 left-6 text-2xl font-bold text-white mb-0">{plan.name}</h3>
              </div>

              <div className="p-8 flex flex-col flex-1 bg-white">
                <p className="text-slate-500 text-sm mb-6 min-h-[40px]">{plan.description}</p>
                
                <div className="mb-8 pb-8 border-b border-slate-100 flex items-end gap-2">
                  <span className="text-3xl lg:text-4xl font-extrabold text-[#1a2f4c] tracking-tight">{plan.price}</span>
                  <span className="text-slate-500 font-medium mb-1">{plan.period}</span>
                </div>

                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                      <svg className="w-5 h-5 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={handleScrollToForm}
                  className={`w-full py-4 rounded-xl font-bold transition-all ${plan.isPopular ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30' : 'bg-slate-100 hover:bg-slate-200 text-slate-800'}`}
                >
                  Select {plan.name}
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* Request Form */}
        <div id="request-form" className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
             <h2 className="text-3xl font-bold text-[#1a2f4c] mb-4">Request A Custom Suite</h2>
             <p className="text-slate-600">Fill out exactly what you are looking for, and our team will prepare your onboarding process.</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-slate-200 flex flex-col gap-6 relative overflow-hidden">
            {/* Top Border Accent */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-600"></div>

            {success && (
              <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 p-4 rounded-lg text-center font-bold text-sm mt-4">
                Suite Requested Successfully! Our acquisition team will contact you.
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                <input name="name" type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-slate-50 focus:bg-white transition-colors" placeholder="John Doe" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Work Email *</label>
                <input name="email" type="email" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-slate-50 focus:bg-white transition-colors" placeholder="john@company.com" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Company Name</label>
                <input name="company" type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-slate-50 focus:bg-white transition-colors" placeholder="Acme Corp" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Desired Suite Selection</label>
                <select name="suiteSelection" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-slate-50 focus:bg-white transition-colors text-slate-700 font-medium">
                  <option>Starter Suit</option>
                  <option>Enterprise Suit</option>
                  <option>Custom Deployment</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">What exactly do you need? *</label>
              <textarea 
                name="message"
                rows="5" 
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-slate-50 focus:bg-white transition-colors resize-none" 
                placeholder="Tell us about your infrastructure, marketing needs, and specific goals..."
                required
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`mt-4 px-8 py-4 ${isSubmitting ? 'bg-slate-400' : 'bg-blue-600 hover:bg-blue-700'} text-white font-bold rounded-lg transition-colors shadow-lg shadow-blue-500/30 w-full text-lg`}
            >
              {isSubmitting ? 'Processing Application...' : 'Submit Final Request'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
