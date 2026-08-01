import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import {
  ScanSearch,
  Calendar,
  Clock,
  ArrowLeft,
  Info,
  Box,
  Heart
} from "lucide-react";

const ArtifactDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [artifact, setArtifact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorited, setIsFavorited] = useState(false);
  const [favLoading, setFavLoading] = useState(false);

  useEffect(() => {
    const fetchArtifact = async () => {
      try {
        const { data } = await api.get(`/artifacts/${id}`);
        setArtifact(data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    const checkFav = async () => {
      if (user) {
        try {
          const { data } = await api.get(`/users/favorites/${id}/check`);
          setIsFavorited(data.isFavorited);
        } catch (error) {
          console.error(error);
        }
      }
    };

    fetchArtifact();
    checkFav();
  }, [id, user]);

  const handleToggleFavorite = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setFavLoading(true);
    try {
      const { data } = await api.post(`/users/favorites/${id}`);
      setIsFavorited(data.isFavorited);
    } catch (error) {
      console.error(error);
    } finally {
      setFavLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-museum-dark flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-museum-accent"></div>
      </div>
    );
  }

  if (!artifact) {
    return (
      <div className="min-h-screen bg-museum-dark text-white pt-24 text-center">
        <h2 className="text-2xl mb-4">Artifact not found</h2>
        <button onClick={() => navigate('/museum')} className="text-museum-accent hover:underline">
          Return to Gallery
        </button>
      </div>
    );
  }

  return (
    <div className="bg-museum-dark min-h-screen text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button onClick={() => navigate('/museum')} className="flex items-center text-white/60 hover:text-museum-accent transition mb-8">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Gallery
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Column */}
          <div className="space-y-6">
            <div className="glass-card p-2 rounded-3xl overflow-hidden aspect-square bg-black/40 flex items-center justify-center relative group">
              <img 
                src={artifact.thumbnail} 
                alt={artifact.title} 
                className="w-full h-full object-contain rounded-2xl"
                onError={(e) => { e.target.src = '/placeholder.png' }}
              />
              <button 
                onClick={handleToggleFavorite} 
                disabled={favLoading}
                className="absolute top-4 right-4 p-3 bg-black/50 backdrop-blur rounded-full hover:bg-black/80 transition-colors border border-white/10"
                title={isFavorited ? "Remove from Favorites" : "Add to Favorites"}
              >
                <Heart className={`w-6 h-6 transition-all duration-300 ${isFavorited ? 'fill-red-500 text-red-500 scale-110' : 'text-white'}`} />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <Link to={`/viewer/${artifact._id}`} className="btn-primary w-full flex justify-center items-center py-4 text-lg">
                <Box className="w-6 h-6 mr-2" /> 3D Preview
              </Link>
              <Link to={`/ar/${artifact._id}`} className="btn-secondary w-full flex justify-center items-center py-4 text-lg">
                <ScanSearch className="w-6 h-6 mr-2" /> View in AR
              </Link>
            </div>
          </div>

          {/* Details Column */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-bold text-museum-accent mb-4">{artifact.title}</h1>
            
            <div className="flex flex-wrap gap-4 mb-8 text-sm">
              <span className="flex items-center bg-white/10 px-4 py-2 rounded-full border border-white/5">
                <Info className="w-4 h-4 mr-2 text-museum-accent" /> {artifact.category}
              </span>
              <span className="flex items-center bg-white/10 px-4 py-2 rounded-full border border-white/5">
                <Calendar className="w-4 h-4 mr-2 text-museum-accent" /> {artifact.historicalPeriod}
              </span>
            </div>

            <div className="prose prose-invert max-w-none mb-10">
              <h3 className="text-2xl font-semibold mb-4 text-white">Historical Context</h3>
              <p className="text-white/80 leading-relaxed text-lg">
                {artifact.description}
              </p>
            </div>
            
            {/* Additional meta if needed */}
            <div className="mt-auto glass-card p-6 border-l-4 border-l-museum-accent">
              <h4 className="font-semibold text-museum-accent mb-2">Curator's Note</h4>
              <p className="text-white/60 text-sm">
                This item is part of the DharoHive digital collection. Ensure your device supports WebGL for the optimal 3D viewing experience, and WebXR for Augmented Reality features.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtifactDetails;
