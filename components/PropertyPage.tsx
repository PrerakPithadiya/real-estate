import React, { useState } from 'react';

interface PropertyPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

const PropertyPage: React.FC<PropertyPageProps> = ({ onBack, onNavigate }) => {
  const [showFullDesc, setShowFullDesc] = useState(false);

  return (
    <div className="bg-secondary min-h-screen text-gray-800 font-sans antialiased pb-20 md:pb-0 animate-fade-in">
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
                <div className="flex items-center cursor-pointer" onClick={onBack}>
                    <span className="text-2xl font-serif font-bold text-primary flex items-center">
                        <i className="fas fa-building text-accent mr-2"></i> LuxeEstate
                    </span>
                </div>
                <div className="hidden md:flex space-x-8">
                    <button onClick={onBack} className="text-gray-600 hover:text-primary font-medium transition-colors">Home</button>
                    <button className="text-primary font-bold transition-colors">Properties</button>
                    <button className="text-gray-600 hover:text-primary font-medium transition-colors">Agents</button>
                    <button onClick={() => onNavigate('blog')} className="text-gray-600 hover:text-primary font-medium transition-colors">Blog</button>
                </div>
                <div className="flex items-center space-x-4">
                    <button className="text-gray-600 hover:text-primary"><i className="fas fa-search text-xl"></i></button>
                    <button className="hidden md:block bg-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-slate-800 transition-colors">
                        Sign In
                    </button>
                    <button className="md:hidden text-gray-800 text-2xl" onClick={onBack}><i className="fas fa-times"></i></button>
                </div>
            </div>
        </div>
      </nav>

      {/* Image Gallery */}
      <section className="max-w-7xl mx-auto px-0 md:px-6 py-6">
          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-4 grid-rows-2 gap-4 h-[500px]">
              <div className="col-span-2 row-span-2 relative group overflow-hidden rounded-xl cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHJlYWwlMjBlc3RhdGV8ZW58MHx8MHx8fDA%3D" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Main View" />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="col-span-1 row-span-1 relative group overflow-hidden rounded-xl cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmVhbCUyMGVzdGF0ZXxlbnwwfHwwfHx8MA%3D%3D" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Interior" />
              </div>
              <div className="col-span-1 row-span-1 relative group overflow-hidden rounded-xl cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmVhbCUyMGVzdGF0ZXxlbnwwfHwwfHx8MA%3D%3D" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Kitchen" />
              </div>
              <div className="col-span-1 row-span-1 relative group overflow-hidden rounded-xl cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1634344656611-0773d8dbbe2c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cmVhbCUyMGVzdGF0ZXxlbnwwfHwwfHx8MA%3D%3D" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Pool" />
              </div>
              <div className="col-span-1 row-span-1 relative group overflow-hidden rounded-xl cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1448630360428-65456885c650?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHJlYWwlMjBlc3RhdGV8ZW58MHx8MHx8fDA%3D" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Bedroom" />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                      <span className="text-white font-bold text-lg"><i className="fas fa-images mr-2"></i>View All 12 Photos</span>
                  </div>
              </div>
          </div>

          {/* Mobile Horizontal Scroll */}
          <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory scrollbar-hide space-x-1 h-72">
              <div className="snap-center shrink-0 w-[90vw] h-full relative">
                  <img src="https://images.unsplash.com/photo-1600596542815-2a190f901694?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="Property" />
              </div>
              <div className="snap-center shrink-0 w-[90vw] h-full relative">
                  <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="Property" />
              </div>
              <div className="snap-center shrink-0 w-[90vw] h-full relative">
                  <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="Property" />
              </div>
          </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col lg:flex-row gap-12">
              
              {/* Left Column */}
              <div className="w-full lg:w-[70%] space-y-10">
                  
                  {/* Header */}
                  <div className="border-b border-gray-200 pb-8">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                          <div>
                              <div className="flex items-center gap-2 mb-2">
                                  <span className="bg-accent text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">For Sale</span>
                                  <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">Luxury</span>
                              </div>
                              <h1 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">Modern Seaside Villa</h1>
                              <p className="text-gray-500 text-lg"><i className="fas fa-map-marker-alt text-accent mr-2"></i>123 Ocean Drive, Beverly Hills, CA 90210</p>
                          </div>
                          <div className="mt-4 md:mt-0 text-left md:text-right">
                              <h2 className="text-3xl font-bold text-accent">$1,250,000</h2>
                              <p className="text-gray-400 text-sm">$357/sqft</p>
                          </div>
                      </div>

                      {/* Specs Bar */}
                      <div className="flex items-center gap-6 md:gap-12 text-gray-700 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                          <div className="flex flex-col items-center">
                              <i className="fas fa-bed text-2xl text-accent mb-1"></i>
                              <span className="font-bold">4 Beds</span>
                          </div>
                          <div className="w-px h-10 bg-gray-200"></div>
                          <div className="flex flex-col items-center">
                              <i className="fas fa-bath text-2xl text-accent mb-1"></i>
                              <span className="font-bold">5 Baths</span>
                          </div>
                          <div className="w-px h-10 bg-gray-200"></div>
                          <div className="flex flex-col items-center">
                              <i className="fas fa-ruler-combined text-2xl text-accent mb-1"></i>
                              <span className="font-bold">3,500 sqft</span>
                          </div>
                          <div className="w-px h-10 bg-gray-200"></div>
                           <div className="flex flex-col items-center">
                              <i className="fas fa-calendar-alt text-2xl text-accent mb-1"></i>
                              <span className="font-bold">Built 2022</span>
                          </div>
                      </div>
                  </div>

                  {/* Description */}
                  <div className="prose max-w-none text-gray-600">
                      <h3 className="text-2xl font-serif font-bold text-primary mb-4">About this Property</h3>
                      <p className="leading-relaxed mb-4">
                          Experience the pinnacle of luxury living in this stunning modern villa. Featuring panoramic ocean views, this custom-built masterpiece offers an open-concept floor plan designed for seamless indoor-outdoor living. The chef's kitchen is equipped with top-of-the-line appliances, while the master suite serves as a private sanctuary with a spa-like bathroom.
                      </p>
                      {showFullDesc && (
                        <p className="leading-relaxed mb-4 animate-fade-in">
                            Additional highlights include a home theater, wine cellar, and a smart home automation system. The expansive backyard features an infinity pool, fire pit, and outdoor kitchen, perfect for entertaining. Located minutes from world-class dining and shopping.
                        </p>
                      )}
                      <button 
                        onClick={() => setShowFullDesc(!showFullDesc)} 
                        className="text-accent font-bold hover:text-accentHover focus:outline-none"
                      >
                          {showFullDesc ? 'Read Less' : 'Read More'}
                      </button>
                  </div>

                  {/* Amenities */}
                  <div>
                      <h3 className="text-2xl font-serif font-bold text-primary mb-6">Amenities</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                          <div className="flex items-center gap-3 text-gray-600 bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                              <i className="fas fa-swimming-pool text-accent text-xl"></i>
                              <span className="font-medium">Infinity Pool</span>
                          </div>
                          <div className="flex items-center gap-3 text-gray-600 bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                              <i className="fas fa-dumbbell text-accent text-xl"></i>
                              <span className="font-medium">Private Gym</span>
                          </div>
                           <div className="flex items-center gap-3 text-gray-600 bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                              <i className="fas fa-wifi text-accent text-xl"></i>
                              <span className="font-medium">High-Speed WiFi</span>
                          </div>
                           <div className="flex items-center gap-3 text-gray-600 bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                              <i className="fas fa-car text-accent text-xl"></i>
                              <span className="font-medium">3-Car Garage</span>
                          </div>
                           <div className="flex items-center gap-3 text-gray-600 bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                              <i className="fas fa-temperature-low text-accent text-xl"></i>
                              <span className="font-medium">Central AC</span>
                          </div>
                           <div className="flex items-center gap-3 text-gray-600 bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                              <i className="fas fa-video text-accent text-xl"></i>
                              <span className="font-medium">Security System</span>
                          </div>
                      </div>
                  </div>

                  {/* Location Map Placeholder */}
                  <div>
                      <h3 className="text-2xl font-serif font-bold text-primary mb-6">Location</h3>
                      <div className="bg-gray-200 h-80 rounded-xl flex items-center justify-center relative overflow-hidden group">
                          <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80" alt="Map Blur" className="absolute inset-0 w-full h-full object-cover blur-sm opacity-50" />
                          <div className="z-10 text-center">
                              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg mx-auto mb-4">
                                  <i className="fas fa-map-marked-alt text-3xl text-accent"></i>
                              </div>
                              <button className="bg-primary hover:bg-slate-800 text-white px-6 py-3 rounded-lg font-bold shadow-lg transition-colors">
                                  View on Map
                              </button>
                          </div>
                      </div>
                  </div>
              </div>

              {/* Right Column (Sticky Sidebar) */}
              <div className="w-full lg:w-[30%]">
                  <div className="sticky top-28 space-y-6">
                      
                      {/* Agent Card */}
                      <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
                          <div className="flex items-center gap-4 mb-6">
                              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80" className="w-16 h-16 rounded-full object-cover border-2 border-accent" alt="Agent" />
                              <div>
                                  <h4 className="font-bold text-lg text-primary">Elena Rodriguez</h4>
                                  <p className="text-xs text-gray-500 uppercase tracking-wide">Senior Listing Agent</p>
                                  <div className="text-accent text-xs mt-1">
                                      <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i> (48 Reviews)
                                  </div>
                              </div>
                          </div>
                          
                          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                              <input type="text" placeholder="Your Name" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-accent outline-none" />
                              <input type="email" placeholder="Your Email" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-accent outline-none" />
                              <input type="tel" placeholder="Your Phone" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-accent outline-none" />
                              <textarea placeholder="I'm interested in this property..." className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm h-24 resize-none focus:ring-2 focus:ring-accent outline-none"></textarea>
                              <button className="w-full bg-primary hover:bg-slate-800 text-white font-bold py-3 rounded-lg transition-colors">
                                  Send Message
                              </button>
                          </form>

                          <div className="mt-6 flex gap-3">
                               <button className="flex-1 bg-white border-2 border-accent text-accent hover:bg-accent hover:text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center">
                                  <i className="fas fa-phone-alt mr-2"></i> Call
                              </button>
                               <button className="flex-1 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center">
                                  <i className="fab fa-whatsapp mr-2 text-xl"></i> Chat
                              </button>
                          </div>
                      </div>

                      {/* Mortgage Calculator (Mini) */}
                      <div className="bg-gray-50 rounded-xl border border-gray-200 p-6">
                           <h4 className="font-bold text-primary mb-4 text-sm uppercase">Est. Monthly Payment</h4>
                           <div className="text-3xl font-serif font-bold text-gray-800 mb-2">$5,420</div>
                           <p className="text-xs text-gray-500 mb-4">Based on 20% down, 30-year fixed, 6.5% interest.</p>
                           <button className="text-accent text-sm font-bold hover:underline">Customize Calculation</button>
                      </div>
                  </div>
              </div>
          </div>
      </main>

      {/* Similar Properties */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-t border-gray-200 mt-12">
          <h3 className="text-2xl font-serif font-bold text-primary mb-8">Similar Properties You Might Like</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer">
                  <div className="relative h-56 overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" alt="Prop 1" />
                      <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-2 py-1 rounded">For Sale</div>
                  </div>
                  <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-lg text-primary line-clamp-1">Contemporary Hills Estate</h4>
                          <span className="text-accent font-bold">$1.4M</span>
                      </div>
                      <p className="text-gray-500 text-sm mb-4"><i className="fas fa-map-marker-alt mr-2 text-gray-400"></i>Hollywood Hills, CA</p>
                      <div className="flex gap-4 text-sm text-gray-600">
                          <span><i className="fas fa-bed mr-1"></i> 3</span>
                          <span><i className="fas fa-bath mr-1"></i> 3</span>
                          <span><i className="fas fa-ruler-combined mr-1"></i> 2,800 sqft</span>
                      </div>
                  </div>
              </div>
               {/* Card 2 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer">
                  <div className="relative h-56 overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" alt="Prop 2" />
                      <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-2 py-1 rounded">For Sale</div>
                  </div>
                  <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-lg text-primary line-clamp-1">Modern Glass House</h4>
                          <span className="text-accent font-bold">$980k</span>
                      </div>
                      <p className="text-gray-500 text-sm mb-4"><i className="fas fa-map-marker-alt mr-2 text-gray-400"></i>Silver Lake, CA</p>
                      <div className="flex gap-4 text-sm text-gray-600">
                          <span><i className="fas fa-bed mr-1"></i> 3</span>
                          <span><i className="fas fa-bath mr-1"></i> 2</span>
                          <span><i className="fas fa-ruler-combined mr-1"></i> 2,100 sqft</span>
                      </div>
                  </div>
              </div>
               {/* Card 3 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer">
                  <div className="relative h-56 overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" alt="Prop 3" />
                      <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-2 py-1 rounded">For Sale</div>
                  </div>
                  <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-lg text-primary line-clamp-1">Coastal Luxury Condo</h4>
                          <span className="text-accent font-bold">$1.1M</span>
                      </div>
                      <p className="text-gray-500 text-sm mb-4"><i className="fas fa-map-marker-alt mr-2 text-gray-400"></i>Santa Monica, CA</p>
                      <div className="flex gap-4 text-sm text-gray-600">
                          <span><i className="fas fa-bed mr-1"></i> 2</span>
                          <span><i className="fas fa-bath mr-1"></i> 2.5</span>
                          <span><i className="fas fa-ruler-combined mr-1"></i> 1,900 sqft</span>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 flex shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
          <button className="flex-1 bg-white text-primary font-bold py-4 flex items-center justify-center border-r border-gray-100 active:bg-gray-50">
              <i className="fas fa-phone-alt mr-2 text-accent"></i> Call Agent
          </button>
          <button className="flex-1 bg-accent text-white font-bold py-4 flex items-center justify-center active:bg-accentHover">
              <i className="fab fa-whatsapp mr-2 text-xl"></i> WhatsApp
          </button>
      </div>

    </div>
  );
};

export default PropertyPage;