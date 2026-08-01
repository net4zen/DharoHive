import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Settings, Image as ImageIcon, Box, Star, Edit3 } from 'lucide-react';

const AdminDashboard = () => {
  const [artifacts, setArtifacts] = useState([]);
  const [stats, setStats] = useState({ total: 0, featured: 0 });
  const [loading, setLoading] = useState(true);
  
  // Edit State
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    category: '',
    historicalPeriod: '',
    isFeatured: false
  });

  const categories = ['Historical Artifact', 'Sculpture', 'Painting', 'Weaponry', 'Jewelry'];
  const eras = ['Unknown Era', 'Ancient Egypt', 'Roman Empire', 'Renaissance', 'Medieval'];

  useEffect(() => {
    fetchArtifacts();
  }, []);

  const fetchArtifacts = async () => {
    try {
      const { data } = await api.get('/artifacts');
      setArtifacts(data.data);
      
      const featuredCount = data.data.filter(a => a.isFeatured).length;
      setStats({ total: data.count, featured: featuredCount });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (artifact) => {
    setEditingId(artifact._id);
    setEditForm({
      title: artifact.title,
      description: artifact.description,
      category: artifact.category,
      historicalPeriod: artifact.historicalPeriod,
      isFeatured: artifact.isFeatured
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/artifacts/${editingId}`, editForm);
      setEditingId(null);
      fetchArtifacts(); // Refresh list
    } catch (error) {
      console.error('Failed to update artifact', error);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-museum-dark flex justify-center items-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-museum-accent"></div></div>;
  }

  return (
    <div className="bg-museum-dark min-h-screen text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center mb-8">
          <Settings className="w-8 h-8 text-museum-accent mr-3" />
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="glass-card p-6 flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm font-semibold uppercase tracking-wider mb-1">Total Artifacts</p>
              <h2 className="text-4xl font-bold text-museum-accent">{stats.total}</h2>
            </div>
            <Box className="w-12 h-12 text-white/20" />
          </div>
          <div className="glass-card p-6 flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm font-semibold uppercase tracking-wider mb-1">Featured Artifacts</p>
              <h2 className="text-4xl font-bold text-museum-accent">{stats.featured}</h2>
            </div>
            <Star className="w-12 h-12 text-white/20" />
          </div>
        </div>

        {/* Artifact Management */}
        <div className="glass-card overflow-hidden rounded-2xl">
          <div className="p-6 border-b border-white/10 bg-black/40 flex justify-between items-center">
            <h2 className="text-xl font-bold">Artifact Metadata Management</h2>
            <span className="text-xs text-red-400 font-semibold bg-red-400/10 px-3 py-1 rounded-full">
              GLB File Deletion Disabled (Safety Lock)
            </span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-sm text-white/60 uppercase">
                  <th className="p-4">Thumbnail</th>
                  <th className="p-4">Title & Description</th>
                  <th className="p-4">Category & Era</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {artifacts.map((item) => (
                  <tr key={item._id} className="border-b border-white/5 hover:bg-white/5 transition">
                    <td className="p-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-black flex items-center justify-center">
                        <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" onError={(e) => { e.target.src = '/placeholder.png' }} />
                      </div>
                    </td>
                    
                    {editingId === item._id ? (
                      <td colSpan="4" className="p-4 bg-black/60">
                        <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="col-span-full">
                            <label className="block text-xs text-white/60 mb-1">Title</label>
                            <input type="text" className="w-full bg-black border border-white/20 rounded p-2 text-white text-sm focus:border-museum-accent outline-none" value={editForm.title} onChange={(e) => setEditForm({...editForm, title: e.target.value})} required />
                          </div>
                          <div className="col-span-full">
                            <label className="block text-xs text-white/60 mb-1">Description</label>
                            <textarea className="w-full bg-black border border-white/20 rounded p-2 text-white text-sm focus:border-museum-accent outline-none h-20" value={editForm.description} onChange={(e) => setEditForm({...editForm, description: e.target.value})} required />
                          </div>
                          <div>
                            <label className="block text-xs text-white/60 mb-1">Category</label>
                            <select className="w-full bg-black border border-white/20 rounded p-2 text-white text-sm focus:border-museum-accent outline-none" value={editForm.category} onChange={(e) => setEditForm({...editForm, category: e.target.value})}>
                              {categories.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs text-white/60 mb-1">Era</label>
                            <select className="w-full bg-black border border-white/20 rounded p-2 text-white text-sm focus:border-museum-accent outline-none" value={editForm.historicalPeriod} onChange={(e) => setEditForm({...editForm, historicalPeriod: e.target.value})}>
                              {eras.map(e => <option key={e} value={e}>{e}</option>)}
                            </select>
                          </div>
                          <div className="col-span-full flex items-center mt-2">
                            <input type="checkbox" id={`featured-${item._id}`} className="mr-2 accent-museum-accent" checked={editForm.isFeatured} onChange={(e) => setEditForm({...editForm, isFeatured: e.target.checked})} />
                            <label htmlFor={`featured-${item._id}`} className="text-sm">Feature on Homepage</label>
                          </div>
                          <div className="col-span-full flex justify-end space-x-3 mt-4">
                            <button type="button" onClick={handleCancelEdit} className="px-4 py-2 text-sm text-white/60 hover:text-white transition">Cancel</button>
                            <button type="submit" className="bg-museum-accent text-museum-dark px-6 py-2 rounded font-bold hover:bg-museum-accent-hover transition text-sm">Save Changes</button>
                          </div>
                        </form>
                      </td>
                    ) : (
                      <>
                        <td className="p-4">
                          <p className="font-bold text-white mb-1">{item.title}</p>
                          <p className="text-white/50 text-xs line-clamp-2">{item.description}</p>
                          <p className="text-museum-accent/50 text-xs mt-1 font-mono">File: {item.modelPath.split('/').pop()}</p>
                        </td>
                        <td className="p-4">
                          <span className="block text-sm">{item.category}</span>
                          <span className="block text-xs text-white/50">{item.historicalPeriod}</span>
                        </td>
                        <td className="p-4">
                          {item.isFeatured ? (
                            <span className="flex items-center text-xs bg-museum-accent/20 text-museum-accent px-2 py-1 rounded-full w-max border border-museum-accent/30">
                              <Star className="w-3 h-3 mr-1" /> Featured
                            </span>
                          ) : (
                            <span className="text-xs text-white/40">Standard</span>
                          )}
                        </td>
                        <td className="p-4 text-right">
                          <button onClick={() => handleEditClick(item)} className="text-museum-accent hover:text-museum-accent-hover p-2 bg-white/5 rounded transition">
                            <Edit3 className="w-5 h-5" />
                          </button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
