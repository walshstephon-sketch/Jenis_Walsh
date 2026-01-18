import React, { useState, useEffect } from 'react';
import { Menu, X, HeartHandshake } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { COUPLE_NAME } from '../constants';

const LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Events', href: '#events' },
  { name: 'Travel', href: '#travel' },
  { name: 'Stay', href: '#accommodation' },
  { name: 'Explore', href: '#sightseeing' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 shadow-md backdrop-blur-sm py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Name */}
          <a href="#home" className="flex items-center gap-2 group">
            <HeartHandshake className={`w-6 h-6 ${scrolled ? 'text-gold-DEFAULT' : 'text-gold-light'} transition-colors`} />
            <span className={`font-cinzel font-bold text-lg md:text-xl ${scrolled ? 'text-stone-800' : 'text-white'}`}>
              {COUPLE_NAME}
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold tracking-wide uppercase transition-colors hover:text-gold-DEFAULT ${
                  scrolled ? 'text-stone-600' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gold-DEFAULT hover:text-gold-dark transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className={`w-6 h-6 ${!scrolled && !isOpen ? 'text-white' : 'text-stone-800'}`} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-stone-100 shadow-lg overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-stone-700 font-serif text-lg py-2 border-b border-stone-100 last:border-0 hover:text-gold-DEFAULT text-center"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};