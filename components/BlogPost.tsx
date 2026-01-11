import React from 'react';
import { BlogPost } from '../types';
import { BLOG_POSTS } from './BlogList';
import { ArrowLeft, Calendar, User, Clock, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';

interface BlogPostProps {
  post: BlogPost;
  onBack: () => void;
  onReadRelated: (post: BlogPost) => void;
}

const BlogPostView: React.FC<BlogPostProps> = ({ post, onBack, onReadRelated }) => {
  const relatedPosts = BLOG_POSTS.filter(p => p.id !== post.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-secondary animate-fade-in">
      
      {/* Navbar Placeholder / Back Button */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
            <button onClick={onBack} className="flex items-center text-gray-600 hover:text-primary font-bold transition-colors">
                <ArrowLeft className="w-5 h-5 mr-2" /> Back to Blog
            </button>
            <span className="font-serif font-bold text-xl text-primary">LuxeEstate Blog</span>
        </div>
      </div>

      {/* Hero Image */}
      <div className="w-full h-[400px] md:h-[500px] relative">
          <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-7xl mx-auto">
              <span className="bg-accent text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-4 inline-block">
                  {post.category}
              </span>
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight max-w-4xl">
                  {post.title}
              </h1>
              <div className="flex items-center text-white/80 space-x-6 text-sm">
                  <div className="flex items-center">
                      <User className="w-4 h-4 mr-2" />
                      {post.author}
                  </div>
                  <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      {post.date}
                  </div>
                  <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      5 min read
                  </div>
              </div>
          </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12">
        
        {/* Main Content */}
        <div className="w-full lg:w-2/3">
            <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
                <p className="text-xl font-medium text-gray-800 mb-8 leading-relaxed border-l-4 border-accent pl-4 italic">
                    {post.excerpt}
                </p>
                
                {/* Simulated Content Body */}
                <div className="prose prose-lg max-w-none text-gray-600">
                    <p className="mb-6">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                    <h2 className="text-2xl font-bold text-primary mb-4 mt-8">The Current Landscape</h2>
                    <p className="mb-6">
                        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                        Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                    <img 
                        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80" 
                        alt="Interior Detail" 
                        className="w-full h-80 object-cover rounded-xl my-8"
                    />
                    <h2 className="text-2xl font-bold text-primary mb-4 mt-8">Key Takeaways for 2025</h2>
                    <ul className="list-disc pl-6 mb-6 space-y-2">
                        <li>Interest rates are expected to stabilize.</li>
                        <li>Smart home technology will become a standard expectation.</li>
                        <li>Sustainable building materials will see a surge in demand.</li>
                    </ul>
                    <p>
                        Understanding these trends is crucial for anyone looking to enter the market in the coming year. 
                        Stay ahead of the curve by consulting with local experts.
                    </p>
                </div>

                {/* Share Section */}
                <div className="mt-12 pt-8 border-t border-gray-200 flex items-center justify-between">
                    <span className="font-bold text-gray-700 flex items-center">
                        <Share2 className="w-5 h-5 mr-2 text-accent" /> Share this article
                    </span>
                    <div className="flex space-x-4">
                        <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-colors">
                            <Facebook className="w-4 h-4" />
                        </button>
                        <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-400 hover:text-white transition-colors">
                            <Twitter className="w-4 h-4" />
                        </button>
                        <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-700 hover:text-white transition-colors">
                            <Linkedin className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-1/3 space-y-8">
            <div className="bg-primary text-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-serif font-bold mb-4">Subscribe to Insights</h3>
                <p className="text-gray-300 mb-6 text-sm">Get the latest market trends and design inspiration delivered to your inbox.</p>
                <div className="space-y-3">
                    <input type="email" placeholder="Your email address" className="w-full p-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-accent" />
                    <button className="w-full bg-accent hover:bg-accentHover text-white font-bold py-3 rounded-lg transition-colors">
                        Subscribe
                    </button>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-primary mb-6 border-b border-gray-100 pb-4">Related Posts</h3>
                <div className="space-y-6">
                    {relatedPosts.map(post => (
                        <div key={post.id} className="flex gap-4 group cursor-pointer" onClick={() => onReadRelated(post)}>
                            <div className="w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg">
                                <img src={post.imageUrl} alt="" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform" />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800 text-sm leading-tight mb-1 group-hover:text-accent transition-colors line-clamp-2">
                                    {post.title}
                                </h4>
                                <span className="text-xs text-gray-400">{post.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default BlogPostView;