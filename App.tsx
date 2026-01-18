import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Verse } from './components/Verse';
import { Events } from './components/Events';
import { Travel } from './components/Travel';
import { Accommodation } from './components/Accommodation';
import { Sightseeing } from './components/Sightseeing';
import { Welcome } from './components/Welcome';
import { Footer } from './components/Footer';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-ivory font-sans text-stone-600">
      <Navbar />
      
      <main>
        <div id="home">
          <Hero />
        </div>
        
        <Verse />
        
        <div id="welcome" className="scroll-mt-20">
          <Welcome />
        </div>

        <div id="events" className="scroll-mt-20">
          <Events />
        </div>
        
        <div id="travel" className="scroll-mt-20">
          <Travel />
        </div>
        
        <div id="accommodation" className="scroll-mt-20">
          <Accommodation />
        </div>
        
        <div id="sightseeing" className="scroll-mt-20">
          <Sightseeing />
        </div>
      </main>

      <div id="contact">
        <Footer />
      </div>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-24 right-6 z-50 p-3 bg-gold-DEFAULT text-white rounded-full shadow-lg hover:bg-gold-dark transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;