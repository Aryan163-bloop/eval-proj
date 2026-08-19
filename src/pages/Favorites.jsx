import MovieGrid from '../components/MovieGrid';

export default function Favorites({ favorites, isFavorite, onToggleFavorite }) {
  return (
    <div className="container py-4">
      <h1 className="section-heading mb-4">Your Favorites</h1>
      <MovieGrid
        movies={favorites}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
        emptyMessage="You haven't added any favorites yet. Tap the ♡ on a movie card to save it here."
      />
    </div>
  );
}
