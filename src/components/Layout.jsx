import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useLocaleContext } from '../contexts/LocaleContext';
import { useThemeContext } from '../contexts/ThemeContext';

function Layout({ authedUser, onLogout }) {
  const { theme, toggleTheme } = useThemeContext();
  const { locale, toggleLocale, text } = useLocaleContext();

  return (
    <>
      <header className="app-header">
        <div className="brand-group">
          <h1>{text.appName}</h1>
          <p>
            {text.hello}, {authedUser.name}
          </p>
        </div>

        <nav className="navigation">
          <ul>
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                end
              >
                {text.navNotes}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/notes/archived"
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                {text.navArchived}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/notes/new"
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                {text.navNew}
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="toolbar">
          <button type="button" className="toggle-button" onClick={toggleTheme}>
            {text.theme}: {theme === 'dark' ? 'Dark' : 'Light'}
          </button>
          <button type="button" className="toggle-button" onClick={toggleLocale}>
            {text.language}: {locale.toUpperCase()}
          </button>
          <button type="button" className="button-logout" onClick={onLogout}>
            {text.logout}
          </button>
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
