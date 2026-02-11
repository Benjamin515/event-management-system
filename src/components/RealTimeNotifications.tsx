import { useState, useEffect } from 'react';
import { Bell, X, TrendingUp, Users, Ticket } from 'lucide-react';

interface Notification {
  id: string;
  type: 'trending' | 'capacity' | 'update';
  message: string;
  eventId?: string;
  timestamp: Date;
}

export function RealTimeNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isVisible, setIsVisible] = useState(true);

  // Simulate real-time updates
  useEffect(() => {
    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'trending',
        message: 'Nairobi Tech Summit 2026 is now trending! 342 people attending.',
        eventId: '1',
        timestamp: new Date()
      },
      {
        id: '2',
        type: 'capacity',
        message: 'Koroga Festival is 80% full - only 177 spots remaining!',
        eventId: '2',
        timestamp: new Date()
      },
      {
        id: '3',
        type: 'update',
        message: 'New event added in Nairobi: Nairobi Marathon 2026',
        eventId: '5',
        timestamp: new Date()
      }
    ];

    // Simulate receiving notifications over time
    const timer1 = setTimeout(() => {
      setNotifications([mockNotifications[0]]);
    }, 2000);

    const timer2 = setTimeout(() => {
      setNotifications(prev => [...prev, mockNotifications[1]]);
    }, 5000);

    const timer3 = setTimeout(() => {
      setNotifications(prev => [...prev, mockNotifications[2]]);
    }, 8000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'trending':
        return <TrendingUp className="w-5 h-5 text-orange-600" />;
      case 'capacity':
        return <Users className="w-5 h-5 text-red-600" />;
      case 'update':
        return <Ticket className="w-5 h-5 text-blue-600" />;
      default:
        return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  if (!isVisible || notifications.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-md">
      {notifications.map(notification => (
        <div
          key={notification.id}
          className="bg-white rounded-lg shadow-lg border border-gray-200 p-4 animate-slide-in-right"
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              {getIcon(notification.type)}
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-800">{notification.message}</p>
              <p className="text-xs text-gray-500 mt-1">
                {notification.timestamp.toLocaleTimeString('en-KE', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </p>
            </div>
            <button
              onClick={() => removeNotification(notification.id)}
              className="flex-shrink-0 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
