import React from 'react';
import { Home, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

export const Accommodation: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-stone-900 text-white relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-DEFAULT rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-900 rounded-full blur-[120px] opacity-20"></div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <div className="inline-block p-3 bg-white/10 rounded-full mb-6">
            <Home className="w-8 h-8 text-gold-light" />
        </div>
        <h2 className="font-cinzel text-3xl md:text-4xl text-white mb-6">Guest Accommodation</h2>
        <div className="h-[1px] w-20 bg-gold-DEFAULT mx-auto mb-8"></div>
        
        <p className="font-serif text-lg md:text-xl text-stone-300 leading-relaxed mb-8">
          We are delighted to host you. Comfortable accommodation has been arranged for all guests for the entire duration of the wedding events.
        </p>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-xl max-w-2xl mx-auto mb-8">
            <p className="text-stone-300 mb-4">
                Separate arrangements have been made for families and guests at nearby hotels and guest houses to ensure your comfort and privacy.
            </p>
            <p className="text-gold-light text-sm italic">
                Please contact our assistance team for room allocation details upon arrival.
            </p>
        </div>

        <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-emerald-700 text-white rounded-full hover:bg-emerald-600 transition-all font-semibold shadow-lg hover:shadow-emerald-900/50"
        >
            <MessageCircle className="w-5 h-5" />
            Contact for Accommodation
        </a>
      </div>
    </section>
  );
};