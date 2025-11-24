const apiKey = process.env.MOVIE_API_KEY;
const apiBaseUrl = 'http://api.themoviedb.org/3';
const imageBaseUrl = 'http://image.tmdb.org/t/p/w300';

export const TMDB = {
  API_KEY: apiKey,
  API_BASE_URL: apiBaseUrl,
  IMAGE_BASE_URL: imageBaseUrl,
  GET_NOW_PLAYING_URL: `${apiBaseUrl}/movie/now_playing?api_key=${apiKey}`,
  thisMovieUrl: (movieId: string) => {
    return `${apiBaseUrl}/movie/${movieId}?api_key=${apiKey}`;
  },
  searchMovieUrl: (category: string, userSearchTerm: string) => {
    return `${apiBaseUrl}/search/${category}?query=${userSearchTerm}&api_key=${apiKey}`;
  },
};
