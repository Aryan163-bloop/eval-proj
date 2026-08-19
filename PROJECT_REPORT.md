# Project Report — Movie Explorer

## Abstract
Movie Explorer is a responsive, client-side web application that allows users to discover, search, and filter movies, view detailed information about a selected title, and maintain a personal list of favorite movies that persists across browser sessions. The application is built using React.js (with Vite as the build tool), Bootstrap for responsive layout, and the TMDB (The Movie Database) public REST API as its data source. Favorites are stored using the browser's `localStorage`, removing the need for a backend server or database. The project was developed as the capstone deliverable for an 8-week Web Development training course covering HTML, CSS, Bootstrap, JavaScript, and React.

## Introduction
Movie discovery platforms are a familiar and relatable domain for demonstrating full front-end web development skills: they combine UI layout, user interaction, external API consumption, asynchronous data handling, and client-side data persistence in one cohesive application. Movie Explorer was chosen as a project subject for exactly this reason — it is complex enough to exercise every topic covered in the course, while remaining scoped tightly enough to be fully understood and explained by a single student.

## Problem Statement
Casual moviegoers often want a simple way to search for a film, see its rating and details, and keep a personal shortlist of movies to watch — without needing to sign up for a heavyweight streaming platform account. Movie Explorer addresses this by providing a lightweight, browser-based tool for search, discovery, and personal list-keeping.

## Objectives
- Build a responsive single-page application for discovering and searching movies.
- Integrate a third-party REST API (TMDB) for live movie data.
- Allow filtering movies by genre.
- Allow users to maintain a favorites list that persists across sessions using `localStorage`.
- Demonstrate correct use of React component architecture, state management, and event handling.
- Produce a clean, well-documented, presentation-ready codebase suitable for academic evaluation.

## Technologies Used
- **React.js** — component-based UI library
- **Vite** — fast development server and build tool
- **JavaScript (ES6+)** — application logic
- **Bootstrap 5** — responsive grid and base UI components
- **Custom CSS** — theme, cards, and states not covered by Bootstrap defaults
- **React Router v6** — client-side routing between Home, Favorites, and Movie Details
- **TMDB REST API** — movie data source
- **Browser localStorage** — client-side persistence for favorites

## System Requirements
- **Software:** Node.js v18+, a modern web browser, a code editor (e.g. VS Code)
- **Hardware:** Any standard laptop/desktop capable of running Node.js
- **Network:** Internet connection (required for TMDB API calls)

## Methodology
Development followed an incremental, component-first approach:
1. Defined the folder structure and separated concerns (components / pages / services / hooks) before writing feature code.
2. Built the API service layer (`movieApi.js`) first and tested it independently of the UI.
3. Built presentational components (`MovieCard`, `MovieGrid`, `Loading`, `ErrorMessage`) with mock/sample data.
4. Wired components together into pages (`Home`, `Favorites`, `MovieDetails`), introducing state and API calls.
5. Added routing, the favorites persistence hook, and finally the responsive theme/styling pass.
6. Performed a self-review pass to check for missing imports, unhandled edge cases, and responsive-layout issues.

## Functional Requirements
- Users can view a list of currently popular movies on load.
- Users can search for movies by title.
- Users can filter the displayed movies by genre.
- Users can view full details of a selected movie.
- Users can add or remove a movie from their favorites list.
- Favorites persist after a page refresh.
- The system displays loading and error states appropriately.

## Non-Functional Requirements
- **Usability:** Clear navigation, readable typography, consistent visual language.
- **Performance:** Lightweight bundle (no unnecessary libraries); images lazy-loaded.
- **Responsiveness:** Layout adapts cleanly across mobile, tablet, and desktop breakpoints.
- **Maintainability:** Modular component structure with a single, centralized API layer.
- **Reliability:** Graceful handling of network errors, missing data fields, and invalid input.

## System Architecture
The application is a single-page application (SPA) with three logical layers:
1. **Presentation layer** — reusable React components (`components/`) and route-level pages (`pages/`).
2. **Application/state layer** — React hooks (`useState`, `useEffect`) and the custom `useFavorites` hook, coordinating data between components.
3. **Data layer** — `services/movieApi.js`, the single point of contact with the external TMDB REST API, plus the browser's `localStorage` for favorites persistence.

Data flows one directional: user interaction → event handler → state update (and/or API call) → re-render. There is no backend server; the browser communicates directly with TMDB over HTTPS.

## Module Description
| Module | Responsibility |
|---|---|
| `services/movieApi.js` | All TMDB API calls: popular movies, search, genres, discover-by-genre, movie details |
| `hooks/useFavorites.js` | Favorites state + localStorage persistence |
| `components/Navbar.jsx` | App branding, navigation links, favorites count badge |
| `components/SearchBar.jsx` | Controlled search input and submit handling |
| `components/MovieCard.jsx` | Displays one movie's poster, rating, title, favorite toggle |
| `components/MovieGrid.jsx` | Renders a responsive grid of `MovieCard`s, handles empty state |
| `components/GenreFilter.jsx` | Genre dropdown filter |
| `components/Loading.jsx` / `ErrorMessage.jsx` | Shared loading/error UI |
| `pages/Home.jsx` | Owns search/genre/loading/error state; composes search, filter, and grid |
| `pages/Favorites.jsx` | Displays the user's saved favorite movies |
| `pages/MovieDetails.jsx` | Fetches and displays full details for one movie |

## Implementation
The application was implemented using functional React components exclusively, with hooks (`useState`, `useEffect`) for state and lifecycle management — no class components were used, consistent with modern React practice and the course's React fundamentals module. All TMDB API interaction is isolated inside `movieApi.js`, keeping components free of fetch/error-handling boilerplate. Bootstrap's grid system (`row`/`col-*`) drives the responsive movie grid, while a small custom CSS theme layer provides the application's distinct dark, cinema-inspired visual identity (color palette, typography, card treatment).

## Testing
Testing was performed manually during development:
- Verified search behavior with valid titles, empty input, and titles with no matches.
- Verified genre filtering against multiple genres.
- Verified favorites persist correctly after a full page refresh.
- Verified the UI handles a movie with a missing poster gracefully.
- Verified an invalid movie ID in the URL shows an error state rather than crashing.
- Verified layout responsiveness at mobile, tablet, and desktop widths using browser dev tools.

*Automated unit/integration tests were not implemented, as this was outside the scope of the 8-week course curriculum.*

## Results
The final application successfully implements all required features: search, genre filtering, movie details, and a persistent favorites list, within a responsive, Bootstrap-based UI. It runs entirely client-side against the live TMDB API once a valid API key is configured locally.

## Limitations
- Requires an active internet connection and a valid TMDB API key to function; there is no offline mode beyond already-cached favorites data.
- No user accounts — favorites are local to a single browser and are not synced across devices.
- No pagination for search or popular-movie results in the base implementation (listed as a future improvement).
- Not covered by automated tests.

## Future Scope
- Add pagination / infinite scroll for browsing large result sets.
- Add sort options (by rating, by release date).
- Add a light/dark theme toggle.
- Add a "recently viewed" section using localStorage.
- Optionally sync favorites to a backend/user account if the project were extended beyond course scope.

## Conclusion
Movie Explorer successfully demonstrates the practical application of HTML, CSS, Bootstrap, JavaScript, and React — including component architecture, state management, event handling, REST API integration, asynchronous JavaScript, and browser-based persistence — within a scope appropriate for an 8-week academic web development course. The modular structure keeps the codebase understandable and easy to explain, while the feature set (search, filtering, details, favorites) reflects a realistic, complete front-end application.
