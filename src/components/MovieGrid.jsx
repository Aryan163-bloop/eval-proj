import MovieCard from './MovieCard';

export default function MovieGrid({ movies, isFavorite, onToggleFavorite, emptyMessage }) {
  if (movies.length === 0) {
    return (
      <div className="empty-state text-center py-5">
        <div className="empty-state-icon">🎬</div>
        <p className="mb-0">{emptyMessage || 'No movies to show.'}</p>
      </div>
    );
  }

  return (
    <div className="row g-4">
      {movies.map((movie) => (
        <div key={movie.id} className="col-6 col-md-4 col-lg-3">
          <MovieCard
            movie={movie}
            isFavorite={isFavorite(movie.id)}
            onToggleFavorite={onToggleFavorite}
          />
        </div>
      ))}
    </div>
  );
}
