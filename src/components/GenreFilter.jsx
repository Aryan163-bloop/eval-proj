export default function GenreFilter({ genres, activeGenre, onChange }) {
  return (
    <div className="genre-filter">
      <label htmlFor="genreSelect" className="form-label small text-muted mb-1">
        Filter by genre
      </label>
      <select
        id="genreSelect"
        className="form-select"
        value={activeGenre}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">All genres</option>
        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>
    </div>
  );
}
