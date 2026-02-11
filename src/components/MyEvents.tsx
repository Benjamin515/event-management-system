import { useState } from 'react';
import { Link } from 'react-router';
import { Ticket, Calendar, MapPin, Check, X, Filter } from 'lucide-react';
import { mockRSVPs, mockEvents } from '../lib/mockData';

export function MyEvents() {
  const [filter, setFilter] = useState<'all' | 'confirmed' | 'pending' | 'cancelled'>('all');

  const filteredRSVPs = filter === 'all' 
    ? mockRSVPs 
    : mockRSVPs.filter(rsvp => rsvp.status === filter);

  const getEvent = (eventId: string) => {
    return mockEvents.find(e => e.id === eventId);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-KE', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const formatPrice = (price: number) => {
    return `KES ${price.toLocaleString('en-KE')}`;
  };

  const statusColors = {
    confirmed: 'bg-green-100 text-green-800 border-green-200',
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    cancelled: 'bg-red-100 text-red-800 border-red-200'
  };

  const statusIcons = {
    confirmed: <Check className="w-4 h-4" />,
    pending: <Calendar className="w-4 h-4" />,
    cancelled: <X className="w-4 h-4" />
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
            <Ticket className="w-8 h-8 text-orange-600" />
            My Tickets
          </h1>
          <p className="text-gray-600">
            View and manage all your event tickets and RSVPs
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2 mb-6 flex flex-wrap gap-2">
          {['all', 'confirmed', 'pending', 'cancelled'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status as any)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                filter === status
                  ? 'bg-orange-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {status} {status !== 'all' && `(${mockRSVPs.filter(r => r.status === status).length})`}
            </button>
          ))}
        </div>

        {filteredRSVPs.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Ticket className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No tickets found</h3>
            <p className="text-gray-600 mb-6">
              {filter === 'all' 
                ? "You haven't booked any events yet. Start exploring!"
                : `You don't have any ${filter} tickets.`}
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium"
            >
              <Calendar className="w-5 h-5" />
              Browse Events
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRSVPs.map(rsvp => {
              const event = getEvent(rsvp.eventId);
              if (!event) return null;

              return (
                <div
                  key={rsvp.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Event Image */}
                    <div className="w-full md:w-48 h-32 flex-shrink-0">
                      <img
                        src={event.imageUrl}
                        alt={event.title}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>

                    {/* Event Details */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <Link
                            to={`/event/${event.id}`}
                            className="text-xl font-semibold text-gray-900 hover:text-orange-600 transition-colors"
                          >
                            {event.title}
                          </Link>
                          <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {formatDate(event.date)}
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {event.location}
                            </div>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium border flex items-center gap-1 ${statusColors[rsvp.status]}`}>
                          {statusIcons[rsvp.status]}
                          {rsvp.status}
                        </span>
                      </div>

                      {/* Ticket Info */}
                      <div className="bg-gray-50 rounded-lg p-4 mt-4">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Ticket Type</p>
                            <p className="font-medium text-gray-900">{rsvp.ticketType}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Quantity</p>
                            <p className="font-medium text-gray-900">{rsvp.quantity} {rsvp.quantity === 1 ? 'ticket' : 'tickets'}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Total Amount</p>
                            <p className="font-medium text-gray-900">{formatPrice(rsvp.totalAmount)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Booking Date</p>
                            <p className="font-medium text-gray-900">{formatDate(rsvp.date)}</p>
                          </div>
                        </div>
                      </div>

                      {/* Attendee Info */}
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-600">Booked by</p>
                            <p className="font-medium text-gray-900">{rsvp.userName}</p>
                            <p className="text-sm text-gray-600">{rsvp.userEmail}</p>
                          </div>
                          <Link
                            to={`/event/${event.id}`}
                            className="px-4 py-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors text-sm font-medium"
                          >
                            View Event Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Info Box */}
        <div className="mt-8 bg-orange-50 border border-orange-200 rounded-xl p-6">
          <h3 className="font-semibold text-orange-900 mb-2 flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Ticket Management Tips
          </h3>
          <ul className="space-y-2 text-sm text-orange-800">
            <li>• Check your email for ticket confirmation and QR codes</li>
            <li>• Arrive early on event day to ensure smooth check-in</li>
            <li>• Contact the organizer directly if you need to modify your booking</li>
            <li>• Screenshots of tickets are not valid - use the official ticket only</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
