import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Calendar } from 'lucide-react';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await api.get('/events');
        setEvents(data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="bg-museum-dark min-h-screen text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-museum-accent mb-2">Upcoming Events</h1>
        <p className="text-white/60 mb-10">Discover exhibitions, guided tours, and special events.</p>

        {loading ? (
          <div className="flex justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-museum-accent"></div></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map(event => (
              <div key={event._id} className="glass-card overflow-hidden group">
                <div className="h-48 bg-black overflow-hidden relative">
                  <img 
                    src={event.image || '/placeholder.png'} 
                    alt={event.title}
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-500"
                    onError={(e) => { e.target.src = '/placeholder.png' }}
                  />
                  <div className="absolute top-4 left-4 bg-museum-accent text-museum-dark px-3 py-1 rounded-full text-xs font-bold flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {new Date(event.date).toLocaleDateString()}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                  <p className="text-white/60 text-sm mb-4 line-clamp-3">{event.description}</p>
                  <button className="text-museum-accent font-semibold hover:underline text-sm">Book Tickets →</button>
                </div>
              </div>
            ))}
            
            {events.length === 0 && (
              <div className="col-span-full text-center text-white/50 py-12 glass-card rounded-2xl">
                No upcoming events at the moment. Check back soon!
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
