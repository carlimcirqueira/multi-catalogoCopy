import { NavLink } from 'react-router-dom';
import { useFavorites } from '../contexts/FavoritesContext';

function Navbar() {
  // Consumimos o contexto para obter a lista de favoritos
  const { favorites } = useFavorites();

  return (
    <nav className="navbar">
      <div className="navbar-logo">MultiCatálogo TS</div>
      <ul className="navbar-links">
        {/* Usamos NavLink em vez de Link para obter a classe 'active' automaticamente */}
        <li><NavLink to="/">Animais</NavLink></li>
        <li><NavLink to="/livros">Livros</NavLink></li>
        <li><NavLink to="/pessoas">Pessoas</NavLink></li>
        <li>
          <NavLink to="/favoritos">
            {/* Exibe a quantidade de itens no array de favoritos */}
            Favoritos ({favorites.length})
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;