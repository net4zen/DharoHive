import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Shield, Box, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const { data } = await api.get('/users/favorites');
        setFavorites(data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchFavorites();
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-museum-dark pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-museum-accent mb-8">My Profile</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="glass-card p-8 rounded-2xl">
              <div className="flex flex-col items-center mb-8">
                <div className="w-24 h-24 bg-museum-accent rounded-full flex items-center justify-center text-museum-dark text-4xl font-bold uppercase mb-4">
                  {user?.name?.charAt(0)}
                </div>
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-white">{user?.name}</h2>
                  <div className="flex items-center justify-center text-white/60 mt-2">
                    <Shield className="w-4 h-4 mr-1 text-museum-accent" />
                    <span className="capitalize">{user?.role}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6 border-t border-white/10 pt-6">
                <div className="flex items-center">
                  <User className="w-5 h-5 text-museum-accent mr-4" />
                  <div>
                    <p className="text-sm text-white/50">Full Name</p>
                    <p className="text-white">{user?.name}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-museum-accent mr-4" />
                  <div>
                    <p className="text-sm text-white/50">Email Address</p>
                    <p className="text-white">{user?.email}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Heart className="w-6 h-6 mr-2 text-museum-accent fill-current" /> My Collection
            </h2>
            
            {loading ? (
              <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-museum-accent"></div></div>
            ) : favorites.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {favorites.map((artifact) => (
                  <Link to={`/artifact/${artifact._id}`} key={artifact._id} className="glass-card group hover:-translate-y-2 transition-transform duration-300 flex flex-col h-full">
                    <div className="aspect-square overflow-hidden rounded-t-2xl relative bg-black">
                      <img 
                        src={artifact.thumbnail} 
                        alt={artifact.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => { e.target.src = '/placeholder.png' }}
                      />
                      <div className="absolute top-3 right-3 bg-museum-dark/80 backdrop-blur p-1.5 rounded-full border border-white/10">
                        <Box className="w-4 h-4 text-museum-accent" />
                      </div>
                    </div>
                    <div className="p-5 flex-grow flex flex-col">
                      <h3 className="text-lg font-bold mb-1 truncate">{artifact.title}</h3>
                      <p className="text-white/50 text-xs mb-4">{artifact.category}</p>
                      <span className="text-museum-accent text-sm font-semibold hover:underline mt-auto">View Details →</span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="glass-card p-12 text-center rounded-2xl">
                <Heart className="w-12 h-12 text-white/20 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">No Favorites Yet</h3>
                <p className="text-white/60 mb-6">Explore the museum and save artifacts to your personal collection.</p>
                <Link to="/museum" className="btn-primary inline-block">Explore Museum</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
