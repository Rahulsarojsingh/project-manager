import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Solutions from '../components/Solutions';
import Benefits from '../components/Benefits';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-lg z-50 border-b border-gray-100 px-6 md:px-12 py-5 flex justify-between items-center transition-all duration-300 shadow-sm">
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-blue-200">
            <span className="text-white font-black text-2xl leading-none">P</span>
          </div>
          <span className="text-xl md:text-2xl font-black text-gray-900 tracking-tighter">ProjectManager</span>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6">
          {isAuthenticated ? (
            <Link
              to="/home"
              className="bg-[#2ecc71] text-white px-8 py-3 rounded-2xl font-black hover:bg-[#27ae60] transition-all shadow-xl shadow-green-100 hover:-translate-y-0.5 active:translate-y-0"
            >
              Go to Dashboard
            </Link>
          ) : (
            <Link
              to="/login"
              className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 hover:-translate-y-0.5 active:translate-y-0"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-gray-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-4 md:hidden animate-fade-in shadow-xl">
            {isAuthenticated ? (
              <Link
                to="/home"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full bg-blue-600 text-white px-6 py-3 rounded-xl font-bold text-center hover:bg-blue-700 transition"
              >
                Go to Dashboard
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full bg-blue-600 text-white px-6 py-3 rounded-xl font-bold text-center hover:bg-blue-700 transition"
              >
                Login
              </Link>
            )}
          </div>
        )}
      </nav>

      <main>
        <Hero />
        <Solutions />
        <Features />
        <Benefits />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default LandingPage;
