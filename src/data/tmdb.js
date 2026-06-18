const API_KEY = import.meta.env.VITE_TMDB_KEY;

export const requests = {
  trending: `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`,
  topRated: `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`,
  action: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=28`,
};

export const IMG = "https://image.tmdb.org/t/p/w500";