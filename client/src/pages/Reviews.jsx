import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  
  const [newReview, setNewReview] = useState('');
  const [rating, setRating] = useState(5);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const { data } = await api.get('/reviews');
      setReviews(data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/reviews', { review: newReview, rating });
      setNewReview('');
      setRating(5);
      fetchReviews();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-museum-dark min-h-screen text-white pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-museum-accent mb-2">Visitor Reviews</h1>
        <p className="text-white/60 mb-10">Read what others are saying about their digital museum experience.</p>

        {user ? (
          <div className="glass-card p-6 rounded-2xl mb-10">
            <h3 className="font-bold mb-4">Leave a Review</h3>
            <form onSubmit={handleSubmit}>
              <div className="flex items-center mb-4 space-x-1">
                {[1, 2, 3, 4, 5].map(num => (
                  <Star 
                    key={num} 
                    className={`w-6 h-6 cursor-pointer ${num <= rating ? 'text-museum-accent fill-current' : 'text-white/20'}`}
                    onClick={() => setRating(num)}
                  />
                ))}
              </div>
              <textarea 
                className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-museum-accent transition mb-4" 
                rows="3" 
                placeholder="Share your experience..."
                value={newReview}
                onChange={(e) => setNewReview(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary">Post Review</button>
            </form>
          </div>
        ) : (
          <div className="bg-white/5 p-4 rounded-xl border border-white/10 mb-10 text-center text-sm text-white/60">
            Please <Link to="/login" className="text-museum-accent hover:underline">log in</Link> to leave a review.
          </div>
        )}

        {loading ? (
          <div className="flex justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-museum-accent"></div></div>
        ) : (
          <div className="space-y-4">
            {reviews.map(rev => (
              <div key={rev._id} className="glass-card p-6 rounded-2xl">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-white">{rev.username}</h4>
                  <div className="flex text-museum-accent">
                    {[...Array(rev.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                </div>
                <p className="text-white/80 text-sm">{rev.review}</p>
                <span className="text-xs text-white/40 mt-4 block">{new Date(rev.createdAt).toLocaleDateString()}</span>
              </div>
            ))}
            
            {reviews.length === 0 && (
              <div className="text-center text-white/50 py-12 glass-card rounded-2xl">
                No reviews yet. Be the first to share your thoughts!
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Reviews;
