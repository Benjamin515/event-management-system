import { Event, Review, RSVP, Ticket } from '../types';

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Nairobi Tech Summit 2026',
    description: 'Join East Africa\'s largest technology conference featuring industry leaders, innovative startups, and networking opportunities. Explore the future of tech in Kenya and beyond.',
    date: '2026-03-15',
    time: '09:00',
    location: 'KICC, Nairobi',
    county: 'Nairobi',
    category: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1741991110666-88115e724741?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY29uZmVyZW5jZSUyMEtlbnlhJTIwQWZyaWNhfGVufDF8fHx8MTc3MDgwMTEzMXww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 2500,
    currency: 'KES',
    capacity: 500,
    attendees: 342,
    organizer: 'TechHub Africa',
    organizerAvatar: '',
    trending: true,
    latitude: -1.2921,
    longitude: 36.8219,
    tags: ['Technology', 'Innovation', 'Networking']
  },
  {
    id: '2',
    title: 'Koroga Festival',
    description: 'Experience Kenya\'s premier outdoor music and cultural festival. Enjoy live performances, local cuisine, and vibrant culture under the Nairobi sun.',
    date: '2026-03-22',
    time: '14:00',
    location: 'Carnivore Grounds, Nairobi',
    county: 'Nairobi',
    category: 'Music',
    imageUrl: 'https://images.unsplash.com/photo-1605286232233-e448650f5914?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwbXVzaWMlMjBmZXN0aXZhbCUyMGNyb3dkfGVufDF8fHx8MTc3MDgwMTEzMXww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 1500,
    currency: 'KES',
    capacity: 1000,
    attendees: 823,
    organizer: 'Koroga Events',
    organizerAvatar: '',
    trending: true,
    latitude: -1.3282,
    longitude: 36.8156,
    tags: ['Music', 'Festival', 'Culture']
  },
  {
    id: '3',
    title: 'Mombasa Business Forum',
    description: 'Connect with business leaders and entrepreneurs from the coastal region. Discuss opportunities, challenges, and growth strategies for Kenyan businesses.',
    date: '2026-03-28',
    time: '10:00',
    location: 'Serena Beach Resort, Mombasa',
    county: 'Mombasa',
    category: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1758518731706-be5d5230e5a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcm9mZXNzaW9uYWxzfGVufDF8fHx8MTc3MDc5NTY4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 3000,
    currency: 'KES',
    capacity: 300,
    attendees: 156,
    organizer: 'Coast Business Network',
    organizerAvatar: '',
    trending: false,
    latitude: -4.0435,
    longitude: 39.6682,
    tags: ['Business', 'Networking', 'Entrepreneurship']
  },
  {
    id: '4',
    title: 'Kisumu Food & Wine Festival',
    description: 'Celebrate the flavors of Western Kenya! Sample local and international cuisines, wines, and spirits while enjoying live entertainment by Lake Victoria.',
    date: '2026-04-05',
    time: '12:00',
    location: 'Dunga Beach, Kisumu',
    county: 'Kisumu',
    category: 'Food & Drink',
    imageUrl: 'https://images.unsplash.com/photo-1760039756604-fb028be464bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZmVzdGl2YWwlMjBvdXRkb29yfGVufDF8fHx8MTc3MDc1MjM1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 1000,
    currency: 'KES',
    capacity: 600,
    attendees: 234,
    organizer: 'Lakeside Events',
    organizerAvatar: '',
    trending: false,
    latitude: -0.0917,
    longitude: 34.7680,
    tags: ['Food', 'Wine', 'Culture']
  },
  {
    id: '5',
    title: 'Nairobi Marathon 2026',
    description: 'Run for a cause! Join thousands of runners in Kenya\'s most prestigious marathon event. Multiple race categories available for all fitness levels.',
    date: '2026-04-12',
    time: '06:00',
    location: 'Uhuru Park, Nairobi',
    county: 'Nairobi',
    category: 'Sports',
    imageUrl: 'https://images.unsplash.com/photo-1769714523801-da9c206226fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJhdGhvbiUyMHJ1bm5lcnMlMjBLZW55YXxlbnwxfHx8fDE3NzA4MDExMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    price: 500,
    currency: 'KES',
    capacity: 2000,
    attendees: 1567,
    organizer: 'Athletics Kenya',
    organizerAvatar: '',
    trending: true,
    latitude: -1.2833,
    longitude: 36.8167,
    tags: ['Sports', 'Marathon', 'Fitness']
  },
  {
    id: '6',
    title: 'Eldoret Agricultural Expo',
    description: 'Discover the latest in agricultural technology, sustainable farming practices, and connect with farmers and agribusiness professionals from across the Rift Valley.',
    date: '2026-04-18',
    time: '08:00',
    location: 'Eldoret ASK Showground',
    county: 'Uasin Gishu',
    category: 'Agriculture',
    imageUrl: 'https://images.unsplash.com/photo-1688677825986-4ffb926bafc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGZhcm1pbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MDc5Mjg2NXww&ixlib=rb-4.1.0&q=80&w=1080',
    price: 200,
    currency: 'KES',
    capacity: 800,
    attendees: 456,
    organizer: 'Rift Valley Farmers',
    organizerAvatar: '',
    trending: false,
    latitude: 0.5143,
    longitude: 35.2698,
    tags: ['Agriculture', 'Technology', 'Business']
  }
];

export const mockReviews: Review[] = [
  {
    id: '1',
    eventId: '1',
    userName: 'James Mwangi',
    userAvatar: '',
    rating: 5,
    comment: 'Outstanding event! The speakers were top-notch and I made valuable connections. Well worth the investment.',
    date: '2026-02-10'
  },
  {
    id: '2',
    eventId: '1',
    userName: 'Grace Akinyi',
    userAvatar: '',
    rating: 4,
    comment: 'Great organization and content. Only issue was parking, but the event itself was fantastic.',
    date: '2026-02-09'
  },
  {
    id: '3',
    eventId: '2',
    userName: 'David Omondi',
    userAvatar: '',
    rating: 5,
    comment: 'Amazing vibes! The lineup was incredible and the atmosphere was electric. Can\'t wait for the next one!',
    date: '2026-02-08'
  },
  {
    id: '4',
    eventId: '2',
    userName: 'Sarah Wanjiku',
    userAvatar: '',
    rating: 4,
    comment: 'Loved the music and food. A bit crowded but that\'s expected for such a popular event.',
    date: '2026-02-07'
  }
];

export const mockTickets: Ticket[] = [
  {
    id: '1',
    eventId: '1',
    type: 'Early Bird',
    price: 2000,
    quantity: 100,
    description: 'Limited early bird tickets with full access'
  },
  {
    id: '2',
    eventId: '1',
    type: 'Regular',
    price: 2500,
    quantity: 300,
    description: 'Standard admission with full access'
  },
  {
    id: '3',
    eventId: '1',
    type: 'VIP',
    price: 5000,
    quantity: 50,
    description: 'VIP access with exclusive networking lounge'
  },
  {
    id: '4',
    eventId: '2',
    type: 'General Admission',
    price: 1500,
    quantity: 800,
    description: 'Standard festival access'
  },
  {
    id: '5',
    eventId: '2',
    type: 'VIP',
    price: 3000,
    quantity: 200,
    description: 'VIP area with premium viewing and amenities'
  }
];

export const mockRSVPs: RSVP[] = [];

// Kenyan counties for location filtering
export const kenyanCounties = [
  'All Counties',
  'Nairobi',
  'Mombasa',
  'Kisumu',
  'Nakuru',
  'Uasin Gishu',
  'Kiambu',
  'Machakos',
  'Kakamega',
  'Meru',
  'Kilifi',
  'Nyeri',
  'Kajiado'
];

export const eventCategories = [
  'All Categories',
  'Technology',
  'Music',
  'Business',
  'Food & Drink',
  'Sports',
  'Agriculture',
  'Arts & Culture',
  'Education',
  'Health & Wellness'
];