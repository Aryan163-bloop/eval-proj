import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { getMovieDetails, getPosterUrl, POSTER_SIZE } from '../services/movieApi';

export default function MovieDetails({ isFavorite: checkIsFavorite, onToggleFavorite }) {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const favorited = movie ? checkIsFavorite(movie.id) : false;

  useEffect(() => {
    let cancelled = false;

    async function loadDetails() {
      setLoading(true);
      setError('');
      setMovie(null);
      try {
        const data = await getMovieDetails(id);
        if (!cancelled) setMovie(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDetails();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container py-4">
        <Loading label="Loading movie details…" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-4">
        <ErrorMessage message={error} />
        <Link to="/" className="btn btn-outline-accent mt-3">
          ← Back to movies
        </Link>
      </div>
    );
  }

  if (!movie) return null;

  const posterUrl = getPosterUrl(movie.poster_path, POSTER_SIZE.detail);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : 'Unknown';
  const rating =
    typeof movie.vote_average === 'number' ? movie.vote_average.toFixed(1) : 'N/A';
  const genreNames = movie.genres?.length
    ? movie.genres.map((g) => g.name).join(', ')
    : 'Not available';
  const language = movie.original_language
    ? movie.original_language.toUpperCase()
    : 'N/A';

  return (
    <div className="container py-4">
      <Link to="/" className="btn btn-outline-accent btn-sm mb-4">
        ← Back to movies
      </Link>

      <div className="row g-4">
        <div className="col-12 col-md-4">
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={`${movie.title} poster`}
              className="img-fluid rounded detail-poster"
            />
          ) : (
            <div className="poster-fallback detail-poster">
              <span>🎞️</span>
              <p>No poster available</p>
            </div>
          )}
        </div>

        <div className="col-12 col-md-8">
          <div className="d-flex justify-content-between align-items-start gap-3">
            <h1 className="detail-title">{movie.title}</h1>
            <button
              type="button"
              className={'fav-toggle static' + (favorited ? ' active' : '')}
              onClick={() =>
                onToggleFavorite({
                  id: movie.id,
                  title: movie.title,
                  poster_path: movie.poster_path,
                  release_date: movie.release_date,
                  vote_average: movie.vote_average,
                })
              }
              aria-pressed={favorited}
            >
              {favorited ? '♥ Favorited' : '♡ Add to Favorites'}
            </button>
          </div>

          <p className="text-muted mb-3">
            {year} &bull; ⭐ {rating} &bull; {language}
          </p>

          <p className="movie-overview">
            {movie.overview || 'No overview available for this title.'}
          </p>

          <dl className="detail-meta row">
            <dt className="col-4 col-sm-3">Genres</dt>
            <dd className="col-8 col-sm-9">{genreNames}</dd>

            <dt className="col-4 col-sm-3">Popularity</dt>
            <dd className="col-8 col-sm-9">
              {movie.popularity ? movie.popularity.toFixed(0) : 'N/A'}
            </dd>

            <dt className="col-4 col-sm-3">Status</dt>
            <dd className="col-8 col-sm-9">{movie.status || 'N/A'}</dd>
          </dl>
        </div>
      </div>
    </div>
  );
}
