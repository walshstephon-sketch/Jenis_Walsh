import React from 'react';
import { motion } from 'framer-motion';

export const Verse: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-ivory bg-hero-pattern relative border-b border-stone-200">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative p-8 md:p-12 border border-gold-DEFAULT/30 rounded-t-[100px] rounded-b-[100px] bg-white shadow-xl"
        >
          {/* Decorative Elements */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-16 h-1 bg-gold-DEFAULT/20 rounded-full"></div>
          
          <p className="font-serif text-2xl md:text-3xl lg:text-4xl text-stone-800 leading-relaxed italic mb-6">
            "And over all these virtues put on love, which binds them all together in perfect unity."
          </p>
          <div className="flex items-center justify-center gap-4">
             <span className="h-[1px] w-12 bg-gold-DEFAULT"></span>
             <p className="font-sans font-bold text-gold-dark uppercase tracking-widest text-sm">
                Colossians 3:14
             </p>
             <span className="h-[1px] w-12 bg-gold-DEFAULT"></span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};