import { useFavorites } from '../../hooks/useFavorites.js';

export default function FavoriteButton({ meal }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(meal.idMeal);

  return (
    <button
      type="button"
      className={`btn ${favorite ? 'btn-favorite active' : 'btn-favorite'}`}
      onClick={() => toggleFavorite(meal)}
      aria-pressed={favorite}
      aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      {favorite ? '♥ Remove favorite' : '♡ Add to favorites'}
    </button>
  );
}