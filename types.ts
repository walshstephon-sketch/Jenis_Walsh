export interface EventDetails {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  description: string;
  mapLink: string;
  image: string;
  icon: 'ring' | 'church' | 'cheers';
}

export interface Place {
  id: string;
  name: string;
  category: 'Religious' | 'Nature' | 'Getaway';
  distance: string;
  duration: string;
  description: string;
  image: string;
}

export interface TransportOption {
  type: 'Flight' | 'Train';
  name: string;
  distance: string;
  code?: string;
}