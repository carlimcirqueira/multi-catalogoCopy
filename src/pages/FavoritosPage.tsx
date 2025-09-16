import { useFavorites } from '../contexts/FavoritesContext';
import Card from '../components/Card';

function FavoritosPage() {
  const { favorites } = useFavorites();

  return (
    <div>
      <h2>Meus Favoritos</h2>
      {favorites.length === 0 ? (
        <p>Nenhum item favoritado ainda.</p>
      ) : (
        <div className="card-grid">
          {favorites.map(item => (
            <Card key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoritosPage;