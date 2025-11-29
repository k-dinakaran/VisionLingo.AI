import React, { useState } from 'react';
import { ImageUploader } from './ImageUploader';
import { ResultDisplay } from './ResultDisplay';
import { LanguageSelector } from './LanguageSelector';
import { ImageState, AnalysisState, LanguageCode } from '../types';
import { analyzeImageWithGemini } from '../services/geminiService';
import { ArrowRight, Sparkles, AlertCircle, Trash2 } from 'lucide-react';

export const MainApp: React.FC = () => {
  const [imageState, setImageState] = useState<ImageState>({
    file: null,
    previewUrl: null,
    base64: null,
  });

  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>(LanguageCode.Spanish);
  
  const [analysis, setAnalysis] = useState<AnalysisState>({
    isLoading: false,
    error: null,
    result: null,
  });

  const handleAnalysis = async () => {
    if (!imageState.base64) return;

    setAnalysis({ isLoading: true, error: null, result: null });

    try {
      const result = await analyzeImageWithGemini(imageState.base64, selectedLanguage);
      setAnalysis({ isLoading: false, error: null, result });
    } catch (err: any) {
      setAnalysis({
        isLoading: false,
        error: err.message || "An unexpected error occurred.",
        result: null,
      });
    }
  };

  const handleReset = () => {
      setImageState({ file: null, previewUrl: null, base64: null });
      setAnalysis({ isLoading: false, error: null, result: null });
  };

  const isBtnDisabled = !imageState.file || analysis.isLoading;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans animate-in fade-in duration-500">
      
      <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* App-specific Header Section */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-gradient-gold">
              Workspace
            </h2>
            <p className="text-muted-foreground">
              Upload, Analyze, Translate.
            </p>
          </div>
          
          {imageState.file && (
             <button 
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 text-sm text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                disabled={analysis.isLoading}
             >
                <Trash2 size={16} />
                <span>Clear Workspace</span>
             </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Input */}
          <div className="space-y-6">
            <div className="bg-card border-2 border-secondary/30 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden group">
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-2 text-secondary font-medium uppercase tracking-wider text-xs">
                        <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_rgba(255,215,0,0.5)]"></div>
                        <span>Input Source</span>
                    </div>
                </div>
                
                <ImageUploader 
                    imageState={imageState} 
                    onImageChange={(newState) => {
                    setImageState(newState);
                    setAnalysis({ isLoading: false, error: null, result: null });
                    }}
                    disabled={analysis.isLoading}
                />

                <div className="mt-8 space-y-4">
                    <div className="flex items-center space-x-2 mb-2 text-secondary font-medium uppercase tracking-wider text-xs">
                        <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_rgba(255,215,0,0.5)]"></div>
                        <span>Target Language</span>
                    </div>
                    
                    <LanguageSelector 
                        selectedLanguage={selectedLanguage}
                        onSelectLanguage={setSelectedLanguage}
                        disabled={analysis.isLoading}
                    />
                </div>

                <div className="mt-8">
                    <button
                    onClick={handleAnalysis}
                    disabled={isBtnDisabled}
                    className={`
                        w-full py-4 px-6 rounded-xl font-bold text-lg flex items-center justify-center space-x-2 shadow-lg transition-all duration-300 relative overflow-hidden text-white
                        ${isBtnDisabled 
                        ? 'bg-muted text-muted-foreground cursor-not-allowed' 
                        : 'bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_20px_rgba(255,215,0,0.4)]'
                        }
                    `}
                    >
                    {analysis.isLoading && (
                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    )}
                    <Sparkles size={20} className={`relative z-10 ${analysis.isLoading ? 'animate-spin' : ''}`} />
                    <span className="relative z-10">{analysis.isLoading ? 'Processing Scene...' : 'Analyze & Translate'}</span>
                    {!analysis.isLoading && <ArrowRight size={20} className="relative z-10" />}
                    </button>
                </div>

                {analysis.error && (
                    <div className="mt-6 p-4 bg-destructive/10 border border-destructive/20 rounded-xl flex items-start space-x-3 animate-in slide-in-from-top-2">
                    <AlertCircle className="text-destructive shrink-0 mt-0.5" size={18} />
                    <p className="text-sm text-destructive-foreground">{analysis.error}</p>
                    </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Output */}
          <div className="h-full">
            <div className="bg-card border-2 border-secondary/30 rounded-3xl p-6 sm:p-8 h-full min-h-[500px] shadow-xl relative overflow-hidden">
               <div className="flex items-center space-x-2 mb-6 text-secondary font-medium uppercase tracking-wider text-xs relative z-10">
                  <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_rgba(255,215,0,0.5)]"></div>
                  <span>Intelligence Output</span>
               </div>
               
               <ResultDisplay 
                 result={analysis.result} 
                 targetLanguage={selectedLanguage} 
                 isLoading={analysis.isLoading} 
               />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};