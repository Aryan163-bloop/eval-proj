import { useState } from 'react';

// Controlled input. We deliberately only trigger a search on submit
// (button click / Enter key) rather than on every keystroke — this
// avoids flooding the API with requests while the user is still typing.
export default function SearchBar({ onSearch, initialValue = '' }) {
  const [value, setValue] = useState(initialValue);

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(value);
  }

  function handleClear() {
    setValue('');
    onSearch('');
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit} role="search">
      <div className="input-group input-group-lg">
        <span className="input-group-text search-icon">🔍</span>
        <input
          type="text"
          className="form-control"
          placeholder="Search for a movie title…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="Search for a movie"
        />
        {value && (
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={handleClear}
          >
            Clear
          </button>
        )}
        <button type="submit" className="btn btn-accent px-4">
          Search
        </button>
      </div>
    </form>
  );
}
