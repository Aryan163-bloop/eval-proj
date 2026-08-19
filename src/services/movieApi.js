// movieApi.js
// -----------------------------------------------------------------------
// All communication with The Movie Database (TMDB) API lives in this one
// file. Components never call fetch() directly — they call the functions
// exported here. This keeps UI code focused on rendering, and means if we
// ever swap APIs, only this file needs to change.
// -----------------------------------------------------------------------

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Poster sizes TMDB supports. We centralize this so components don't
// hard-code image URLs.
export const POSTER_SIZE = {
  card: 'w342',
  detail: 'w500',
};

/**
 * Builds a full poster URL, or null if the movie has no poster.
 * Components should handle the null case (see MovieCard's fallback UI).
 */
export function getPosterUrl(posterPath, size = POSTER_SIZE.card) {
  if (!posterPath) return null;
  return `${IMAGE_BASE_URL}/${size}${posterPath}`;
}

/**
 * Internal helper: performs the fetch, attaches the API key, and turns
 * non-OK HTTP responses into thrown errors so callers can use try/catch.
 */
async function tmdbFetch(path, params = {}) {
  if (!API_KEY) {
    throw new Error(
      'Missing TMDB API key. Add VITE_TMDB_API_KEY to a .env file (see .env.example).'
    );
  }

  const url = new URL(`${BASE_URL}${path}`);
  url.searchParams.set('api_key', API_KEY);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  });

  let response;
  try {
    response = await fetch(url.toString());
  } catch (networkError) {
    // fetch() itself throws on network failure (offline, DNS, CORS, etc.)
    throw new Error('Network error. Please check your internet connection.');
  }

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Invalid TMDB API key. Check your .env configuration.');
    }
    if (response.status === 404) {
      throw new Error('The requested movie could not be found.');
    }
    throw new Error(`TMDB request failed (status ${response.status}).`);
  }

  return response.json();
}

/** Fetches the current trending/popular movies for the homepage. */
export async function getPopularMovies(page = 1) {
  const data = await tmdbFetch('/movie/popular', { page });
  return data.results ?? [];
}

/** Searches movies by title. Returns [] for empty/whitespace queries. */
export async function searchMovies(query, page = 1) {
  const trimmed = query.trim();
  if (!trimmed) return [];
  const data = await tmdbFetch('/search/movie', { query: trimmed, page });
  return data.results ?? [];
}

/** Fetches full details for a single movie by TMDB id. */
export async function getMovieDetails(movieId) {
  return tmdbFetch(`/movie/${movieId}`);
}

/** Fetches the official TMDB genre list, used to power the genre filter. */
export async function getGenres() {
  const data = await tmdbFetch('/genre/movie/list');
  return data.genres ?? [];
}

/** Fetches movies belonging to a specific genre id ("Discover" endpoint). */
export async function getMoviesByGenre(genreId, page = 1) {
  const data = await tmdbFetch('/discover/movie', {
    with_genres: genreId,
    page,
    sort_by: 'popularity.desc',
  });
  return data.results ?? [];
}
