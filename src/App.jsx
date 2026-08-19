import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import MovieDetails from './pages/MovieDetails';
import { useFavorites } from './hooks/useFavorites';

export default function App() {
  // Favorites state lives here (top of the tree) because both the Navbar
  // badge count and multiple pages need it. Everything else stays local
  // to the page that owns it.
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  return (
    <>
      <Navbar favoritesCount={favorites.length} />
      <main>
        <Routes>
          <Route
            path="/"
            element={<Home isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
          />
          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/movie/:id"
            element={
              <MovieDetails
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
        </Routes>
      </main>
      <footer className="app-footer text-center py-4">
        <div className="film-strip" aria-hidden="true" />
        <p className="mb-0 mt-3 text-muted small">
          Movie Explorer — B.Tech academic project. Movie data courtesy of TMDB.
        </p>
      </footer>
    </>
  );
}
