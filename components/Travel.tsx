import React from 'react';
import { Plane, Train, Info, MessageCircle } from 'lucide-react';
import { AIRPORTS, RAILWAYS, WHATSAPP_LINK } from '../constants';

export const Travel: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-cinzel text-3xl md:text-4xl text-stone-800 mb-4">Travel & Transportation</h2>
          <p className="text-stone-500">How to reach us</p>
        </div>

        {/* Highlight Note */}
        <div className="bg-amber-50 border-l-4 border-gold-DEFAULT p-6 mb-12 rounded-r-lg shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="flex gap-4">
                <Info className="w-8 h-8 text-gold-dark shrink-0" />
                <div>
                    <h4 className="font-bold text-amber-900 mb-1">Complimentary Transportation</h4>
                    <p className="text-amber-800 text-sm md:text-base leading-relaxed">
                        We have arranged transportation to and from airports, railway stations, the church, engagement venue, and reception venue for all our guests.
                    </p>
                </div>
            </div>
            <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 flex items-center gap-2 px-5 py-2 bg-emerald-700 text-white rounded-full hover:bg-emerald-800 transition-colors text-sm font-semibold shadow-sm w-full md:w-auto justify-center"
            >
                <MessageCircle className="w-4 h-4" />
                Contact for Transport
            </a>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
            {/* Airports */}
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-stone-100 rounded-full">
                        <Plane className="w-6 h-6 text-stone-700" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-stone-800">Nearest Airports</h3>
                </div>
                <div className="space-y-4">
                    {AIRPORTS.map((airport, idx) => (
                        <div key={idx} className="flex justify-between items-center p-4 border border-stone-100 rounded-lg hover:border-gold-light transition-colors">
                            <div>
                                <p className="font-semibold text-stone-800">{airport.name}</p>
                                <p className="text-xs text-stone-500 font-mono mt-1">{airport.code}</p>
                            </div>
                            <span className="text-sm font-bold text-gold-dark bg-amber-50 px-3 py-1 rounded-full">{airport.distance}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Railways */}
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-stone-100 rounded-full">
                        <Train className="w-6 h-6 text-stone-700" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-stone-800">Nearest Railways</h3>
                </div>
                <div className="space-y-4">
                    {RAILWAYS.map((station, idx) => (
                        <div key={idx} className="flex justify-between items-center p-4 border border-stone-100 rounded-lg hover:border-gold-light transition-colors">
                             <p className="font-semibold text-stone-800">{station.name}</p>
                             <span className="text-sm font-bold text-gold-dark bg-amber-50 px-3 py-1 rounded-full">{station.distance}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};