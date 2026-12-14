import { NavLink } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme.js';
import { useFavorites } from '../../hooks/useFavorites.js';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { favorites } = useFavorites();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink to="/" className="brand">
          Recipe Finder
        </NavLink>
        <nav aria-label="Main">
          <ul className="nav-list">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/recipes">Recipes</NavLink></li>
            <li><NavLink to="/favorites">Favorites ({favorites.length})</NavLink></li>
            <li><NavLink to="/my-recipes">My recipes</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </nav>
        <button type="button" className="btn btn-outline" onClick={toggleTheme}>
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
      </div>
    </header>
  );
}