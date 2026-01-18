import { EventDetails, Place, TransportOption } from './types';

export const WEDDING_DATE = "May 29, 2026";
export const COUPLE_NAME = "Jenis & Walsh";

// Direct WhatsApp link
export const WHATSAPP_LINK = "https://wa.me/919486570856";

export const EVENTS: EventDetails[] = [
  {
    id: 'engagement',
    title: 'The Engagement',
    date: 'Thursday, 28th May 2026',
    time: '11:00 AM',
    venue: 'Jay Mahal',
    location: 'Megnanapuram, Tuticorin, TN',
    description: 'Join us as we exchange rings and promises, marking the beginning of our journey together.',
    mapLink: 'https://maps.app.goo.gl/QNLUcMV7KPCRE3RW7',
    // Rings image
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80',
    icon: 'ring'
  },
  {
    id: 'wedding',
    title: 'Holy Matrimony',
    date: 'Friday, 29th May 2026',
    time: '09:00 AM',
    venue: 'St. Paul’s Church',
    location: 'Megnanapuram, Tuticorin, TN',
    description: 'We seek your prayers and blessings as we unite in holy matrimony in the presence of God.',
    mapLink: 'https://maps.app.goo.gl/Biv9rdqr5cshdc619',
    // Interior/Altar image
    image: 'https://images.unsplash.com/photo-1548625361-7887e14f9c57?auto=format&fit=crop&w=800&q=80',
    icon: 'church'
  },
  {
    id: 'reception',
    title: 'Wedding Reception',
    date: 'Friday, 29th May 2026',
    time: '06:00 PM onwards',
    venue: 'Pudukottai',
    location: 'Tuticorin, TN',
    description: 'Celebrate our union with an evening of joy, music, and a feast of love.',
    mapLink: 'https://maps.app.goo.gl/P2h1PyQuQ1veNUeZ7',
    // Celebration/Decor image
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80',
    icon: 'cheers'
  }
];

export const AIRPORTS: TransportOption[] = [
  { type: 'Flight', name: 'Tuticorin Airport', code: 'TCR', distance: '~25 km' },
  { type: 'Flight', name: 'Madurai Int. Airport', code: 'IXM', distance: '~150 km' },
  { type: 'Flight', name: 'Trivandrum Int. Airport', code: 'TRV', distance: '~200 km' },
];

export const RAILWAYS: TransportOption[] = [
  { type: 'Train', name: 'Tuticorin Railway Station', distance: 'In Town' },
  { type: 'Train', name: 'Tirunelveli Junction', distance: '~60 km' },
];

export const PLACES_TO_VISIT: Place[] = [
  {
    id: 'snows-basilica',
    name: 'Our Lady of Snows Basilica',
    category: 'Religious',
    distance: '10 km',
    duration: '1-2 hrs',
    description: 'A historic Portuguese-style basilica known for its grand festivals.',
    // White Church Facade
    image: 'https://images.unsplash.com/photo-1576487248871-36b9e1474163?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'thiruchendur',
    name: 'Thiruchendur Murugan Temple',
    category: 'Religious',
    distance: '40 km',
    duration: 'Half Day',
    description: 'An ancient shore temple with magnificent architecture and sea views.',
    // Indian Temple Architecture
    image: 'https://images.unsplash.com/photo-1621831535497-152e72758175?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'manapad',
    name: 'Manapad Beach',
    category: 'Nature',
    distance: '20 km',
    duration: '2-3 hrs',
    description: 'A coastal village with a beautiful church and surfing spots.',
    // Coastline/Beach
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'courtallam',
    name: 'Courtallam Falls',
    category: 'Nature',
    distance: '140 km',
    duration: '1 Day',
    description: 'Known as the "Spa of the South", famous for its medicinal waterfalls.',
    // Waterfall
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'munnar',
    name: 'Munnar (Kerala)',
    category: 'Getaway',
    distance: '260 km',
    duration: '3 Days',
    description: 'A hill station famous for rolling tea gardens and cool climate.',
    // Tea Gardens
    image: 'https://images.unsplash.com/photo-1597167640822-680c102a9002?auto=format&fit=crop&w=600&q=80'
  }
];

export const CONTACT_PHONE = "+919486570856";
export const CONTACT_DISPLAY = "+91 94865 70856";