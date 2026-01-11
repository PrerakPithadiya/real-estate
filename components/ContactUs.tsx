import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, ArrowLeft, Send, Home } from 'lucide-react';

interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
}

interface ContactUsProps {
  onBack: () => void;
}

const ContactUs: React.FC<ContactUsProps> = ({ onBack }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    alert("Enquiry sent! We will contact you shortly.");
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-secondary min-h-screen font-sans text-gray-800 animate-fade-in pb-20 md:pb-0">
      
      {/* Navbar Placeholder / Back Button */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
            <button onClick={onBack} className="flex items-center text-gray-600 hover:text-primary font-bold transition-colors">
                <ArrowLeft className="w-5 h-5 mr-2" /> Back to Home
            </button>
            <span className="font-serif font-bold text-xl text-primary flex items-center">
                 <Home className="w-5 h-5 mr-2 text-accent" /> LuxeEstate
            </span>
        </div>
      </div>

      {/* Header Section (Reassurance) */}
      <section className="bg-primary text-white py-16 px-6 text-center">
          <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Contact Us</h1>
              <p className="text-xl text-gray-300 font-light">
                  Have a question or looking for the right property? We’re here to help you every step of the way.
              </p>
          </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-10 relative z-10">
          
          {/* Contact Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {/* Call Us */}
              <div className="bg-white p-8 rounded-xl shadow-lg border-b-4 border-accent text-center hover:-translate-y-1 transition-transform duration-300">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                      <Phone className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-1">Call Us</h3>
                  <p className="text-2xl font-bold text-accent mb-2">+1 (310) 555-0123</p>
                  <div className="flex items-center justify-center text-gray-500 text-sm">
                      <Clock className="w-4 h-4 mr-2" /> Mon-Sat, 9am-7pm
                  </div>
              </div>

              {/* WhatsApp */}
              <div className="bg-white p-8 rounded-xl shadow-lg border-b-4 border-[#25D366] text-center hover:-translate-y-1 transition-transform duration-300">
                  <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 text-[#25D366]">
                      <MessageCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">Chat on WhatsApp</h3>
                  <p className="text-gray-500 text-sm mb-4">Get instant answers to your questions.</p>
                  <button className="bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-2 rounded-full font-bold transition-colors inline-flex items-center">
                      Chat Now
                  </button>
              </div>

              {/* Email */}
              <div className="bg-white p-8 rounded-xl shadow-lg border-b-4 border-blue-500 text-center hover:-translate-y-1 transition-transform duration-300">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                      <Mail className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-1">Email Us</h3>
                  <p className="text-lg font-bold text-primary break-all mb-2">hello@luxeestate.ai</p>
                  <p className="text-gray-500 text-sm">We respond within 24 hours.</p>
              </div>
          </div>

          {/* Main Content Area (Split Layout) */}
          <div className="flex flex-col lg:flex-row gap-8 mb-16">
              
              {/* Left Column: The Form */}
              <div className="w-full lg:w-1/2 bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                  <h2 className="text-2xl font-serif font-bold text-primary mb-6">Send an Enquiry</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                          <input 
                              type="text" 
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="John Doe"
                              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent outline-none transition-all"
                          />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number <span className="text-red-500">*</span></label>
                              <input 
                                  type="tel" 
                                  name="phone"
                                  value={formData.phone}
                                  onChange={handleChange}
                                  required
                                  placeholder="+1 (555) 000-0000"
                                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent outline-none transition-all"
                              />
                          </div>
                          <div>
                              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                              <input 
                                  type="email" 
                                  name="email"
                                  value={formData.email}
                                  onChange={handleChange}
                                  placeholder="john@example.com"
                                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent outline-none transition-all"
                              />
                          </div>
                      </div>
                      <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                          <textarea 
                              name="message"
                              value={formData.message}
                              onChange={handleChange}
                              placeholder="I'm interested in buying a property in Beverly Hills..."
                              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent outline-none h-32 resize-none transition-all"
                          ></textarea>
                      </div>
                      <button type="submit" className="w-full bg-accent hover:bg-accentHover text-white font-bold py-4 rounded-lg transition-colors shadow-lg shadow-accent/20 flex items-center justify-center">
                          <Send className="w-5 h-5 mr-2" /> Send Enquiry
                      </button>
                  </form>
              </div>

              {/* Right Column: Info & Map */}
              <div className="w-full lg:w-1/2 space-y-8">
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                      <h3 className="text-xl font-bold text-primary mb-6">Visit Our Office</h3>
                      <div className="space-y-4 text-gray-600">
                          <div className="flex items-start">
                              <MapPin className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                              <p>123 Luxury Lane, Suite 100<br/>Beverly Hills, CA 90210</p>
                          </div>
                          <div className="flex items-start">
                              <Clock className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                              <div>
                                  <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                                  <p>Saturday: 10:00 AM - 4:00 PM</p>
                                  <p>Sunday: By Appointment</p>
                              </div>
                          </div>
                      </div>
                  </div>

                  {/* Map Placeholder */}
                  <div className="bg-slate-200 rounded-xl h-64 border border-gray-300 flex items-center justify-center relative overflow-hidden group">
                      {/* Simulated Map Elements */}
                      <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
                      <div className="z-10 flex flex-col items-center">
                          <MapPin className="w-12 h-12 text-primary drop-shadow-md mb-2 animate-bounce" />
                          <span className="font-bold text-gray-600 bg-white/80 px-3 py-1 rounded backdrop-blur-sm">LuxeEstate HQ</span>
                      </div>
                      <button className="absolute bottom-4 right-4 bg-white text-xs font-bold px-3 py-2 rounded shadow hover:bg-gray-50 text-gray-700">
                          Open in Google Maps
                      </button>
                  </div>
              </div>
          </div>

          {/* Final CTA */}
          <div className="text-center pb-12">
              <h2 className="text-2xl font-serif font-bold text-primary mb-2">Let’s find the right property together.</h2>
              <p className="text-gray-500">Our agents are ready to help you find your dream home.</p>
          </div>

      </div>

      {/* Sticky Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 flex shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
          <button className="flex-1 bg-primary text-white font-bold py-4 flex items-center justify-center active:bg-slate-800">
              <Phone className="w-5 h-5 mr-2" /> Call Now
          </button>
          <button className="flex-1 bg-[#25D366] text-white font-bold py-4 flex items-center justify-center active:bg-[#128C7E]">
              <MessageCircle className="w-5 h-5 mr-2" /> WhatsApp
          </button>
      </div>

    </div>
  );
};

export default ContactUs;