import React, { useState } from 'react';
import { BlogPost } from '../types';
import { BookOpen, Calendar, User, ArrowRight, Filter } from 'lucide-react';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Real Estate Market Forecast 2025',
    excerpt: 'Interest rates are stabilizing, and inventory is slowly rising. Here is what experts predict for the housing market in the coming year.',
    content: '<p>The real estate landscape is shifting. After years of volatility, 2025 promises a return to normalcy...</p>',
    author: 'Sarah Jenkins',
    date: 'Oct 12, 2024',
    category: 'Market',
    imageUrl: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    title: '5 Staging Secrets to Sell Faster',
    excerpt: 'Maximize your home’s value with these simple, cost-effective staging tips that appeal to modern buyers.',
    content: '<p>First impressions are everything. Learn how to declutter, light, and style your home to trigger an emotional connection...</p>',
    author: 'Elena Rodriguez',
    date: 'Oct 08, 2024',
    category: 'Selling',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    title: 'The Rise of AI in Home Design',
    excerpt: 'How artificial intelligence is helping homeowners visualize renovations before lifting a hammer.',
    content: '<p>From virtual staging to architectural planning, AI tools like Gemini are revolutionizing how we interact with our living spaces...</p>',
    author: 'David Chen',
    date: 'Sep 28, 2024',
    category: 'Design',
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '4',
    title: 'First-Time Buyer Checklist',
    excerpt: 'Navigate your first home purchase with confidence using our comprehensive step-by-step guide.',
    content: '<p>Buying a home is the biggest financial decision of your life. Make sure you are prepared with credit checks, pre-approvals, and neighborhood research...</p>',
    author: 'Michael Ross',
    date: 'Sep 15, 2024',
    category: 'Buying',
    imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80'
  }
];

interface BlogListProps {
  onReadPost: (post: BlogPost) => void;
  onBack: () => void;
}

const BlogList: React.FC<BlogListProps> = ({ onReadPost, onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', 'Market', 'Selling', 'Buying', 'Design'];

  const filteredPosts = selectedCategory === 'All' 
    ? BLOG_POSTS 
    : BLOG_POSTS.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen bg-secondary animate-fade-in">
      {/* Header */}
      <div className="bg-primary text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
            <div className="flex items-center justify-center mb-4">
                <BookOpen className="text-accent w-10 h-10 mr-3" />
                <span className="text-accent font-bold tracking-widest uppercase">LuxeEstate Blog</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Real Estate Insights</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Expert analysis, design inspiration, and market trends to help you make smarter moves.
            </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        
        {/* Navigation & Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <button onClick={onBack} className="text-gray-600 hover:text-primary font-medium flex items-center">
                <ArrowRight className="w-4 h-4 mr-2 rotate-180" /> Back to Home
            </button>
            
            <div className="flex overflow-x-auto pb-2 md:pb-0 gap-2 w-full md:w-auto scrollbar-hide">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                            selectedCategory === cat 
                            ? 'bg-accent text-white shadow-lg' 
                            : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col h-full">
                    <div className="relative h-56 overflow-hidden">
                        <img 
                            src={post.imageUrl} 
                            alt={post.title} 
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                            {post.category}
                        </div>
                    </div>
                    
                    <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center text-xs text-gray-400 mb-3 space-x-4">
                            <div className="flex items-center">
                                <Calendar className="w-3 h-3 mr-1" />
                                {post.date}
                            </div>
                            <div className="flex items-center">
                                <User className="w-3 h-3 mr-1" />
                                {post.author}
                            </div>
                        </div>
                        
                        <h3 className="text-xl font-bold text-primary mb-3 leading-tight group-hover:text-accent transition-colors">
                            {post.title}
                        </h3>
                        
                        <p className="text-gray-600 text-sm mb-6 flex-1 line-clamp-3">
                            {post.excerpt}
                        </p>
                        
                        <button 
                            onClick={() => onReadPost(post)}
                            className="w-full py-3 rounded-lg border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all flex items-center justify-center group/btn"
                        >
                            Read Article <ArrowRight className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            ))}
        </div>

        {filteredPosts.length === 0 && (
            <div className="text-center py-20 text-gray-500">
                <Filter className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>No articles found in this category.</p>
            </div>
        )}

      </div>
    </div>
  );
};

export default BlogList;