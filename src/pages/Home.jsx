import { useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar';
import MovieGrid from '../components/MovieGrid';
import GenreFilter from '../components/GenreFilter';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import {
  getPopularMovies,
  searchMovies,
  getGenres,
  getMoviesByGenre,
} from '../services/movieApi';

export default function Home({ isFavorite, onToggleFavorite }) {
  // --- State -------------------------------------------------------
  // movies: the list currently rendered in the grid (popular, search
  //   results, or genre results — whichever the user last triggered).
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [activeGenre, setActiveGenre] = useState('');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [heading, setHeading] = useState('Popular right now');

  // Load popular movies + the genre list once, on first mount.
  useEffect(() => {
    let cancelled = false;

    async function loadInitial() {
      setLoading(true);
      setError('');
      try {
        const [popular, genreList] = await Promise.all([
          getPopularMovies(),
          getGenres(),
        ]);
        if (!cancelled) {
          setMovies(popular);
          setGenres(genreList);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadInitial();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSearch(searchValue) {
    setQuery(searchValue);
    setActiveGenre('');

    // Empty search box: fall back to popular movies rather than showing
    // an empty grid.
    if (!searchValue.trim()) {
      setLoading(true);
      setError('');
      try {
        const popular = await getPopularMovies();
        setMovies(popular);
        setHeading('Popular right now');
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
      return;
    }

    setLoading(true);
    setError('');
    try {
      const results = await searchMovies(searchValue);
      setMovies(results);
      setHeading(`Results for "${searchValue}"`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleGenreChange(genreId) {
    setActiveGenre(genreId);
    setQuery('');

    if (!genreId) {
      setLoading(true);
      setError('');
      try {
        const popular = await getPopularMovies();
        setMovies(popular);
        setHeading('Popular right now');
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
      return;
    }

    setLoading(true);
    setError('');
    try {
      const results = await getMoviesByGenre(genreId);
      const genreName = genres.find((g) => String(g.id) === String(genreId))?.name;
      setMovies(results);
      setHeading(genreName ? `Genre: ${genreName}` : 'Filtered movies');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleRetry() {
    if (query) handleSearch(query);
    else if (activeGenre) handleGenreChange(activeGenre);
    else handleSearch('');
  }

  return (
    <div className="container py-4">
      <section className="hero text-center mb-4">
        <h1 className="hero-title">Find your next favorite movie</h1>
        <p className="hero-subtitle">
          Search thousands of titles, filter by genre, and build your own
          watchlist.
        </p>
        <SearchBar onSearch={handleSearch} initialValue={query} />
      </section>

      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-3">
        <h2 className="section-heading mb-0">{heading}</h2>
        <div style={{ minWidth: '220px' }}>
          <GenreFilter
            genres={genres}
            activeGenre={activeGenre}
            onChange={handleGenreChange}
          />
        </div>
      </div>

      {error && <ErrorMessage message={error} onRetry={handleRetry} />}

      {loading ? (
        <Loading />
      ) : (
        !error && (
          <MovieGrid
            movies={movies}
            isFavorite={isFavorite}
            onToggleFavorite={onToggleFavorite}
            emptyMessage="No movies matched your search. Try a different title."
          />
        )
      )}
    </div>
  );
}
