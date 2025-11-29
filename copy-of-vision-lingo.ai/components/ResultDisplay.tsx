import React from 'react';
import { AnalysisResult } from '../types';
import { Copy, Check, Globe, MessageSquare, ImageIcon } from 'lucide-react';

interface ResultDisplayProps {
  result: AnalysisResult | null;
  targetLanguage: string;
  isLoading: boolean;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, targetLanguage, isLoading }) => {
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  if (isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center min-h-[300px] space-y-6">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-secondary/30 border-t-secondary rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-secondary rounded-full blur-lg opacity-50 animate-pulse"></div>
          </div>
        </div>
        <div className="text-center space-y-2">
          <p className="text-lg font-medium text-gradient-gold animate-pulse">Analyzing Scene...</p>
          <p className="text-sm text-muted-foreground">Generating caption and translating to {targetLanguage}</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="h-full flex flex-col items-center justify-center min-h-[300px] text-muted-foreground space-y-4 border-2 border-dashed border-secondary/20 rounded-3xl bg-secondary/5">
        <div className="p-4 rounded-full bg-card shadow-sm">
          <ImageIcon size={32} className="opacity-50 text-secondary" />
        </div>
        <p>Upload an image to see the magic happen</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Success Message */}
      <div className="text-center animate-slide-up">
         <p className="text-lg font-medium text-gradient-gold flex items-center justify-center gap-2">
           <Check size={20} className="text-secondary" />
           <span className="shimmer">Caption Generated Successfully!</span>
         </p>
      </div>

      {/* English Caption Card */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-2xl opacity-10 group-hover:opacity-20 blur transition duration-500"></div>
        <div className="relative bg-card border border-secondary/20 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2 text-primary">
              <MessageSquare size={18} />
              <span className="text-sm font-semibold uppercase tracking-wider">English Caption</span>
            </div>
            <button
              onClick={() => copyToClipboard(result.englishCaption, 'english')}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              {copiedKey === 'english' ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
            </button>
          </div>
          <p className="text-foreground/80 leading-relaxed text-lg">
            {result.englishCaption}
          </p>
        </div>
      </div>

      {/* Translated Caption Card */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-secondary to-primary rounded-2xl opacity-10 group-hover:opacity-20 blur transition duration-500"></div>
        <div className="relative bg-card border border-secondary/20 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2 text-secondary">
              <Globe size={18} />
              <span className="text-sm font-semibold uppercase tracking-wider">{targetLanguage} Translation</span>
            </div>
            <button
              onClick={() => copyToClipboard(result.translatedCaption, 'translated')}
              className="text-muted-foreground hover:text-secondary transition-colors"
            >
              {copiedKey === 'translated' ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
            </button>
          </div>
          <p className="text-foreground/80 leading-relaxed text-lg font-medium">
            {result.translatedCaption}
          </p>
        </div>
      </div>
    </div>
  );
};