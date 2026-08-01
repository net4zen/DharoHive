import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { ArrowRight, Box } from 'lucide-react';

const Home = () => {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/artifacts?featured=true');
        setFeatured(data.data.slice(0, 3));
      } catch (error) {
        console.error(error);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="bg-museum-dark min-h-screen text-white pt-16">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-museum-dark z-10" />
        <div className="absolute inset-0 opacity-20" 
             style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #d4af37 0%, transparent 50%)' }} />
        
        <div className="z-20 text-center max-w-4xl px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Step Into <span className="text-museum-accent">History</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-10">
            Experience the world's most fascinating artifacts in stunning 3D and Augmented Reality.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/museum" className="btn-primary flex items-center">
              Explore Gallery <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-museum-accent mb-2">Featured Artifacts</h2>
            <p className="text-white/70">Discover our most prized historical treasures.</p>
          </div>
          <Link to="/museum" className="hidden sm:flex text-museum-accent hover:text-white transition items-center">
            View All <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((artifact) => (
            <Link to={`/artifact/${artifact._id}`} key={artifact._id} className="glass-card group hover:-translate-y-2 transition-transform duration-300">
              <div className="aspect-square overflow-hidden rounded-t-2xl relative">
                <img 
                  src={artifact.thumbnail} 
                  alt={artifact.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-museum-dark/80 backdrop-blur p-2 rounded-full border border-white/10">
                  <Box className="w-5 h-5 text-museum-accent" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{artifact.title}</h3>
                <p className="text-white/60 text-sm line-clamp-2">{artifact.description}</p>
                <div className="mt-4 flex justify-between items-center text-xs text-museum-accent">
                  <span>{artifact.category}</span>
                  <span>{artifact.historicalPeriod}</span>
                </div>
              </div>
            </Link>
          ))}
          
          {featured.length === 0 && (
            <div className="col-span-3 text-center text-white/50 py-12">
              No featured artifacts found. Login as admin to feature some!
            </div>
          )}
        </div>
      </section>

    </div>
  );
};

export default Home;
