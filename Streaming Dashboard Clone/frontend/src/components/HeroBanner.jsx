import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Info } from 'lucide-react';

const HeroBanner = ({ movie }) => {
  if (!movie) return null;

  return (
    <section 
      data-testid="hero-banner" 
      className="relative h-[600px] flex items-center overflow-hidden"
      style={{
        background: `linear-gradient(135deg, rgba(254, 245, 240, 0.95) 0%, rgba(240, 244, 248, 0.9) 100%)`
      }}
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={movie.backdrop_path}
          alt={movie.title}
          className="w-full h-full object-cover opacity-20"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pink-50/90 via-purple-50/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl space-y-6 fade-in">
          <div className="inline-block px-4 py-1.5 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm font-semibold rounded-full">
            Featured
          </div>
          
          <h1 
            data-testid="hero-title"
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight"
          >
            {movie.title}
          </h1>
          
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                <span className="text-yellow-500 text-lg">★</span>
                <span data-testid="hero-rating" className="ml-1 font-semibold text-gray-700">
                  {movie.vote_average.toFixed(1)}
                </span>
              </div>
            </div>
            <span className="text-gray-400">•</span>
            <span data-testid="hero-release-date" className="text-gray-600 font-medium">
              {new Date(movie.release_date).getFullYear()}
            </span>
          </div>
          
          <p 
            data-testid="hero-overview"
            className="text-lg text-gray-600 leading-relaxed line-clamp-3"
          >
            {movie.overview}
          </p>
          
          <div className="flex gap-4 pt-4">
            <Link
              to={`/movie/${movie.id}`}
              data-testid="hero-play-button"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <Play size={20} fill="white" />
              Watch Now
            </Link>
            <Link
              to={`/movie/${movie.id}`}
              data-testid="hero-info-button"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/80 backdrop-blur-sm text-gray-700 font-semibold rounded-full border-2 border-gray-200 hover:border-purple-400 hover:bg-white transition-all duration-300"
            >
              <Info size={20} />
              More Info
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;