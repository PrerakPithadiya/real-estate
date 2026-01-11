import React, { useState, useEffect } from 'react';
import { getMarketTrends, findNearbyPlaces } from './services/geminiService';
import RenovationModal from './components/RenovationModal';
import DreamHomeGenerator from './components/DreamHomeGenerator';
import ChatBot from './components/ChatBot';
import PropertyPage from './components/PropertyPage';
import BlogList from './components/BlogList';
import BlogPostView from './components/BlogPost';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import { BlogPost } from './types';

type ViewState = 'home' | 'property' | 'blog-list' | 'blog-post' | 'about' | 'contact';

function App() {
  const [marketTrends, setMarketTrends] = useState<{title: string, summary: string}[]>([]);
  const [showRenovation, setShowRenovation] = useState(false);
  const [selectedPropertyImage, setSelectedPropertyImage] = useState('');
  const [scoutLocation, setScoutLocation] = useState('');
  const [scoutResult, setScoutResult] = useState<string | null>(null);
  const [scoutLoading, setScoutLoading] = useState(false);
  
  // Navigation State
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    // Load market trends on mount
    getMarketTrends().then(setMarketTrends);
  }, []);

  const handleRenovationClick = (img: string) => {
    setSelectedPropertyImage(img);
    setShowRenovation(true);
  };

  const handleScout = async () => {
    if(!scoutLocation) return;
    setScoutLoading(true);
    setScoutResult(null);
    try {
      const result = await findNearbyPlaces(scoutLocation, "coffee shops and parks");
      setScoutResult(result);
    } finally {
      setScoutLoading(false);
    }
  }

  const navigateToBlog = () => {
    setCurrentView('blog-list');
    window.scrollTo(0, 0);
  };

  const navigateToHome = () => {
    setCurrentView('home');
    window.scrollTo(0, 0);
  };
  
  const navigateToAbout = () => {
    setCurrentView('about');
    window.scrollTo(0, 0);
  };

  const navigateToContact = () => {
    setCurrentView('contact');
    window.scrollTo(0, 0);
  };
  
  const handleReadBlogPost = (post: BlogPost) => {
    setSelectedBlogPost(post);
    setCurrentView('blog-post');
    window.scrollTo(0, 0);
  };

  const handleNavigate = (view: string) => {
      if (view === 'property') setCurrentView('property');
      if (view === 'home') navigateToHome();
      if (view === 'about') navigateToAbout();
      if (view === 'blog') navigateToBlog();
      if (view === 'contact') navigateToContact();
      window.scrollTo(0, 0);
  };

  // View Routing
  if (currentView === 'property') {
    return (
      <>
        <PropertyPage 
            onBack={navigateToHome} 
            onNavigate={(page) => handleNavigate(page)}
        />
        <ChatBot />
      </>
    );
  }

  if (currentView === 'blog-list') {
    return (
      <>
        <BlogList 
            onReadPost={handleReadBlogPost} 
            onBack={navigateToHome} 
        />
        <ChatBot />
      </>
    );
  }

  if (currentView === 'blog-post' && selectedBlogPost) {
    return (
      <>
        <BlogPostView 
            post={selectedBlogPost} 
            onBack={navigateToBlog}
            onReadRelated={handleReadBlogPost}
        />
        <ChatBot />
      </>
    );
  }

  if (currentView === 'about') {
    return (
      <>
        <AboutUs 
            onBack={navigateToHome}
            onNavigate={handleNavigate}
        />
        <ChatBot />
      </>
    );
  }

  if (currentView === 'contact') {
    return (
      <>
        <ContactUs 
            onBack={navigateToHome}
        />
        <ChatBot />
      </>
    );
  }

  // Default Home View
  return (
    <div className="font-sans text-gray-800 animate-fade-in">
      
      {/* 1. Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center text-white overflow-hidden bg-gray-900">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=80" 
          alt="Modern Luxury Home" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 leading-tight">
            Find Your Perfect Home, <br/> Without the Hassle.
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light text-gray-100 max-w-2xl mx-auto">
            We make buying and selling simple, transparent, and efficient with the power of AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setCurrentView('property')}
              className="bg-accent hover:bg-accentHover text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg shadow-accent/20"
            >
              Browse Properties
            </button>
            <button 
              onClick={navigateToContact}
              className="bg-transparent border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg font-bold text-lg transition-all"
            >
              Talk to an Agent
            </button>
          </div>
        </div>
      </section>

      {/* 2. Search / Quick Filters */}
      <section className="relative z-30 -mt-12 px-4 mb-20">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 w-full space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Location</label>
              <div className="relative">
                <i className="fas fa-map-marker-alt absolute left-4 top-3.5 text-gray-400"></i>
                <input 
                  type="text" 
                  placeholder="City, Neighborhood, ZIP" 
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                  value={scoutLocation}
                  onChange={(e) => setScoutLocation(e.target.value)}
                />
              </div>
            </div>
            <div className="flex-1 w-full space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Property Type</label>
              <div className="relative">
                <i className="fas fa-home absolute left-4 top-3.5 text-gray-400"></i>
                <select className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none appearance-none">
                  <option>Any Type</option>
                  <option>House</option>
                  <option>Apartment</option>
                  <option>Condo</option>
                </select>
              </div>
            </div>
            <div className="flex-1 w-full space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Budget Range</label>
              <div className="relative">
                <i className="fas fa-dollar-sign absolute left-4 top-3.5 text-gray-400"></i>
                <select className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none appearance-none">
                  <option>Any Price</option>
                  <option>$100k - $300k</option>
                  <option>$300k - $600k</option>
                  <option>$600k+</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
                <button className="bg-primary hover:bg-slate-800 text-white px-8 py-3 rounded-lg font-bold transition-colors w-full md:w-auto">
                    Search
                </button>
                <button 
                  onClick={handleScout}
                  className="bg-accent hover:bg-accentHover text-white px-4 py-3 rounded-lg font-bold transition-colors w-full md:w-auto whitespace-nowrap tooltip relative group"
                  title="Use Gemini Maps to find amenities nearby"
                >
                    <i className="fas fa-map-marked-alt"></i>
                    <span className="sr-only">AI Scout</span>
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs bg-black text-white rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">AI Scout</span>
                </button>
            </div>
          </div>
          {scoutResult && (
             <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-lg text-sm text-blue-800 animate-fade-in">
                <div className="font-bold mb-2 flex items-center"><i className="fas fa-sparkles mr-2 text-accent"></i> Gemini Scout Report for {scoutLocation}</div>
                <div className="prose prose-sm max-w-none text-blue-900" dangerouslySetInnerHTML={{__html: scoutResult.replace(/\n/g, '<br/>')}}></div>
             </div>
          )}
           {scoutLoading && (
             <div className="mt-4 p-4 text-center text-sm text-gray-500">
                <i className="fas fa-spinner fa-spin mr-2"></i> Scouting location with Gemini Maps...
             </div>
          )}
        </div>
      </section>

      {/* 3. Featured Properties */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">Featured Properties</h2>
            <p className="text-gray-500">Hand-picked selection of quality homes.</p>
          </div>
          <button 
            onClick={() => setCurrentView('property')}
            className="hidden md:block text-accent font-bold hover:text-accentHover group"
          >
            View All Properties <i className="fas fa-arrow-right ml-1 transform group-hover:translate-x-1 transition-transform"></i>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { price: "$850,000", title: "Modern Villa", loc: "Beverly Hills, CA", beds: 4, baths: 3, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" },
            { price: "$620,000", title: "Urban Loft", loc: "Downtown NY", beds: 2, baths: 2, img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80" },
            { price: "$1,200,000", title: "Seaside Retreat", loc: "Malibu, CA", beds: 5, baths: 4, img: "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=800&q=80" },
          ].map((prop, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl transition-shadow duration-300 border border-gray-100">
              <div className="relative h-64 overflow-hidden">
                <img src={prop.img} alt={prop.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
                  For Sale
                </div>
                <button 
                  onClick={() => handleRenovationClick(prop.img)}
                  className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-primary text-xs font-bold px-3 py-2 rounded-lg shadow-lg backdrop-blur-sm transition-all flex items-center"
                >
                  <i className="fas fa-paint-roller mr-2 text-accent"></i> Visualize Renovation
                </button>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-800">{prop.title}</h3>
                  <span className="text-accent font-bold text-lg">{prop.price}</span>
                </div>
                <p className="text-gray-500 text-sm mb-4"><i className="fas fa-map-marker-alt mr-2 text-gray-400"></i>{prop.loc}</p>
                <div className="flex items-center gap-6 text-sm text-gray-600 mb-6 border-t border-gray-100 pt-4">
                  <span><i className="fas fa-bed mr-2 text-gray-400"></i>{prop.beds} Beds</span>
                  <span><i className="fas fa-bath mr-2 text-gray-400"></i>{prop.baths} Baths</span>
                  <span><i className="fas fa-ruler-combined mr-2 text-gray-400"></i>2,400 sqft</span>
                </div>
                <button 
                    onClick={() => setCurrentView('property')}
                    className="w-full bg-secondary hover:bg-gray-100 text-primary font-bold py-3 rounded-lg transition-colors border border-gray-200"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <button onClick={() => setCurrentView('property')} className="text-accent font-bold hover:text-accentHover">
            View All Properties <i className="fas fa-arrow-right ml-1"></i>
          </button>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Why Choose LuxeEstate?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">We combine traditional expertise with cutting-edge AI technology to deliver superior results.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: "fa-check-circle", title: "Verified Listings", desc: "Every home is vetted for authenticity and quality assurance." },
              { icon: "fa-users", title: "Local Expertise", desc: "Agents with deep knowledge of your specific neighborhood trends." },
              { icon: "fa-search-dollar", title: "Transparent Pricing", desc: "No hidden fees. Detailed breakdowns of all costs upfront." },
              { icon: "fa-headset", title: "End-to-End Support", desc: "From viewing to closing, we guide you every step of the way." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/5 p-8 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                <div className="w-14 h-14 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                  <i className={`fas ${item.icon} text-2xl text-accent`}></i>
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Dream Home Generator Feature */}
      <DreamHomeGenerator />

      {/* 5. About Snapshot */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/10 rounded-full z-0"></div>
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80" 
                alt="Our Mission" 
                className="relative z-10 rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl z-20 max-w-xs hidden md:block">
                <div className="text-4xl font-bold text-accent mb-1">15+</div>
                <div className="text-sm font-bold text-gray-600">Years of Excellence in Real Estate</div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 space-y-6">
            <h4 className="text-accent font-bold uppercase tracking-widest text-sm">About Us</h4>
            <h2 className="text-4xl font-serif font-bold text-primary leading-tight">We're on a Mission to <br/>Change Real Estate.</h2>
            <p className="text-gray-600 leading-relaxed">
              At LuxeEstate, we believe that finding a home is more than just a transaction; it's about finding your place in the world. 
              We leverage data-driven insights and AI tools to empower our clients to make the best decisions.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our team of dedicated professionals works tirelessly to ensure that your buying or selling experience is seamless, profitable, and enjoyable.
            </p>
            <button 
                onClick={navigateToAbout}
                className="bg-primary hover:bg-slate-800 text-white px-8 py-4 rounded-lg font-bold transition-colors inline-block mt-4"
            >
              Learn More About Us
            </button>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="bg-secondary py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">What Our Clients Say</h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "LuxeEstate made selling our home effortless. The AI renovation tool helped buyers see the potential instantly.", name: "Sarah Jenkins", role: "Seller" },
              { text: "The team was incredibly responsive and knowledgeable. They found us a home that wasn't even on the market yet.", name: "Michael Chen", role: "Buyer" },
              { text: "Professional, transparent, and tech-savvy. The best real estate experience I've had in 20 years of investing.", name: "David Miller", role: "Investor" },
            ].map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 relative">
                <i className="fas fa-quote-left text-4xl text-gray-200 absolute top-6 left-6"></i>
                <div className="relative z-10 pt-8">
                  <div className="flex text-accent mb-4">
                    {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star text-sm"></i>)}
                  </div>
                  <p className="text-gray-600 italic mb-6">"{t.text}"</p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-bold mr-3">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-primary">{t.name}</div>
                      <div className="text-xs text-gray-500 uppercase">{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Blog Highlights (Market Trends) */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">Market Insights</h2>
            <p className="text-gray-500">Live trends powered by Gemini Search Grounding.</p>
          </div>
          <button onClick={navigateToBlog} className="hidden md:block text-accent font-bold hover:text-accentHover">
            Read All Articles
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {marketTrends.length > 0 ? marketTrends.map((trend, idx) => (
            <div key={idx} className="flex flex-col h-full bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-200 relative">
                <img 
                  src={`https://picsum.photos/seed/${idx+10}/800/600`} 
                  alt="Blog" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-bold text-primary">
                    AI Trend Analysis
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-primary mb-3">{trend.title}</h3>
                <p className="text-gray-600 text-sm mb-4 flex-1">{trend.summary}</p>
                <button onClick={navigateToBlog} className="text-accent font-bold hover:text-accentHover text-sm uppercase tracking-wider inline-flex items-center">
                  Read Analysis <i className="fas fa-arrow-right ml-2 text-xs"></i>
                </button>
              </div>
            </div>
          )) : (
            // Skeleton loader
             [1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse bg-gray-100 rounded-xl h-96"></div>
             ))
          )}
        </div>
      </section>

      {/* 8. Final CTA & Footer */}
      <footer className="bg-primary text-white">
        <div className="py-20 px-6 text-center border-b border-gray-800">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Looking to Buy or Sell? Let’s Talk.</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto text-lg">
            Schedule a free consultation with our top agents today and discover the LuxeEstate difference.
          </p>
          <button 
            onClick={navigateToContact}
            className="bg-accent hover:bg-accentHover text-white px-10 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg shadow-accent/20"
          >
            Contact Us
          </button>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="text-2xl font-serif font-bold text-white mb-6 flex items-center">
                <i className="fas fa-building text-accent mr-3"></i> LuxeEstate
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                Premium real estate services enhanced by artificial intelligence for a smarter, faster experience.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><button onClick={() => setCurrentView('property')} className="hover:text-accent transition-colors">Properties</button></li>
                <li><button onClick={navigateToAbout} className="hover:text-accent transition-colors">Agents</button></li>
                <li><a href="#" className="hover:text-accent transition-colors">Services</a></li>
                <li><button onClick={navigateToBlog} className="hover:text-accent transition-colors">Blog</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Services</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-accent transition-colors">Buy a Home</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Sell Your Home</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Property Management</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">AI Renovation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Connect</h4>
              <div className="flex space-x-4 mb-6">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-accent transition-colors"><i className="fab fa-facebook-f"></i></a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-accent transition-colors"><i className="fab fa-twitter"></i></a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-accent transition-colors"><i className="fab fa-instagram"></i></a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-accent transition-colors"><i className="fab fa-linkedin-in"></i></a>
              </div>
              <p className="text-gray-500 text-sm">
                123 Luxury Lane, Suite 100<br/>
                Beverly Hills, CA 90210
              </p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-800 text-sm text-gray-500">
            <div>&copy; 2024 LuxeEstate AI. All rights reserved.</div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <RenovationModal 
        isOpen={showRenovation} 
        onClose={() => setShowRenovation(false)} 
        defaultImage={selectedPropertyImage}
      />
      <ChatBot />
    </div>
  );
}

export default App;