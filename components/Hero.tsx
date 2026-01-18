import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1437603568260-1950d3ca6eab?q=80&w=1920&auto=format&fit=crop" 
          alt="Church Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/40 backdrop-brightness-90"></div>
        {/* Soft Gold Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-stone-900/30"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <p className="font-sans text-sm md:text-base tracking-[0.2em] uppercase mb-4 text-gold-light opacity-90">
            We are getting married
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="font-script text-6xl md:text-8xl lg:text-9xl mb-4 text-ivory drop-shadow-md"
        >
          Jenis <span className="text-gold-light">&</span> Walsh
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <p className="font-serif italic text-xl md:text-2xl lg:text-3xl text-stone-100 font-light mb-8">
            "With God’s grace and our families’ blessings"
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
            <a
              href="#events"
              className="px-8 py-3 bg-gold-DEFAULT text-white hover:bg-gold-dark transition-all rounded-sm uppercase tracking-widest text-xs md:text-sm font-semibold shadow-lg ring-1 ring-white/20"
            >
              View Events
            </a>
            <a
              href="#travel"
              className="px-8 py-3 bg-transparent border border-white text-white hover:bg-white hover:text-stone-900 transition-all rounded-sm uppercase tracking-widest text-xs md:text-sm font-semibold"
            >
              Travel & Stay
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70"
      >
        <a href="#welcome" aria-label="Scroll down">
            <ArrowDown className="w-8 h-8" />
        </a>
      </motion.div>
    </section>
  );
};