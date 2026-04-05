import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Viewer');
    const [error, setError] = useState(null);
    const { register } = useAuth();
    const navigate = useNavigate();
  
    const handleRegister = async (e) => {
      e.preventDefault();
      try {
        await register(name, email, password, role);
        navigate('/dashboard');
      } catch (err) {
        setError(err.response?.data?.message || 'Registration failed');
      }
    };
  
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-surface relative overflow-hidden py-10">
        
        {/* Decorative Blob */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl mix-blend-multiply"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-tertiary-container/10 rounded-full blur-3xl mix-blend-multiply"></div>
  
        <div className="glass-panel p-10 rounded-2xl w-full max-w-md shadow-ambient z-10 mx-4 border border-outline-variant/20 max-h-screen overflow-y-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-manrope font-bold text-on-surface mb-2">Create Account</h1>
            <p className="text-on-surface-variant text-sm font-inter">Join the Finance Dashboard system</p>
          </div>
  
          {error && (
            <div className="mb-6 p-4 bg-error-container text-on-error-container rounded-md text-sm font-medium">
              {error}
            </div>
          )}
  
          <form onSubmit={handleRegister} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-semibold text-on-surface mb-1.5">Full Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-4 py-3 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                placeholder="John Doe"
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-on-surface mb-1.5">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-4 py-3 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                placeholder="name@company.com"
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-on-surface mb-1.5">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-4 py-3 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                placeholder="••••••••"
                required 
                minLength={6}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-on-surface mb-1.5">System Role</label>
              <select 
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-4 py-3 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow appearance-none"
              >
                  <option value="Viewer">Viewer (Read Only)</option>
                  <option value="Analyst">Analyst (Dashboard & Reports)</option>
                  <option value="Admin">Administrator (Full Access)</option>
              </select>
            </div>
  
            <button type="submit" className="btn-primary mt-4 py-3.5 shadow-primary/30">
              Register Account
            </button>
            
            <div className="text-center mt-4">
              <span className="text-sm font-medium text-on-surface-variant">Already have an account? </span>
              <Link to="/login" className="text-sm font-bold text-primary hover:underline">Sign In</Link>
            </div>
          </form>
        </div>
      </div>
    );
};
  
export default Register;
