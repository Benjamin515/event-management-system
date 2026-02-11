export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  county: string;
  category: string;
  imageUrl: string;
  price: number;
  currency: string;
  capacity: number;
  attendees: number;
  organizer: string;
  organizerAvatar: string;
  trending: boolean;
  latitude: number;
  longitude: number;
  tags: string[];
}

export interface Review {
  id: string;
  eventId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface RSVP {
  id: string;
  eventId: string;
  userName: string;
  userEmail: string;
  ticketType: string;
  quantity: number;
  totalAmount: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  date: string;
}

export interface Ticket {
  id: string;
  eventId: string;
  type: string;
  price: number;
  quantity: number;
  description: string;
}
