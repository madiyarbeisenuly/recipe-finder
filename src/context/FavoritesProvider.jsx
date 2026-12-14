import { useCallback, useMemo } from 'react';
import { FavoritesContext } from './FavoritesContext.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('favorites', []);

  const toggleFavorite = useCallback(
    (meal) => {
      setFavorites((prev) =>
        prev.some((m) => m.idMeal === meal.idMeal)
          ? prev.filter((m) => m.idMeal !== meal.idMeal)
          : [
              ...prev,
              {
                idMeal: meal.idMeal,
                strMeal: meal.strMeal,
                strMealThumb: meal.strMealThumb,
              },
            ]
      );
    },
    [setFavorites]
  );

  const clearFavorites = useCallback(() => setFavorites([]), [setFavorites]);

  const isFavorite = useCallback(
    (id) => favorites.some((m) => m.idMeal === id),
    [favorites]
  );

  const value = useMemo(
    () => ({ favorites, toggleFavorite, clearFavorites, isFavorite }),
    [favorites, toggleFavorite, clearFavorites, isFavorite]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}