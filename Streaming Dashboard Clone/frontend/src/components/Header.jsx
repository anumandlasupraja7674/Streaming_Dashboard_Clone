import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Film, Search, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header 
      data-testid="main-header" 
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/70 border-b border-gray-200/50"
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            data-testid="logo-link"
            className="flex items-center gap-2 group"
          >
            <div className="bg-gradient-to-br from-pink-400 to-purple-500 p-2 rounded-xl group-hover:scale-110 transition-transform duration-300">
              <Film size={24} className="text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              CineStream
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              data-testid="nav-home"
              className={`font-medium transition-colors duration-200 ${
                location.pathname === '/' 
                  ? 'text-purple-600' 
                  : 'text-gray-600 hover:text-purple-500'
              }`}
            >
              Home
            </Link>
            <button 
              data-testid="nav-movies"
              className="font-medium text-gray-600 hover:text-purple-500 transition-colors duration-200"
            >
              Movies
            </button>
            <button 
              data-testid="nav-trending"
              className="font-medium text-gray-600 hover:text-purple-500 transition-colors duration-200"
            >
              Trending
            </button>
            <button 
              data-testid="search-button"
              className="p-2 rounded-lg hover:bg-purple-50 transition-colors duration-200"
            >
              <Search size={20} className="text-gray-600" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            data-testid="mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-purple-50 transition-colors duration-200"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div data-testid="mobile-menu" className="md:hidden mt-4 pb-4 space-y-3">
            <Link 
              to="/" 
              data-testid="mobile-nav-home"
              className="block py-2 px-4 rounded-lg hover:bg-purple-50 transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <button className="block w-full text-left py-2 px-4 rounded-lg hover:bg-purple-50 transition-colors duration-200">
              Movies
            </button>
            <button className="block w-full text-left py-2 px-4 rounded-lg hover:bg-purple-50 transition-colors duration-200">
              Trending
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;