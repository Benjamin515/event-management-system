import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { 
  Calendar, MapPin, Users, Star, Share2, Ticket as TicketIcon, 
  Clock, TrendingUp, ChevronLeft, Facebook, Twitter, Mail, Copy, Check
} from 'lucide-react';
import { mockEvents, mockReviews, mockTickets, mockRSVPs } from '../lib/mockData';
import { RSVP } from '../types';

export function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = mockEvents.find(e => e.id === id);
  const eventReviews = mockReviews.filter(r => r.eventId === id);
  const eventTickets = mockTickets.filter(t => t.eventId === id);

  const [selectedTicket, setSelectedTicket] = useState(eventTickets[0]?.type || '');
  const [quantity, setQuantity] = useState(1);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [showRSVPForm, setShowRSVPForm] = useState(false);
  const [rsvpSuccess, setRsvpSuccess] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  if (!event) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Event not found</h2>
        <Link to="/" className="text-orange-600 hover:text-orange-700">
          Return to events
        </Link>
      </div>
    );
  }

  const avgRating = eventReviews.length > 0
    ? eventReviews.reduce((acc, r) => acc + r.rating, 0) / eventReviews.length
    : 0;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-KE', { 
      weekday: 'long',
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const formatPrice = (price: number, currency: string) => {
    if (price === 0) return 'Free';
    return `${currency} ${price.toLocaleString('en-KE')}`;
  };

  const handleRSVP = (e: React.FormEvent) => {
    e.preventDefault();
    const ticket = eventTickets.find(t => t.type === selectedTicket);
    if (!ticket) return;

    const totalAmount = ticket.price * quantity;
    const newRSVP: RSVP = {
      id: Date.now().toString(),
      eventId: event.id,
      userName,
      userEmail,
      ticketType: selectedTicket,
      quantity,
      totalAmount,
      status: 'confirmed',
      date: new Date().toISOString()
    };

    mockRSVPs.push(newRSVP);
    setRsvpSuccess(true);
    setShowRSVPForm(false);

    // Reset form after 3 seconds
    setTimeout(() => {
      setRsvpSuccess(false);
      setUserName('');
      setUserEmail('');
      setQuantity(1);
    }, 3000);
  };

  const handleShareCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewSubmitted(true);
    setShowReviewForm(false);
    setTimeout(() => {
      setReviewSubmitted(false);
      setNewReview({ rating: 5, comment: '' });
    }, 3000);
  };

  const spotsLeft = event.capacity - event.attendees;
  const percentFilled = (event.attendees / event.capacity) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Events
          </button>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={event.imageUrl}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        {event.trending && (
          <div className="absolute top-6 right-6 bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Trending
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Event Info */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="inline-block px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-3">
                    {event.category}
                  </span>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{event.title}</h1>
                  {avgRating > 0 && (
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium text-gray-900">{avgRating.toFixed(1)}</span>
                      </div>
                      <span className="text-gray-500">({eventReviews.length} reviews)</span>
                    </div>
                  )}
                </div>
                <div className="relative">
                  <button
                    onClick={() => setShowShareMenu(!showShareMenu)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Share2 className="w-5 h-5 text-gray-600" />
                  </button>
                  {showShareMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
                      <button className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700">
                        <Facebook className="w-4 h-4" />
                        Share on Facebook
                      </button>
                      <button className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700">
                        <Twitter className="w-4 h-4" />
                        Share on Twitter
                      </button>
                      <button className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700">
                        <Mail className="w-4 h-4" />
                        Share via Email
                      </button>
                      <button
                        onClick={handleShareCopy}
                        className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700"
                      >
                        {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                        {copied ? 'Copied!' : 'Copy Link'}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-gray-700">
                  <Calendar className="w-5 h-5 text-orange-600" />
                  <span>{formatDate(event.date)}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Clock className="w-5 h-5 text-orange-600" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <MapPin className="w-5 h-5 text-orange-600" />
                  <span>{event.location}, {event.county}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Users className="w-5 h-5 text-orange-600" />
                  <span>{event.attendees} attending • {spotsLeft} spots left</span>
                </div>
              </div>

              {/* Availability Bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Event Capacity</span>
                  <span className="text-sm font-medium text-gray-900">
                    {percentFilled.toFixed(0)}% Full
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      percentFilled > 80 ? 'bg-red-600' : percentFilled > 50 ? 'bg-orange-600' : 'bg-green-600'
                    }`}
                    style={{ width: `${percentFilled}%` }}
                  />
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed">{event.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-6">
                {event.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Organizer */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-1">Organized by</p>
                <p className="font-medium text-gray-900">{event.organizer}</p>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Reviews & Ratings</h2>
                <button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                >
                  Write a Review
                </button>
              </div>

              {reviewSubmitted && (
                <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-sm">
                  Thank you for your review! It will be published shortly.
                </div>
              )}

              {showReviewForm && (
                <form onSubmit={handleReviewSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rating
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(rating => (
                        <button
                          key={rating}
                          type="button"
                          onClick={() => setNewReview({ ...newReview, rating })}
                          className="p-1"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              rating <= newReview.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Review
                    </label>
                    <textarea
                      value={newReview.comment}
                      onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Share your experience..."
                      required
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                    >
                      Submit Review
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {eventReviews.length > 0 ? (
                <div className="space-y-4">
                  {eventReviews.map(review => (
                    <div key={review.id} className="pb-4 border-b border-gray-200 last:border-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium text-gray-900">{review.userName}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">
                              {new Date(review.date).toLocaleDateString('en-KE')}
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-center py-8">
                  No reviews yet. Be the first to review this event!
                </p>
              )}
            </div>
          </div>

          {/* Sidebar - Booking */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-20">
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-1">Starting from</p>
                <p className="text-3xl font-bold text-gray-900">
                  {formatPrice(event.price, event.currency)}
                </p>
              </div>

              {rsvpSuccess ? (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg mb-4">
                  <p className="text-green-800 font-medium mb-1">Booking Confirmed!</p>
                  <p className="text-sm text-green-700">
                    Check your email for ticket details.
                  </p>
                </div>
              ) : showRSVPForm ? (
                <form onSubmit={handleRSVP} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      required
                    />
                  </div>
                  {eventTickets.length > 1 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ticket Type
                      </label>
                      <select
                        value={selectedTicket}
                        onChange={(e) => setSelectedTicket(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      >
                        {eventTickets.map(ticket => (
                          <option key={ticket.id} value={ticket.type}>
                            {ticket.type} - {formatPrice(ticket.price, event.currency)}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-gray-700">Total Amount</span>
                      <span className="text-xl font-bold text-gray-900">
                        {formatPrice(
                          (eventTickets.find(t => t.type === selectedTicket)?.price || event.price) * quantity,
                          event.currency
                        )}
                      </span>
                    </div>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium"
                    >
                      <TicketIcon className="w-5 h-5" />
                      Confirm Booking
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowRSVPForm(false)}
                      className="w-full mt-2 text-gray-600 hover:text-gray-900 text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  onClick={() => setShowRSVPForm(true)}
                  className="w-full flex items-center justify-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium"
                >
                  <TicketIcon className="w-5 h-5" />
                  Get Tickets
                </button>
              )}

              {eventTickets.length > 0 && !showRSVPForm && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-sm font-medium text-gray-900 mb-3">Available Tickets</p>
                  <div className="space-y-3">
                    {eventTickets.map(ticket => (
                      <div key={ticket.id} className="flex items-center justify-between text-sm">
                        <div>
                          <p className="font-medium text-gray-900">{ticket.type}</p>
                          <p className="text-gray-600">{ticket.description}</p>
                        </div>
                        <p className="font-medium text-gray-900">
                          {formatPrice(ticket.price, event.currency)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
