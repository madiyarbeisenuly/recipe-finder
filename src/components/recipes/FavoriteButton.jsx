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
    >
      <span aria-hidden="true">{favorite ? '♥' : '♡'}</span>{' '}
      {favorite ? 'Remove favorite' : 'Add to favorites'}
      <span className="visually-hidden">: {meal.strMeal}</span>
    </button>
  );
}