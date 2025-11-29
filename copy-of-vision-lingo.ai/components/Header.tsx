import React from 'react';
import { Eye, Sparkles } from 'lucide-react';

interface HeaderProps {
  onLogoClick?: () => void;
  showNav?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onLogoClick, showNav = true }) => {
  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div 
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={onLogoClick}
        >
          <Eye className="w-8 h-8 text-secondary" />
          <h1 className="text-xl font-bold tracking-tight text-gradient-gold">
            VisionLingo.AI
          </h1>
        </div>
        
        {showNav && (
            <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-xs text-foreground/70 font-medium">
                <Sparkles size={12} className="text-secondary" />
                <span>Gemini 2.5 Flash</span>
                </div>
            </div>
        )}
      </div>
    </header>
  );
};