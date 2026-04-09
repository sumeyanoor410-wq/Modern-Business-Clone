import React, { useState } from 'react';
import Card from '../components/common/Card';
import { api } from '../services/api';

export default function ServicesPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const services = [
    {
      title: "Business Consulting",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Our dedicated business consulting analysts dive deep into your organization's structure and strategy. We specialize in identifying operational bottlenecks and redefining your approach to unlock massive, hidden potential. From refining the executive hierarchy to grassroots workflow revamps, we guide your team through massive scale transitions perfectly tailored to modern market demands.",
      features: ["Comprehensive Market Research", "Process Optimization & Automation", "Leadership Training Forums"]
    },
    {
      title: "Digital Marketing",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Amplify your voice across all major platforms with our world-class digital outreach suites. Our strategies aren't just based on intuition; we utilize heavy data-backed campaigning and highly targeted lead generation. We build complete brand reputation management systems to ensure your enterprise grows a lasting, high-converting digital identity.",
      features: ["Data-driven SEO & SEM Strategies", "Full Social Media Management", "High-conversion Content Strategy"]
    },
    {
      title: "IT Solutions & Cloud Infrastructure",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Build an impregnable and blazing fast digital foundation. We don't just provide software; we provide enterprise-scale architecture. From migrating massive legacy databases to secure edge-cloud hosting, to custom application development to handle thousands of internal requests per second, we are your permanent tech partners.",
      features: ["Custom Software Architecture", "Zero-downtime Cloud Migration", "Advanced Cybersecurity Audits"]
    }
  ];

  const handleScrollToForm = (e) => {
    e.preventDefault();
    document.getElementById('service-request-form').scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      category: formData.get('category'),
      interest: formData.get('interest'),
      message: formData.get('message')
    };

    await api.createServiceRequest(data);
    
    setSuccess(true);
    setIsSubmitting(false);
    e.target.reset();

    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <div className="text-center max-w-4xl mx-auto mb-16 px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-[#1a2f4c] mb-6">Our Comprehensive Services</h1>
        <p className="text-xl text-slate-600 leading-relaxed">
          Everything your enterprise needs to scale flawlessly. We don't just deliver advice; we deploy fully capable, highly decorated teams equipped with the exact suits and skillsets needed to execute your vision.
        </p>
      </div>

      {/* Services List */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 space-y-16 mb-24">
        {services.map((service, index) => (
          <Card key={index} className="flex flex-col lg:flex-row gap-8 items-stretch !p-0 overflow-hidden border-0">
            {/* Image Column */}
            <div className={`w-full lg:w-2/5 ${index % 2 !== 0 ? 'lg:order-last' : ''}`}>
               <img src={service.image} alt={service.title} className="w-full h-72 lg:h-full object-cover shadow-sm" />
            </div>
            
            {/* Content Column */}
            <div className="w-full lg:w-3/5 p-8 lg:p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-extrabold text-[#1a2f4c] mb-6">{service.title}</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">{service.description}</p>
              
              <h4 className="font-bold text-slate-800 mb-4 text-xl">Key Deliverables:</h4>
              <ul className="space-y-3 mb-10">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-600 font-medium">
                    <svg className="w-6 h-6 text-blue-600 bg-blue-50 rounded-full p-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                 <button onClick={handleScrollToForm} className="px-8 py-4 bg-[#1a2f4c] hover:bg-slate-800 text-white font-bold rounded-lg transition-colors shadow-lg">
                   Request This Service
                 </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Request Form */}
      <div id="service-request-form" className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
           <h2 className="text-3xl font-bold text-[#1a2f4c] mb-4">Request Service Consultation</h2>
           <p className="text-slate-600">Please provide preliminary details about your requirements to ensure we allocate the perfect team to your account.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-slate-200 flex flex-col gap-8 relative overflow-hidden">
          
          {success && (
            <div className="absolute top-0 left-0 w-full bg-emerald-500 text-white p-4 text-center font-bold text-sm z-10 transition-all">
              Consultation Requested Successfully! We will review your case shortly.
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name *</label>
              <input name="name" type="text" className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 transition-colors" placeholder="Jane Doe" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Corporate Email *</label>
              <input name="email" type="email" className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 transition-colors" placeholder="jane@enterprise.com" required />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Business Category</label>
              <select name="category" className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 transition-colors text-slate-700">
                <option>Finance & Accounting</option>
                <option>Healthcare & Medical</option>
                <option>Retail & E-commerce</option>
                <option>Technology & Software</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Primary Service Interest</label>
              <select name="interest" className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 transition-colors text-slate-700">
                <option>Business Consulting</option>
                <option>Digital Marketing</option>
                <option>IT Solutions & Cloud</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Detailed Requirements *</label>
            <textarea 
              name="message"
              rows="5" 
              className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 transition-colors resize-none" 
              placeholder="Provide context regarding exactly what outcomes and scaling you are seeking..."
              required
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className={`w-full py-5 ${isSubmitting ? 'bg-slate-400' : 'bg-blue-600 hover:bg-blue-700'} text-white font-extrabold rounded-xl transition-all shadow-lg text-lg`}
          >
            {isSubmitting ? 'Transmitting via secure pipeline...' : 'Submit Service Request'}
          </button>
        </form>
      </div>

    </div>
  );
}
