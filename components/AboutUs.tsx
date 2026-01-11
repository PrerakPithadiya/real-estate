import React from 'react';
import { ArrowLeft, Shield, Users, Heart, Award, Home, Phone } from 'lucide-react';
import { TeamMember } from '../types';

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Elena Rodriguez',
    role: 'Senior Listing Agent',
    bio: 'With over 15 years in luxury real estate, Elena specializes in high-value coastal properties and seamless negotiations.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    name: 'David Chen',
    role: 'Head of Market Analysis',
    bio: 'David combines data science with real estate trends to give our clients a competitive edge in pricing and investment.',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    name: 'Sarah Jenkins',
    role: 'Client Success Manager',
    bio: 'Sarah ensures every step of your buying or selling journey is transparent, organized, and stress-free.',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '4',
    name: 'Michael Ross',
    role: 'First-Time Buyer Specialist',
    bio: 'Passionate about helping new buyers navigate the complex market with confidence and clarity.',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80'
  }
];

interface AboutUsProps {
  onBack: () => void;
  onNavigate: (view: string) => void;
}

const AboutUs: React.FC<AboutUsProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="bg-secondary min-h-screen font-sans text-gray-800 animate-fade-in">
      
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

      {/* Section A: Hero */}
      <section className="py-20 px-6 bg-secondary text-center">
          <div className="max-w-4xl mx-auto">
              <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">Who We Are</span>
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary mb-6 leading-tight">
                  Helping you find the <span className="text-accent">right home</span>,<br/> not just any home.
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto">
                  We are a team of dedicated experts combining traditional hospitality with cutting-edge AI technology to redefine the real estate experience.
              </p>
          </div>
      </section>

      {/* Section B: The Story & Mission */}
      <section className="bg-white py-20 px-6">
          <div className="max-w-7xl mx-auto">
              <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
                  <div className="lg:w-1/2 relative">
                      <div className="absolute top-4 left-4 w-full h-full border-2 border-accent rounded-2xl z-0 transform translate-x-4 translate-y-4"></div>
                      <img 
                          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80" 
                          alt="Our Team" 
                          className="rounded-2xl shadow-xl w-full relative z-10"
                      />
                  </div>
                  <div className="lg:w-1/2 space-y-6">
                      <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">Our Story</h2>
                      <p className="text-gray-600 leading-relaxed">
                          LuxeEstate began with a simple frustration: the real estate market was opaque, slow, and often impersonal. We wanted to build something different—a brokerage that puts the client's needs above the commission.
                      </p>
                      <p className="text-gray-600 leading-relaxed">
                          By integrating artificial intelligence for accurate market predictions and renovation visualization, we empower our clients to see potential where others see problems. But at our core, we remain human-first. Technology handles the data; we handle the relationships.
                      </p>
                  </div>
              </div>

              {/* Values Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-secondary p-8 rounded-xl border border-gray-100 text-center hover:-translate-y-1 transition-transform duration-300">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-accent">
                          <Shield className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold text-primary mb-3">Trust & Transparency</h3>
                      <p className="text-gray-500 text-sm">We believe in radical honesty. You'll know every detail, every cost, and every risk before you sign.</p>
                  </div>
                  <div className="bg-secondary p-8 rounded-xl border border-gray-100 text-center hover:-translate-y-1 transition-transform duration-300">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-accent">
                          <Users className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold text-primary mb-3">Client-Obsessed</h3>
                      <p className="text-gray-500 text-sm">We don't just close deals; we build relationships. Your long-term happiness is our only metric of success.</p>
                  </div>
                  <div className="bg-secondary p-8 rounded-xl border border-gray-100 text-center hover:-translate-y-1 transition-transform duration-300">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-accent">
                          <Award className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold text-primary mb-3">Excellence Driven</h3>
                      <p className="text-gray-500 text-sm">From marketing your home to negotiating the final price, we settle for nothing less than the best result.</p>
                  </div>
              </div>
          </div>
      </section>

      {/* Section C: Stats */}
      <section className="bg-primary py-16 text-white">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-800">
              <div className="p-4">
                  <div className="text-5xl font-serif font-bold text-accent mb-2">15+</div>
                  <div className="text-gray-400 uppercase tracking-widest text-sm font-bold">Years Experience</div>
              </div>
              <div className="p-4">
                  <div className="text-5xl font-serif font-bold text-accent mb-2">$850M</div>
                  <div className="text-gray-400 uppercase tracking-widest text-sm font-bold">Properties Sold</div>
              </div>
              <div className="p-4">
                  <div className="text-5xl font-serif font-bold text-accent mb-2">2,400+</div>
                  <div className="text-gray-400 uppercase tracking-widest text-sm font-bold">Happy Clients</div>
              </div>
          </div>
      </section>

      {/* Section D: The Team */}
      <section className="bg-secondary py-20 px-6">
          <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Meet the Team</h2>
                  <p className="text-gray-500 max-w-2xl mx-auto">The people behind the platform. Dedicated, experienced, and ready to work for you.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {TEAM_MEMBERS.map((member) => (
                      <div key={member.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group">
                          <div className="h-64 overflow-hidden relative">
                              <img 
                                  src={member.imageUrl} 
                                  alt={member.name} 
                                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                  <div className="flex gap-2 text-white">
                                      <a href="#" className="hover:text-accent"><i className="fab fa-linkedin"></i></a>
                                      <a href="#" className="hover:text-accent"><i className="fab fa-twitter"></i></a>
                                      <a href="#" className="hover:text-accent"><i className="fas fa-envelope"></i></a>
                                  </div>
                              </div>
                          </div>
                          <div className="p-6">
                              <h3 className="font-bold text-lg text-primary">{member.name}</h3>
                              <p className="text-accent text-xs font-bold uppercase mb-3">{member.role}</p>
                              <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                                  {member.bio}
                              </p>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Section E: CTA */}
      <section className="bg-white py-20 px-6 border-t border-gray-100">
          <div className="max-w-4xl mx-auto text-center bg-gray-900 rounded-3xl p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent opacity-10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 opacity-10 rounded-full blur-3xl -ml-16 -mb-16"></div>
              
              <div className="relative z-10">
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">Ready to find your next home?</h2>
                  <p className="text-gray-400 mb-8 text-lg max-w-xl mx-auto">
                      Whether you are buying, selling, or just looking, our team is here to guide you every step of the way.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button 
                          onClick={() => onNavigate('property')}
                          className="bg-accent hover:bg-accentHover text-white px-8 py-4 rounded-lg font-bold transition-colors shadow-lg"
                      >
                          View Properties
                      </button>
                      <button 
                          className="bg-transparent border-2 border-gray-600 hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg font-bold transition-colors flex items-center justify-center"
                      >
                          <Phone className="w-4 h-4 mr-2" /> Contact Us
                      </button>
                  </div>
              </div>
          </div>
      </section>

    </div>
  );
};

export default AboutUs;