
import React from 'react';
import { Button } from "./ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { IMAGES } from "../src/constants/images";

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-16 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-b from-primary/5 to-transparent blur-3xl -z-10"></div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-slide-up relative z-10">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-secondary/20 to-primary/20 border border-secondary rounded-full animate-float">
              <Sparkles className="w-4 h-4 text-secondary animate-glow" />
              <span className="text-sm font-medium text-gradient-gold">Powered by Advanced AI</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight pb-2">
              <span className="text-shimmer-wave">
                AI-Powered Image Caption Generator
              </span>{" "}
              <span className="text-shimmer-wave">
                with Multi-Language Support
              </span>
            </h1>
            
            <p className="text-xl text-foreground/80 max-w-xl">
              Transform your images into meaningful captions with multi-language translation. 
              Experience the future of image understanding with VisionLingo AI.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="group relative overflow-hidden bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_40px_rgba(255,215,0,0.5)] transition-all duration-300 border-2 border-transparent hover:border-secondary text-white"
                onClick={onStart}
              >
                <span className="relative z-10 font-bold">Get Started</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-secondary text-foreground hover:bg-secondary/10 hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] transition-all"
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
              >
                Learn More
              </Button>
            </div>
          </div>

          <div className="relative animate-fade-in flex justify-center md:justify-end">
            {/* Rotating Glow Ring */}
            <div className="absolute inset-0 bg-gradient-to-r from-secondary/30 to-primary/30 blur-3xl rounded-full animate-pulse"></div>
            
            <div className="relative rounded-2xl overflow-hidden border-4 border-secondary shadow-[0_0_60px_rgba(255,215,0,0.4)] aspect-square md:aspect-[4/3] w-full max-w-lg bg-dark-900 group">
              
              {/* Image */}
              <img 
                src={IMAGES.HERO_ROBOT}
                alt="AI Robot Interface" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 block"
                onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null; 
                    target.src = "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop"; 
                }}
              />

              {/* Red/Gold Overlay to match theme perfectly */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-secondary/10 mix-blend-overlay pointer-events-none"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
              
              {/* Holographic UI Elements simulation */}
              <div className="absolute top-4 right-4 w-20 h-20 border-t-2 border-r-2 border-secondary/50 rounded-tr-xl opacity-50"></div>
              <div className="absolute bottom-4 left-4 w-20 h-20 border-b-2 border-l-2 border-secondary/50 rounded-bl-xl opacity-50"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
