import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { Search, MapPin, Filter, TrendingUp, Calendar, Users, Star } from 'lucide-react';
import { mockEvents, mockReviews, kenyanCounties, eventCategories } from '../lib/mockData';
import { Event } from '../types';

export function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCounty, setSelectedCounty] = useState('All Counties');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [showFilters, setShowFilters] = useState(false);

  // Calculate average rating for events
  const getAverageRating = (eventId: string) => {
    const eventReviews = mockReviews.filter(r => r.eventId === eventId);
    if (eventReviews.length === 0) return 0;
    const sum = eventReviews.reduce((acc, r) => acc + r.rating, 0);
    return sum / eventReviews.length;
  };

  // Filter events
  const filteredEvents = useMemo(() => {
    return mockEvents.filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           event.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCounty = selectedCounty === 'All Counties' || event.county === selectedCounty;
      const matchesCategory = selectedCategory === 'All Categories' || event.category === selectedCategory;
      return matchesSearch && matchesCounty && matchesCategory;
    });
  }, [searchQuery, selectedCounty, selectedCategory]);

  const trendingEvents = filteredEvents.filter(e => e.trending);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-KE', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatPrice = (price: number, currency: string) => {
    if (price === 0) return 'Free';
    return `${currency} ${price.toLocaleString('en-KE')}`;
  };

  const EventCard = ({ event }: { event: Event }) => {
    const avgRating = getAverageRating(event.id);
    const reviewCount = mockReviews.filter(r => r.eventId === event.id).length;
    const spotsLeft = event.capacity - event.attendees;
    const percentFilled = (event.attendees / event.capacity) * 100;

    return (
      <Link to={`/event/${event.id}`} className="group">
        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-200">
          <div className="relative h-48 overflow-hidden">
            <img
              src={event.imageUrl}
              alt={event.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {event.trending && (
              <div className="absolute top-3 right-3 bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Trending
              </div>
            )}
            <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-lg text-xs font-medium">
              {event.category}
            </div>
          </div>
          <div className="p-5">
            <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
              {event.title}
            </h3>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{event.description}</p>
            
            <div className="space-y-2 mb-3">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4 text-gray-400" />
                {formatDate(event.date)} at {event.time}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-gray-400" />
                {event.location}, {event.county}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Users className="w-4 h-4 text-gray-400" />
                {event.attendees} attending • {spotsLeft} spots left
              </div>
            </div>

            {avgRating > 0 && (
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium text-gray-900">{avgRating.toFixed(1)}</span>
                </div>
                <span className="text-sm text-gray-500">({reviewCount} reviews)</span>
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <span className="text-lg font-semibold text-gray-900">
                {formatPrice(event.price, event.currency)}
              </span>
              {percentFilled > 80 && (
                <span className="text-xs text-red-600 font-medium">Selling Fast!</span>
              )}
            </div>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-orange-600 via-red-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Discover Amazing Events in Kenya
            </h1>
            <p className="text-xl text-orange-50 mb-8">
              From Nairobi to Mombasa, find and attend the best events happening across the country
            </p>

            {/* Search Bar */}
            <div className="bg-white rounded-xl p-2 shadow-lg">
              <div className="flex flex-col md:flex-row gap-2">
                <div className="flex-1 flex items-center gap-3 px-4">
                  <Search className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search events, locations, or categories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 py-3 outline-none text-gray-900 placeholder-gray-500"
                  />
                </div>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors justify-center"
                >
                  <Filter className="w-5 h-5" />
                  Filters
                </button>
              </div>
            </div>

            {/* Filters */}
            {showFilters && (
              <div className="mt-4 bg-white rounded-xl p-6 shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <MapPin className="w-4 h-4 inline mr-1" />
                      County
                    </label>
                    <select
                      value={selectedCounty}
                      onChange={(e) => setSelectedCounty(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900"
                    >
                      {kenyanCounties.map(county => (
                        <option key={county} value={county}>{county}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900"
                    >
                      {eventCategories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Trending Events */}
      {trendingEvents.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-6 h-6 text-orange-600" />
            <h2 className="text-2xl font-bold text-gray-900">Trending Events</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      )}

      {/* All Events */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {selectedCounty !== 'All Counties' || selectedCategory !== 'All Categories' 
              ? 'Filtered Events' 
              : 'All Events'}
          </h2>
          <span className="text-sm text-gray-600">
            {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'} found
          </span>
        </div>
        
        {filteredEvents.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">No events found matching your criteria.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCounty('All Counties');
                setSelectedCategory('All Categories');
              }}
              className="text-orange-600 hover:text-orange-700 font-medium"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
