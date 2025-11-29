import { Github, Twitter, Linkedin, Heart, Eye } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-b from-[hsl(0,0%,17%)] to-[hsl(0,100%,15%)] border-t-4 border-secondary py-12 mt-12">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-secondary to-transparent opacity-50 shimmer"></div>
      
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Eye className="w-8 h-8 text-secondary" />
              <span className="text-xl font-bold text-gradient-gold text-white">VisionLingo.AI</span>
            </div>
            <p className="text-gray-300">
              Transforming images into multilingual captions with the power of AI
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-secondary">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-gray-300 hover:text-secondary transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-gray-300 hover:text-secondary transition-colors"
                >
                  Features
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-gray-300 hover:text-secondary transition-colors"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-gray-300 hover:text-secondary transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-secondary">Connect</h3>
            <div className="flex space-x-4">
              <a 
                href="https://github.com/k-dinakaran" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-br from-secondary/20 to-primary/20 border-2 border-secondary/50 rounded-lg flex items-center justify-center hover:border-secondary hover:shadow-[0_0_20px_rgba(255,215,0,0.4)] transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 text-secondary" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-gradient-to-br from-secondary/20 to-primary/20 border-2 border-secondary/50 rounded-lg flex items-center justify-center hover:border-secondary hover:shadow-[0_0_20px_rgba(255,215,0,0.4)] transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-secondary" />
              </a>
              <a 
                href="https://www.linkedin.com/in/dinakaran-k-a9b432263/" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-br from-secondary/20 to-primary/20 border-2 border-secondary/50 rounded-lg flex items-center justify-center hover:border-secondary hover:shadow-[0_0_20px_rgba(255,215,0,0.4)] transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-secondary" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-secondary/30 text-center">
          <p className="text-gray-400 text-sm mt-2">
            &copy; {new Date().getFullYear()} VisionLingo.AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;