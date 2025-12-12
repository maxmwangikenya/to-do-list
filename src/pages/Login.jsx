// src/pages/Login.jsx
import React, { useState } from 'react';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log('Login data:', formData);
    alert('Login successful! (Demo)');
    // TODO: Add real authentication logic
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden relative">
      {/* Animated background gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Left Side — Branding */}
      <div className="w-full lg:w-3/5 flex flex-col items-center justify-center p-8 lg:p-16 relative z-10 min-h-[50vh] lg:min-h-screen">
        {/* Floating particles */}
        <div className="absolute top-20 left-20 w-2 h-2 rounded-full bg-purple-400 opacity-60 animate-ping"></div>
        <div className="absolute top-40 right-32 w-3 h-3 rounded-full bg-blue-400 opacity-50 animate-ping" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-32 left-40 w-2 h-2 rounded-full bg-indigo-400 opacity-70 animate-ping" style={{ animationDelay: '2s' }}></div>

        <div className="text-center max-w-lg z-10">
          <div className="mb-12">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-lg border border-white/20 text-white px-6 py-3 rounded-2xl shadow-2xl transform transition-all duration-500 hover:scale-105 hover:bg-white/15 cursor-pointer">
              <svg className="w-5 h-5 mr-2 animate-spin" style={{ animationDuration: '3s' }} fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span className="font-semibold text-lg">All-in-One Task Manager</span>
            </div>
          </div>

          <h1 className="text-4xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Manage All Your
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 animate-pulse">
              Tasks in One Place
            </span>
          </h1>

          <p className="text-purple-200 text-base lg:text-lg mb-12 leading-relaxed max-w-md mx-auto">
            Experience seamless productivity with our intuitive platform designed to keep you organized and efficient.
          </p>

          <div className="mt-12">
            <div className="flex justify-center space-x-4 lg:space-x-6 mb-8">
              {[
                { icon: '✓', label: 'Plan', color: 'from-purple-500 to-pink-500' },
                { icon: '⚡', label: 'Track', color: 'from-pink-500 to-blue-500' },
                { icon: '★', label: 'Complete', color: 'from-blue-500 to-purple-500' }
              ].map((item, i) => (
                <div key={i} className="group text-center">
                  <div className={`w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-2xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 mb-3 cursor-pointer`}>
                    <span className="text-xl lg:text-2xl font-bold">{item.icon}</span>
                  </div>
                  <p className="text-purple-300 text-xs lg:text-sm font-medium">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Side — Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-3 lg:p-10 relative z-10 min-h-screen">
        <div className="w-100% max-w-xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-4 lg:p-6">
          <div className="text-center mb-3">
            <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-purple-200 text-xs">Sign in to continue your journey</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="group">
              <label htmlFor="email" className="block text-sm font-semibold text-purple-200 mb-2">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-5 py-3 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-purple-300 focus:ring-2 focus:ring-purple-400 focus:border-transparent focus:bg-white/15 transition-all duration-300 backdrop-blur-sm outline-none text-sm"
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="mt-2 text-xs text-red-400 flex items-center">
                  <svg className="w-4 h-4 mr-1.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  {errors.email}
                </p>
              )}
            </div>

            <div className="group">
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="password" className="block text-sm font-semibold text-purple-200">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => alert('Password reset feature coming soon!')}
                  className="text-xs text-purple-300 hover:text-purple-100 transition-colors duration-200 font-medium"
                >
                  Forgot Password?
                </button>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-5 py-3 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-purple-300 focus:ring-2 focus:ring-purple-400 focus:border-transparent focus:bg-white/15 transition-all duration-300 backdrop-blur-sm outline-none text-sm"
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="mt-2 text-xs text-red-400 flex items-center">
                  <svg className="w-4 h-4 mr-1.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  {errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white py-3 px-6 rounded-2xl font-bold text-sm shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group cursor-pointer mt-5"
            >
              <span className="relative z-10">Sign In</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </form>

          <div className="mt-6 text-center">
            <div className="flex items-center justify-center mb-5">
              <div className="flex-1 border-t border-white/20"></div>
              <span className="px-3 text-xs text-purple-300">or continue with</span>
              <div className="flex-1 border-t border-white/20"></div>
            </div>

            <div className="flex justify-center space-x-3 mb-5">
              {[
                { letter: 'G', name: 'Google' },
                { letter: 'f', name: 'Facebook' },
                { letter: 'in', name: 'LinkedIn' }
              ].map((social, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => alert(`${social.name} login coming soon!`)}
                  className="w-11 h-11 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 backdrop-blur-sm cursor-pointer text-sm font-semibold"
                >
                  {social.letter}
                </button>
              ))}
            </div>

            <p className="text-purple-200 text-xs">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => alert('Sign up feature coming soon!')}
                className="text-purple-300 font-semibold hover:text-white transition-colors duration-200 underline decoration-purple-400 underline-offset-4 cursor-pointer"
              >
                Sign up free
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;