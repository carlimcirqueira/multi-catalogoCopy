import { useFavorites } from '../contexts/FavoritesContext';
import type { DataItem, Animal, Livro, Pessoa } from '../types'; // Importando os tipos

// 1. Tipar as props que o componente Card recebe.
interface CardProps {
  item: DataItem;
}

// Type Guards: Funções que ajudam o TypeScript a saber qual tipo específico temos.
function isAnimal(item: DataItem): item is Animal {
  return 'especie' in item;
}
function isLivro(item: DataItem): item is Livro {
  return 'autor' in item;
}
function isPessoa(item: DataItem): item is Pessoa {
  return 'area' in item;
}

function Card({ item }: CardProps) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites.some(fav => fav.id === item.id);

  // Função para renderizar o conteúdo do card de forma segura
  const renderCardContent = () => {
    if (isAnimal(item)) {
      return (
        <>
          <h3>{item.nome}</h3>
          <p>{item.especie}</p>
        </>
      );
    }
    if (isLivro(item)) {
      return (
        <>
          <h3>{item.titulo}</h3>
          <p>{item.autor}</p>
          <p>Ano: {item.ano}</p>
        </>
      );
    }
    if (isPessoa(item)) {
      return (
        <>
          <h3>{item.nome}</h3>
          <p>Área: {item.area}</p>
        </>
      );
    }
    return null;
  };

  // Função para obter a imagem correta
  const getImageUrl = (item: DataItem): string => {
      if ('imagem' in item) return item.imagem;
      if ('capa' in item) return item.capa;
      if ('foto' in item) return item.foto;
      return ''; // Fallback
  }

  return (
    <div className="card">
      <img src={getImageUrl(item)} alt="Imagem do item" />
      <div className="card-content">
        {renderCardContent()}
      </div>
      <button onClick={() => toggleFavorite(item)} className="favorite-btn">
        {isFavorite ? '❤️ Remover' : '🤍 Favoritar'}
      </button>
    </div>
  );
}

export default Card;