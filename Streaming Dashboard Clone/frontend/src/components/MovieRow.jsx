import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const MovieRow = ({ title, movies }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -600 : 600;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section data-testid="movie-row" className="py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 
            data-testid="movie-row-title"
            className="text-3xl font-bold text-gray-900"
          >
            {title}
          </h2>
          <div className="flex gap-2">
            <button
              data-testid="scroll-left-button"
              onClick={() => scroll('left')}
              className="p-2 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 hover:bg-white hover:scale-110 transition-all duration-300 shadow-md"
            >
              <ChevronLeft size={20} className="text-gray-700" />
            </button>
            <button
              data-testid="scroll-right-button"
              onClick={() => scroll('right')}
              className="p-2 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 hover:bg-white hover:scale-110 transition-all duration-300 shadow-md"
            >
              <ChevronRight size={20} className="text-gray-700" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          data-testid="movie-scroll-container"
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {movies.map((movie) => (
            <Link
              key={movie.id}
              to={`/movie/${movie.id}`}
              data-testid={`movie-card-${movie.id}`}
              className="group flex-shrink-0 w-[200px] md:w-[240px]"
              style={{ scrollSnapAlign: 'start' }}
            >
              <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover-lift">
                <div className="aspect-[2/3] overflow-hidden">
                  <img
                    src={movie.poster_path}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 
                      data-testid={`movie-title-${movie.id}`}
                      className="font-bold text-lg mb-2 line-clamp-2"
                    >
                      {movie.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <Star size={16} fill="#fbbf24" className="text-yellow-400" />
                      <span data-testid={`movie-rating-${movie.id}`} className="text-sm font-semibold">
                        {movie.vote_average.toFixed(1)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MovieRow;