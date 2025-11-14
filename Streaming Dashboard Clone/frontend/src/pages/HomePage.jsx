import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import MovieRow from '@/components/MovieRow';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HomePage = () => {
  const [popularMovies, setPopularMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const [popularRes, trendingRes, topRatedRes] = await Promise.all([
          axios.get(`${API}/movies/popular`),
          axios.get(`${API}/movies/trending`),
          axios.get(`${API}/movies/top-rated`)
        ]);

        setPopularMovies(popularRes.data.results);
        setTrendingMovies(trendingRes.data.results);
        setTopRatedMovies(topRatedRes.data.results);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching movies:', error);
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return (
      <div data-testid="loading-container" className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-600 font-medium">Loading amazing movies...</p>
        </div>
      </div>
    );
  }

  return (
    <div data-testid="home-page" className="min-h-screen">
      <Header />
      <main className="pt-20">
        <HeroBanner movie={popularMovies[0]} />
        <div className="space-y-4">
          <MovieRow title="Popular Movies" movies={popularMovies} />
          <MovieRow title="Trending Now" movies={trendingMovies} />
          <MovieRow title="Top Rated" movies={topRatedMovies} />
        </div>
      </main>
      
      {/* Footer */}
      <footer data-testid="footer" className="mt-20 py-12 bg-white/50 backdrop-blur-sm border-t border-gray-200">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600 font-medium">
            Built with ❤️ using React & FastAPI
          </p>
          <p className="text-sm text-gray-500 mt-2">
            © 2025 CineStream. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;