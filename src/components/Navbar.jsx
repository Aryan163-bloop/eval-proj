import { NavLink } from 'react-router-dom';

export default function Navbar({ favoritesCount }) {
  return (
    <>
      <nav className="navbar navbar-expand-md app-navbar sticky-top">
        <div className="container">
          <NavLink to="/" className="navbar-brand app-brand">
            <span className="brand-mark">🎬</span> Movie Explorer
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navContent"
            aria-controls="navContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navContent">
            <ul className="navbar-nav ms-auto align-items-md-center gap-md-2">
              <li className="nav-item">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    'nav-link' + (isActive ? ' active' : '')
                  }
                >
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/favorites"
                  className={({ isActive }) =>
                    'nav-link' + (isActive ? ' active' : '')
                  }
                >
                  Favorites
                  {favoritesCount > 0 && (
                    <span className="badge favorites-badge ms-2">
                      {favoritesCount}
                    </span>
                  )}
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="film-strip" aria-hidden="true" />
    </>
  );
}
