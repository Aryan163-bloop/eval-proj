import { Link } from 'react-router-dom';
import { getPosterUrl, POSTER_SIZE } from '../services/movieApi';

export default function MovieCard({ movie, isFavorite, onToggleFavorite }) {
  const posterUrl = getPosterUrl(movie.poster_path, POSTER_SIZE.card);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : '—';
  const rating =
    typeof movie.vote_average === 'number' ? movie.vote_average.toFixed(1) : 'N/A';

  return (
    <div className="movie-card h-100">
      <div className="poster-wrap">
        {posterUrl ? (
          <img src={posterUrl} alt={`${movie.title} poster`} loading="lazy" />
        ) : (
          <div className="poster-fallback">
            <span>🎞️</span>
            <p>No poster available</p>
          </div>
        )}
        <span className="rating-badge">⭐ {rating}</span>
        <button
          type="button"
          className={'fav-toggle' + (isFavorite ? ' active' : '')}
          onClick={() => onToggleFavorite(movie)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>

      <div className="movie-card-body">
        <h3 className="movie-title" title={movie.title}>
          {movie.title}
        </h3>
        <p className="movie-year">{year}</p>
        <Link to={`/movie/${movie.id}`} className="btn btn-outline-accent btn-sm w-100">
          View Details
        </Link>
      </div>
    </div>
  );
}
