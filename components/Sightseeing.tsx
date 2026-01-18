import React from 'react';
import { PLACES_TO_VISIT } from '../constants';
import { MapPin, Clock } from 'lucide-react';

export const Sightseeing: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-cinzel text-3xl md:text-4xl text-stone-900 mb-4">Explore the South</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            While you are here, take some time to explore the spiritual heritage and natural beauty of Tuticorin and nearby Kerala.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PLACES_TO_VISIT.map((place) => (
                <div key={place.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
                    <div className="h-48 overflow-hidden relative">
                         <img 
                           src={place.image} 
                           alt={place.name} 
                           loading="lazy"
                           className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
                         />
                         <span className="absolute top-4 right-4 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full text-stone-800 uppercase tracking-wide">
                            {place.category}
                         </span>
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                        <h3 className="font-serif text-xl font-bold text-stone-800 mb-2">{place.name}</h3>
                        
                        <div className="flex gap-4 text-xs text-stone-500 mb-4">
                            <div className="flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-gold-DEFAULT" />
                                {place.distance}
                            </div>
                            <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-gold-DEFAULT" />
                                {place.duration}
                            </div>
                        </div>

                        <p className="text-stone-600 text-sm mb-4 flex-grow">
                            {place.description}
                        </p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};