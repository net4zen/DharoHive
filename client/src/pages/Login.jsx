import React, { useState, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Landmark } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to login. Check credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-museum-dark flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 glass-card p-10">
        <div className="flex flex-col items-center">
          <Landmark className="w-12 h-12 text-museum-accent mb-4" />
          <h2 className="text-center text-3xl font-extrabold text-white">Sign in to your account</h2>
        </div>
        
        {error && <div className="bg-red-500/20 border border-red-500 text-red-100 p-3 rounded-md text-sm text-center">{error}</div>}
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="sr-only">Email address</label>
              <input
                type="email"
                required
                className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-white/20 bg-black/50 text-white focus:outline-none focus:ring-museum-accent focus:border-museum-accent focus:z-10 sm:text-sm"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="sr-only">Password</label>
              <input
                type="password"
                required
                className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-white/20 bg-black/50 text-white focus:outline-none focus:ring-museum-accent focus:border-museum-accent focus:z-10 sm:text-sm"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-museum-dark bg-museum-accent hover:bg-museum-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-museum-accent transition"
            >
              Sign in
            </button>
          </div>
        </form>
        
        <div className="text-center mt-4">
          <span className="text-white/60">Don't have an account? </span>
          <Link to="/register" className="text-museum-accent hover:underline">Register here</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
