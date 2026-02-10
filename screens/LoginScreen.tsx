import React, { useState } from 'react';
import { useAppContext } from '../AppContext';

export const LoginScreen: React.FC = () => {
  const { login } = useAppContext();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      alert('Please enter your Email or Phone');
      return;
    }
    if (password.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }
    
    login(identifier, password);
  };

  return (
    <div className="relative flex flex-col items-center justify-center h-full bg-slate-50 overflow-hidden px-6">
      {/* Animated Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
      <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-purple-300/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-pink-300/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>

      <div className="relative z-10 w-full max-w-sm animate-fade-in-up">
        <div className="flex flex-col items-center mb-10">
          <div className="w-24 h-24 bg-gradient-to-tr from-primary to-purple-500 rounded-3xl flex items-center justify-center shadow-[0_10px_30px_rgba(79,70,229,0.3)] mb-6 animate-float">
            <span className="text-white text-4xl font-poppins font-bold">৳</span>
          </div>
          <h1 className="text-4xl font-poppins font-bold text-gray-900 mb-2">TakaEarn</h1>
          <p className="text-gray-500 font-medium">Earn rewards daily with simple tasks</p>
        </div>

        <form onSubmit={handleLogin} className="glass-card p-8 rounded-3xl premium-shadow">
          <div className="mb-5">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email or Phone</label>
            <div className="relative">
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all backdrop-blur-sm"
                placeholder="Enter your account"
              />
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all backdrop-blur-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary to-purple-600 text-white font-poppins font-bold rounded-xl py-4 shadow-[0_8px_20px_rgba(79,70,229,0.25)] hover:shadow-[0_8px_25px_rgba(79,70,229,0.4)] hover:-translate-y-0.5 transition-all duration-300"
          >
            Sign In / Register
          </button>
        </form>
      </div>
    </div>
  );
};
