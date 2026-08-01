import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Search, Filter, Box } from 'lucide-react';

const Museum = () => {
  const [artifacts, setArtifacts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [era, setEra] = useState('All');

  const categories = ['All', 'Historical Artifact', 'Sculpture', 'Painting', 'Weaponry', 'Jewelry'];
  const eras = ['All', 'Unknown Era', 'Ancient Egypt', 'Roman Empire', 'Renaissance', 'Medieval'];

  useEffect(() => {
    fetchArtifacts();
  }, [category, era]); // Re-fetch on filter change

  const fetchArtifacts = async () => {
    setLoading(true);
    try {
      let query = `/artifacts?category=${category}&era=${era}`;
      if (searchTerm) query += `&search=${searchTerm}`;
      
      const { data } = await api.get(query);
      setArtifacts(data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchArtifacts();
  };

  return (
    <div className="bg-museum-dark min-h-screen text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-bold text-museum-accent mb-2">Museum Gallery</h1>
            <p className="text-white/60">Explore our vast collection of 3D artifacts.</p>
          </div>
          
          <form onSubmit={handleSearch} className="w-full md:w-auto relative flex">
            <input 
              type="text" 
              placeholder="Search artifacts..."
              className="bg-white/10 border border-white/20 rounded-l-full py-2 px-6 text-white outline-none focus:border-museum-accent transition w-full md:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="bg-museum-accent text-museum-dark px-4 rounded-r-full hover:bg-museum-accent-hover transition">
              <Search className="w-5 h-5" />
            </button>
          </form>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-10 bg-white/5 p-4 rounded-2xl border border-white/10">
          <div className="flex items-center text-museum-accent mr-4">
            <Filter className="w-5 h-5 mr-2" />
            <span className="font-semibold">Filters</span>
          </div>
          
          <select 
            className="bg-black/50 border border-white/20 rounded-lg px-4 py-2 text-white outline-none focus:border-museum-accent"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option disabled value="">Category</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          
          <select 
            className="bg-black/50 border border-white/20 rounded-lg px-4 py-2 text-white outline-none focus:border-museum-accent"
            value={era}
            onChange={(e) => setEra(e.target.value)}
          >
            <option disabled value="">Historical Era</option>
            {eras.map(e => <option key={e} value={e}>{e}</option>)}
          </select>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-museum-accent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {artifacts.map((artifact) => (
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
                  <p className="text-white/70 text-sm line-clamp-2 mb-4 flex-grow">{artifact.description}</p>
                  <span className="text-museum-accent text-sm font-semibold hover:underline">View Details →</span>
                </div>
              </Link>
            ))}
            
            {artifacts.length === 0 && (
              <div className="col-span-full text-center text-white/50 py-12">
                No artifacts found matching your criteria.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Museum;
