import { createContext, useState, useContext, type ReactNode } from 'react';
import type { DataItem } from '../types'; 


// 1. Definir a "forma" do valor que nosso contexto irá fornecer.
interface FavoritesContextType {
  favorites: DataItem[];
  toggleFavorite: (item: DataItem) => void;
}

// 2. Criar o Contexto com a tipagem.
// O valor inicial é `undefined`, mas o `!` diz ao TS para confiar que ele será provido.
const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

// Tipando as props do Provider
interface FavoritesProviderProps {
  children: ReactNode;
}

// 3. Criar o Provedor
export function FavoritesProvider({ children }: FavoritesProviderProps) {
  // Tipando o estado: é um array de DataItem
  const [favorites, setFavorites] = useState<DataItem[]>([]);

  const toggleFavorite = (item: DataItem) => {
    const isFavorite = favorites.some(fav => fav.id === item.id);
    if (isFavorite) {
      setFavorites(favorites.filter(fav => fav.id !== item.id));
    } else {
      setFavorites([...favorites, item]);
    }
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

// 4. Hook customizado para consumir o contexto de forma segura e tipada.
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites deve ser usado dentro de um FavoritesProvider');
  }
  return context;
}