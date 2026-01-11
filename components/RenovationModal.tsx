import React, { useState, useRef } from 'react';
import { editRoomImage } from '../services/geminiService';

interface RenovationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultImage: string;
}

const RenovationModal: React.FC<RenovationModalProps> = ({ isOpen, onClose, defaultImage }) => {
  const [prompt, setPrompt] = useState('');
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setResultImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRenovate = async () => {
    if (!prompt) return;
    
    // Optimistically check for key presence if possible
    if (window.aistudio) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (!hasKey) {
            await window.aistudio.openSelectKey();
        }
    }

    setLoading(true);
    try {
      const sourceImage = uploadedImage || defaultImage;
      // Strip base64 header
      const base64Data = sourceImage.split(',')[1];
      const result = await editRoomImage(base64Data, prompt);
      if (result) {
        setResultImage(result);
      }
    } catch (error: any) {
      console.error(error);
      
      // Robustly check for permission/403 errors
      const isPermissionError = 
        error.message?.includes("permission denied") || 
        error.message?.includes("403") ||
        error.status === 403 ||
        error.error?.code === 403 ||
        error.error?.status === "PERMISSION_DENIED";

      if (isPermissionError) {
          if (window.aistudio) {
              alert("Permission denied. Please select a valid API key with billing enabled.");
              await window.aistudio.openSelectKey();
          } else {
              alert("Permission denied. Please check your API key.");
          }
      } else {
          alert("Failed to generate renovation. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const activeImage = resultImage || uploadedImage || defaultImage;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h3 className="text-xl font-bold text-gray-800"><i className="fas fa-magic text-accent mr-2"></i>AI Renovation Studio</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <i className="fas fa-times fa-lg"></i>
          </button>
        </div>
        
        <div className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden border-2 border-dashed border-gray-300 relative group">
                <img src={activeImage} alt="Room" className="w-full h-full object-cover" />
                {!uploadedImage && !resultImage && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => fileInputRef.current?.click()} className="bg-white text-gray-800 px-4 py-2 rounded shadow">
                            Upload Your Photo
                        </button>
                    </div>
                )}
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={handleFileUpload}
              />
              <div className="flex justify-between text-sm text-gray-500">
                <span>Original</span>
                <span>Ai Generated</span>
              </div>
            </div>

            <div className="space-y-4 flex flex-col justify-center">
              <h4 className="font-semibold text-gray-700">Visualize Changes</h4>
              <p className="text-sm text-gray-600">Tell our AI designer how you want to change this room. E.g., "Add modern mid-century furniture", "Change walls to sage green", "Add a vintage rug".</p>
              
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your renovation..."
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none h-32 resize-none"
              />
              
              <button
                onClick={handleRenovate}
                disabled={loading || !prompt}
                className={`w-full py-3 rounded-lg font-bold text-white transition-all ${
                  loading || !prompt ? 'bg-gray-400 cursor-not-allowed' : 'bg-accent hover:bg-accentHover shadow-lg'
                }`}
              >
                {loading ? (
                  <span><i className="fas fa-spinner fa-spin mr-2"></i> Designing...</span>
                ) : (
                  <span><i className="fas fa-paint-roller mr-2"></i> Renovate Room</span>
                )}
              </button>
              
              {resultImage && (
                <button 
                  onClick={() => setResultImage(null)}
                  className="w-full py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
                >
                  Reset to Original
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RenovationModal;