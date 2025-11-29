import React, { useState, useRef, useEffect } from 'react';
import { Check, ChevronDown, Search, Languages } from 'lucide-react';
import { LanguageCode } from '../types';

interface LanguageSelectorProps {
  selectedLanguage: LanguageCode;
  onSelectLanguage: (lang: LanguageCode) => void;
  disabled?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  selectedLanguage,
  onSelectLanguage,
  disabled
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const languages = Object.values(LanguageCode);
  
  const filteredLanguages = languages.filter(lang => 
    lang.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Focus search input when opened
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`
          w-full pl-10 pr-4 py-4 bg-card border border-input rounded-xl text-left 
          text-foreground flex items-center justify-between transition-all duration-200 outline-none
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-muted/20 cursor-pointer'}
          ${isOpen ? 'ring-2 ring-secondary border-transparent' : 'focus:ring-2 focus:ring-secondary/50'}
        `}
      >
        <span className="truncate">Translate to {selectedLanguage}</span>
        <ChevronDown size={20} className={`text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Absolute Icon (Left) */}
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Languages className="h-5 w-5 text-muted-foreground" />
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-card border border-input rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-100">
          
          {/* Search Input */}
          <div className="p-2 border-b border-input bg-muted/20">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search language..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-background border border-input rounded-lg text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-secondary transition-all"
              />
            </div>
          </div>

          {/* List */}
          <div className="max-h-60 overflow-y-auto scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent">
            {filteredLanguages.length === 0 ? (
               <div className="px-4 py-8 text-sm text-muted-foreground text-center flex flex-col items-center">
                  <Search size={24} className="mb-2 opacity-20" />
                  No languages found
               </div>
            ) : (
                filteredLanguages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      onSelectLanguage(lang);
                      setIsOpen(false);
                      setSearchQuery("");
                    }}
                    className={`
                      w-full px-4 py-3 text-left text-sm flex items-center justify-between transition-colors
                      ${selectedLanguage === lang ? 'bg-secondary/10 text-secondary font-medium' : 'text-foreground/80 hover:bg-muted/50 hover:text-foreground'}
                    `}
                  >
                    <span>{lang}</span>
                    {selectedLanguage === lang && <Check size={16} className="text-secondary" />}
                  </button>
                ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};