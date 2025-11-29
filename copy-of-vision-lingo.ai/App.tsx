import React, { useState } from 'react';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { MainApp } from './components/MainApp';

type ViewState = 'landing' | 'app';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');

  // If we are on landing page, we hide the persistent header because landing has its own
  const isLanding = view === 'landing';

  return (
    <div className="min-h-screen">
      {!isLanding && (
        <Header 
            onLogoClick={() => setView('landing')} 
            showNav={true}
        />
      )}
      
      {isLanding ? (
        <LandingPage onStart={() => setView('app')} />
      ) : (
        <MainApp />
      )}
      
      {!isLanding && (
          <footer className="relative bg-gradient-to-b from-[hsl(0,0%,17%)] to-[hsl(0,100%,15%)] border-t-4 border-secondary py-8 text-white">
            <div className="max-w-7xl mx-auto px-4 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} VisionLingo.AI. All rights reserved.</p>
            </div>
        </footer>
      )}
    </div>
  );
};

export default App;