import { useEffect, useState } from 'react';

// -----------------------------------------------------------------------
// useFavorites
// A small custom hook that keeps the "favorite movies" list in sync with
// localStorage, so favorites survive a page refresh. We store lightweight
// movie objects (not full details) — just enough to render a card.
// -----------------------------------------------------------------------

const STORAGE_KEY = 'movieExplorer.favorites';

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    // Corrupted localStorage data shouldn't crash the app.
    console.warn('Could not read favorites from localStorage:', err);
    return [];
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState(loadFavorites);

  // Persist to localStorage any time the favorites list changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (err) {
      console.warn('Could not save favorites to localStorage:', err);
    }
  }, [favorites]);

  function isFavorite(movieId) {
    return favorites.some((m) => m.id === movieId);
  }

  function addFavorite(movie) {
    setFavorites((prev) =>
      prev.some((m) => m.id === movie.id) ? prev : [...prev, movie]
    );
  }

  function removeFavorite(movieId) {
    setFavorites((prev) => prev.filter((m) => m.id !== movieId));
  }

  function toggleFavorite(movie) {
    isFavorite(movie.id) ? removeFavorite(movie.id) : addFavorite(movie);
  }

  return { favorites, isFavorite, addFavorite, removeFavorite, toggleFavorite };
}
