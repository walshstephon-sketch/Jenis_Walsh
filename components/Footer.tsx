import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTACT_DISPLAY, WHATSAPP_LINK } from '../constants';

export const Footer: React.FC = () => {
  return (
    <>
      <footer className="bg-stone-900 text-stone-400 py-12 pb-32 md:pb-12 text-center">
        <div className="container mx-auto px-4">
            <h2 className="font-cinzel text-2xl text-white mb-6">Jenis & Walsh</h2>
            <p className="text-sm mb-8">Thank you for being part of our beginning.</p>
            <div className="text-xs uppercase tracking-widest opacity-50">
                © 2026 Wedding Celebration Website
            </div>
        </div>
      </footer>

      {/* Fixed Mobile/Desktop Contact Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-40 px-4 py-4 md:py-3">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="text-center md:text-left">
                <p className="text-xs text-stone-500 uppercase font-bold tracking-wider">Need Assistance?</p>
                <p className="text-xs text-stone-400">Transport, Stay & Location Queries</p>
            </div>
            
            <a 
                href={WHATSAPP_LINK}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-2.5 rounded-full transition-colors shadow-sm w-full md:w-auto justify-center"
            >
                <MessageCircle className="w-5 h-5" />
                <span className="font-bold">WhatsApp: {CONTACT_DISPLAY}</span>
            </a>
        </div>
      </div>
    </>
  );
};