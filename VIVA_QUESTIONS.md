# Viva Questions & Answers — Movie Explorer

### React fundamentals & components

**1. Why did you break the UI into components like `MovieCard`, `MovieGrid`, `Navbar` instead of writing everything in one file?**
Each component has a single responsibility (e.g. `MovieCard` only renders one movie). This makes the code reusable, easier to test/debug, and easier to explain — a change to how a card looks only touches `MovieCard.jsx`.

**2. What are props, and give an example from this project.**
Props are read-only data passed from a parent component to a child. Example: `Home.jsx` passes `movies`, `isFavorite`, and `onToggleFavorite` to `MovieGrid`, which passes each individual `movie` down to `MovieCard`.

**3. Why does `MovieCard` receive `isFavorite` as a boolean and `onToggleFavorite` as a function, rather than managing favorites itself?**
Favorites data belongs to the whole app (Navbar's badge count, the Favorites page, and every card all need it), so it's "lifted up" to `App.jsx` via the `useFavorites` hook and passed down. `MovieCard` stays a "dumb" presentational component.

**4. What is a custom hook? Why did you create `useFavorites`?**
A custom hook is a JavaScript function (starting with `use`) that can call other hooks (`useState`, `useEffect`) and be reused across components. `useFavorites` bundles the favorites array, its localStorage sync logic, and helper functions (`addFavorite`, `removeFavorite`, `isFavorite`) into one reusable unit instead of duplicating that logic in every component that needs favorites.

---

### State management

**5. List the pieces of state used in the `Home` page and explain why each exists.**
`movies` (currently displayed results), `genres` (dropdown options), `activeGenre` (currently selected filter), `query` (current search text), `loading` (show spinner), `error` (show error banner), `heading` (dynamic section title). Each maps directly to something the UI needs to render conditionally.

**6. Why is `favorites` state stored in `App.jsx` and not in `Home.jsx`?**
Because more than one page/component needs it — `Navbar` shows the count, `Favorites` page lists them, and `MovieDetails` needs to know if the current movie is already favorited. Placing it at the closest common ancestor (`App`) avoids prop-drilling duplicate state.

**7. What happens when `setMovies()` is called? Why doesn't the DOM update instantly inside the same function?**
`setMovies()` schedules a re-render; React batches state updates and re-renders asynchronously, not synchronously inside the same function call. That's why we don't rely on reading updated state immediately after calling a setter.

**8. Why do we use functional updates like `setFavorites((prev) => ...)` instead of `setFavorites(favorites.filter(...))`?**
The functional form guarantees we operate on the latest state value, avoiding bugs from stale closures — especially important since `favorites` could change between renders.

---

### useState / useEffect

**9. Why does the `useEffect` in `Home.jsx` have an empty dependency array `[]` for loading initial data?**
An empty array means the effect runs only once, after the component's first render — exactly what we want for a one-time initial data fetch (popular movies + genres).

**10. Why does `MovieDetails.jsx`'s `useEffect` depend on `[id]`?**
Because the effect must re-run whenever the route parameter (`id`) changes — e.g. navigating from one movie's details straight to another's — so the correct movie's data is fetched each time.

**11. What is the `cancelled` flag inside the `useEffect` functions for?**
It prevents a "state update on an unmounted component" bug: if the user navigates away before the fetch resolves, the cleanup function sets `cancelled = true`, so the `.then`/`await` code skips calling `setState` on a component that no longer exists.

**12. Why is data fetching done inside `useEffect` and not directly in the component body?**
Fetching directly during render would cause an infinite loop (fetch → setState → re-render → fetch again...) and is a side effect, which React's rules say must live inside `useEffect` (or an event handler), not the render function itself.

---

### API requests & async JavaScript

**13. Walk through what happens, step by step, when a user searches for a movie.**
`SearchBar` calls `onSearch(value)` on submit → `Home.handleSearch` sets `loading = true`, calls `searchMovies(value)` from `movieApi.js` → that function builds a URL with the query and API key, `await fetch()`s it, checks `response.ok`, and returns parsed JSON `results` → `Home` calls `setMovies(results)` and `setLoading(false)`.

**14. Why is all API logic centralized in `movieApi.js` instead of calling `fetch` directly inside components?**
Separation of concerns: components focus on rendering; `movieApi.js` focuses on "how to talk to TMDB." If TMDB's URL structure changes, only one file needs editing, and it's easier to unit-test or swap APIs later.

**15. Why do we use `async`/`await` instead of `.then()` chains?**
`async`/`await` reads like synchronous code, which is easier for team members (and a viva panel) to follow, and it works cleanly with `try/catch` for error handling.

**16. What does `response.ok` check, and why do we throw an error when it's `false`?**
`fetch()` does **not** reject the promise for HTTP error statuses like 404 or 401 — only for network failures. Checking `response.ok` (true only for 2xx statuses) lets us manually throw an `Error`, which our `try/catch` blocks in the pages can then catch and show via `ErrorMessage`.

**17. Why did you avoid calling the search API on every keystroke?**
Firing a network request per keystroke wastes API quota and creates race conditions (an older, slower request could resolve after a newer one and overwrite fresher results). We use a controlled input with a submit button so a search only fires when the user explicitly submits.

---

### localStorage

**18. How does `useFavorites` keep favorites in sync with localStorage?**
On initial load, `useState(loadFavorites)` reads and parses whatever is in `localStorage["movieExplorer.favorites"]`. A `useEffect` that depends on `[favorites]` then writes the current array back to `localStorage` (as a JSON string) every time it changes.

**19. What would happen if `localStorage` contained corrupted/invalid JSON, and how did you handle it?**
`JSON.parse()` would throw. `loadFavorites()` wraps that in a `try/catch` and falls back to an empty array (`[]`) instead of crashing the whole app.

**20. Why do we store only lightweight movie objects (`id`, `title`, `poster_path`, etc.) in favorites instead of the full TMDB details object?**
Keeping favorites small is enough to render a `MovieCard`, keeps `localStorage` usage minimal, and avoids storing possibly-stale detailed data that could grow large across many favorites.

---

### Bootstrap & responsive design

**21. How does the movie grid become responsive without writing custom media queries?**
By using Bootstrap's grid classes on each card wrapper: `col-6 col-md-4 col-lg-3` — meaning 2 cards per row on mobile, 3 on tablets, 4 on desktop, automatically, because Bootstrap's grid is based on `flexbox` and breakpoints.

**22. Where did you need custom CSS beyond Bootstrap, and why?**
For the dark cinematic theme (custom color variables), the poster fallback state, the circular favorite/rating badges, and the "film-strip" divider — Bootstrap's default components don't provide these visual treatments out of the box.

---

### Event handling & conditional rendering

**23. How is the search form submission handled, and why call `e.preventDefault()`?**
`SearchBar`'s `<form onSubmit={handleSubmit}>` calls `e.preventDefault()` to stop the browser's default full-page reload/navigation behavior on form submission, letting React handle the search via JavaScript instead.

**24. Give an example of conditional rendering in this project.**
In `MovieGrid.jsx`: `if (movies.length === 0) return <empty state>` — otherwise it renders the grid. Similarly, `MovieCard` conditionally renders either the poster `<img>` or a fallback block depending on whether `poster_path` exists.

---

### Error handling

**25. What are the different failure cases your app handles, and how?**
- Missing/invalid API key → caught in `movieApi.js`, thrown as a clear error message.
- Network failure → `fetch()`'s own rejection is caught and rethrown as a friendly message.
- No search results → `MovieGrid` shows an empty-state message instead of a blank area.
- Missing poster → `MovieCard`/`MovieDetails` render a fallback placeholder instead of a broken `<img>`.
- Invalid movie ID in the URL → TMDB returns 404, which `movieApi.js` turns into "movie could not be found," shown via `ErrorMessage` on the details page.
