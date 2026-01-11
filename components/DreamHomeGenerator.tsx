import React, { useState } from 'react';
import { generateDreamHome } from '../services/geminiService';
import { ImageSize } from '../types';

const DreamHomeGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<ImageSize>(ImageSize.Size1K);
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) return;

    // Check if user needs to select an API key for the Pro model
    if (window.aistudio) {
      try {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (!hasKey) {
           await window.aistudio.openSelectKey();
        }
      } catch (e) {
        console.error("API Key check failed", e);
      }
    }

    setLoading(true);
    try {
      const result = await generateDreamHome(prompt, size);
      setImage(result);
    } catch (e: any) {
      console.error("Generation failed", e);
      
      // Robustly check for permission/403 errors in various formats
      const isPermissionError = 
        e.message?.includes("permission denied") || 
        e.message?.includes("403") ||
        e.status === 403 ||
        e.error?.code === 403 ||
        e.error?.status === "PERMISSION_DENIED";

      if (isPermissionError) {
         if (window.aistudio) {
             alert("Access denied. Please select a paid API key to use the Dream Home Generator.");
             await window.aistudio.openSelectKey();
         } else {
             alert("Permission denied. Please check your API key settings.");
         }
      } else {
         alert("Generation failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-primary text-white py-16 rounded-3xl mx-4 my-16 overflow-hidden relative">
      <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-accent opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-blue-500 opacity-10 rounded-full blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2 space-y-6">
            <div className="inline-block bg-white/10 px-4 py-1 rounded-full text-sm backdrop-blur-sm border border-white/10">
              <i className="fas fa-sparkles text-accent mr-2"></i>
              Powered by Gemini 3 Pro
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight">
              Can't Find It? <span className="text-accent">Create It.</span>
            </h2>
            <p className="text-gray-300">
              Describe your dream home and let our advanced AI visualize it for you in high definition. 
              Perfect for inspiration or planning your custom build.
            </p>
            
            <div className="space-y-4 bg-white/5 p-6 rounded-xl border border-white/10">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="A modern glass house on a cliff overlooking the ocean at sunset..."
                className="w-full bg-transparent border-b border-gray-600 text-white placeholder-gray-500 p-2 focus:border-accent outline-none transition-colors h-24 resize-none"
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-400">Quality:</span>
                  <select 
                    value={size} 
                    onChange={(e) => setSize(e.target.value as ImageSize)}
                    className="bg-primary border border-gray-600 rounded px-2 py-1 text-sm focus:border-accent outline-none"
                  >
                    <option value={ImageSize.Size1K}>1K</option>
                    <option value={ImageSize.Size2K}>2K (Pro)</option>
                    <option value={ImageSize.Size4K}>4K (Ultra)</option>
                  </select>
                </div>
                <button
                  onClick={handleGenerate}
                  disabled={loading || !prompt}
                  className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                    loading ? 'bg-gray-600 cursor-wait' : 'bg-accent hover:bg-accentHover text-white'
                  }`}
                >
                  {loading ? 'Generating...' : 'Visualize'}
                </button>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="aspect-video bg-black/30 rounded-xl overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center">
              {image ? (
                <img src={image} alt="Generated Dream Home" className="w-full h-full object-cover animate-fade-in" />
              ) : (
                <div className="text-center text-gray-500 p-8">
                  {loading ? (
                    <div className="space-y-4">
                      <i className="fas fa-circle-notch fa-spin fa-3x text-accent"></i>
                      <p>Dreaming up your home...</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <i className="fas fa-image fa-3x opacity-50"></i>
                      <p>Your visualization will appear here</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DreamHomeGenerator;