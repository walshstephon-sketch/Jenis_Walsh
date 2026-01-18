import React from 'react';
import { motion } from 'framer-motion';
import { EVENTS } from '../constants';
import { MapPin, Calendar, Clock, Heart, Music, Bell } from 'lucide-react';

const getIcon = (type: string) => {
  switch (type) {
    case 'ring': return <Heart className="w-6 h-6 text-white" />;
    case 'church': return <Bell className="w-6 h-6 text-white" />;
    case 'cheers': return <Music className="w-6 h-6 text-white" />;
    default: return <Calendar className="w-6 h-6 text-white" />;
  }
};

export const Events: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-stone-50" id="events-section">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-cinzel text-4xl md:text-5xl text-stone-900 mb-4">Celebration Events</h2>
          <p className="text-stone-600 font-serif italic">We would be honored by your presence</p>
          <div className="w-24 h-1 bg-gold-DEFAULT mx-auto mt-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {EVENTS.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden group hover:shadow-2xl transition-shadow border border-stone-100"
            >
              {/* Image Header */}
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-stone-900/30 group-hover:bg-stone-900/20 transition-colors z-10"></div>
                <img 
                  src={event.image} 
                  alt={event.title}
                  loading="lazy"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-[-20px] left-8 z-20">
                  <div className="w-12 h-12 rounded-full bg-gold-DEFAULT flex items-center justify-center shadow-lg border-4 border-white">
                    {getIcon(event.icon)}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="pt-10 px-6 pb-8">
                <h3 className="font-serif text-2xl font-bold text-stone-800 mb-2">{event.title}</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3 text-stone-600">
                    <Calendar className="w-5 h-5 text-gold-dark mt-0.5 shrink-0" />
                    <span className="font-medium">{event.date}</span>
                  </div>
                  <div className="flex items-start gap-3 text-stone-600">
                    <Clock className="w-5 h-5 text-gold-dark mt-0.5 shrink-0" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-start gap-3 text-stone-600">
                    <MapPin className="w-5 h-5 text-gold-dark mt-0.5 shrink-0" />
                    <div>
                        <span className="block font-semibold">{event.venue}</span>
                        <span className="text-sm text-stone-500">{event.location}</span>
                    </div>
                  </div>
                </div>

                <p className="text-stone-500 text-sm italic mb-6 leading-relaxed border-l-2 border-gold-light pl-4">
                  {event.description}
                </p>

                <a 
                  href={event.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 text-center bg-stone-100 hover:bg-gold-DEFAULT hover:text-white text-stone-700 font-bold uppercase tracking-wider text-xs rounded transition-colors duration-300"
                >
                  View on Map
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};