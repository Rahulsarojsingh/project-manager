import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, Key, ArrowRight } from 'lucide-react';

const LoginSignup = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const { login } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isLogin) {
        const response = await api.post('/auth/login', { email, password });
        login(response.data.access_token, { id: response.data.user_id, email: response.data.email });
      } else {
        if (!showOtp) {
          await api.post('/auth/verify-email', { email });
          setShowOtp(true);
        } else {
          const response = await api.post('/auth/verify-otp', { email, otp, password });
          login(response.data.access_token, { id: response.data.user_id, email: response.data.email });
        }
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#255294] overflow-x-hidden">
      {/* Left Sidebar - Decorative (Desktop Only) */}
      <div className="hidden lg:flex lg:w-[450px] flex-col items-center justify-center p-12 bg-[#255294] flex-shrink-0">
        {/* Logo Card */}
        <div className="mb-12 bg-white p-6 rounded-2xl shadow-2xl w-full max-w-[300px] transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#1b4382] to-[#2ecc71] rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.18l6.9 3.45L12 11.09 5.1 7.63 12 4.18zM4 8.82l7 3.5v7.36l-7-3.5V8.82zm9 10.86v-7.36l7-3.5v7.36l-7 3.5z"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-[#1b4382] leading-none tracking-tight">buildcontrol</span>
              <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest mt-1">Your Construction - Your Control</span>
            </div>
          </div>
        </div>

        {/* Feature Illustration Card */}
        <div className="bg-[#fff9e6] rounded-[40px] p-8 w-full max-w-[320px] shadow-2xl relative overflow-hidden group">
          <div className="relative z-10 space-y-8">
            <div className="bg-white rounded-3xl p-3 shadow-inner transform group-hover:rotate-1 transition-transform duration-500">
              <img 
                src="https://img.freepik.com/free-vector/data-access-concept-illustration_114360-4990.jpg" 
                alt="Data Security" 
                className="w-full h-auto rounded-2xl mix-blend-multiply"
              />
            </div>
            <p className="text-[#1b4382] font-black text-center text-xl leading-tight px-2 drop-shadow-sm">
              Enhanced with Reliable cloud storage, Data safety and privacy
            </p>
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#ffeeba] rounded-full opacity-30 blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white rounded-full opacity-20 blur-3xl"></div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 bg-white lg:rounded-l-[100px] flex items-center justify-center px-6 md:px-16 py-12 shadow-inner">
        <div className="w-full max-w-[440px] animate-fade-in">
          <div className="mb-16">
            <h2 className="text-5xl md:text-6xl font-black text-[#255294] mb-4 tracking-tighter">Sign in</h2>
            <div className="h-2 w-20 bg-[#2ecc71] rounded-full shadow-sm"></div>
          </div>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-5 rounded-2xl mb-10 text-sm shadow-sm animate-shake">
              <span className="font-extrabold mr-2">ERROR</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-12">
            {/* Email Field */}
            <div className="relative group">
              <label className="absolute -top-3.5 left-8 px-2 bg-white text-[#255294] text-[11px] font-black z-20 tracking-widest uppercase transition-all group-focus-within:scale-110 origin-left">
                Enter Email Address
              </label>
              <div className="flex items-stretch shadow-sm hover:shadow-md transition-shadow duration-300 rounded-2xl overflow-hidden">
                <div className="w-[72px] flex items-center justify-center bg-gray-50 border-2 border-r-0 border-gray-100 text-gray-400 group-focus-within:text-[#255294] transition-colors">
                  <Mail size={28} />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 h-[72px] px-6 border-2 border-[#255294] rounded-r-2xl text-xl font-bold text-gray-800 focus:ring-8 focus:ring-blue-50/50 outline-none transition-all placeholder:text-gray-200"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            {/* OTP Field (Sign up only) */}
            {(!isLogin && showOtp) && (
              <div className="relative group animate-slide-up">
                <label className="absolute -top-3.5 left-8 px-2 bg-white text-[#255294] text-[11px] font-black z-20 tracking-widest uppercase">
                  Verification Code
                </label>
                <div className="flex items-stretch rounded-2xl overflow-hidden">
                  <div className="w-[72px] flex items-center justify-center bg-gray-50 border-2 border-r-0 border-gray-100 text-gray-400">
                    <Key size={28} />
                  </div>
                  <input
                    type="text"
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="flex-1 h-[72px] px-6 border-2 border-[#255294] rounded-r-2xl text-xl font-bold text-gray-800 focus:ring-8 focus:ring-blue-50/50 outline-none"
                    placeholder="Enter 6-digit OTP"
                  />
                </div>
              </div>
            )}

            {/* Password Field */}
            {(isLogin || showOtp) && (
              <div className="relative group animate-slide-up">
                <div className="flex justify-between items-center absolute -top-3.5 left-8 right-8 z-20">
                  <label className="px-2 bg-white text-[#255294] text-[11px] font-black tracking-widest uppercase origin-left transition-all group-focus-within:scale-110">
                    Password
                  </label>
                  {isLogin && (
                    <button type="button" className="bg-white px-2 text-[10px] font-black text-blue-600 hover:text-[#2ecc71] transition-colors uppercase tracking-tighter">
                      Forgot?
                    </button>
                  )}
                </div>
                <div className="flex items-stretch shadow-sm hover:shadow-md transition-shadow duration-300 rounded-2xl overflow-hidden">
                  <div className="w-[72px] flex items-center justify-center bg-gray-50 border-2 border-r-0 border-gray-100 text-gray-400 group-focus-within:text-[#255294] transition-colors">
                    <Lock size={28} />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="flex-1 h-[72px] px-6 border-2 border-[#255294] rounded-r-2xl text-xl font-bold text-gray-800 focus:ring-8 focus:ring-blue-50/50 outline-none transition-all placeholder:text-gray-200"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            )}

            <div className="pt-6">
              <button
                type="submit"
                disabled={loading}
                className="w-full h-[72px] bg-[#255294] hover:bg-[#1b4382] text-white rounded-2xl text-2xl font-black shadow-2xl shadow-[#255294]/30 transition-all active:scale-[0.97] hover:-translate-y-1 disabled:opacity-50 flex items-center justify-center"
              >
                {loading ? (
                  <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <span>{isLogin ? 'Sign In' : (showOtp ? 'Create Account' : 'Send OTP')}</span>
                )}
              </button>
            </div>
          </form>

          <div className="mt-16 text-center">
            <div className="inline-flex items-center px-6 py-3 bg-gray-50 rounded-2xl border border-gray-100 shadow-sm">
              <span className="text-gray-500 font-bold text-sm">{isLogin ? "Don't have an account?" : "Already have an account?"}</span>
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setShowOtp(false);
                  setError('');
                }}
                className="ml-3 text-[#2ecc71] font-black hover:underline uppercase tracking-widest text-sm"
              >
                {isLogin ? 'Sign up' : 'Login'}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Header Logo */}
        <div className="lg:hidden absolute top-8 left-0 right-0 flex justify-center">
          <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-2xl shadow-xl border border-gray-100">
            <div className="w-8 h-8 bg-gradient-to-br from-[#1b4382] to-[#2ecc71] rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-black">BC</span>
            </div>
            <span className="font-black text-[#1b4382] text-lg tracking-tighter uppercase">buildcontrol</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
