import { memo } from 'react';
import { Link } from 'react-router-dom';
import FavoriteButton from './FavoriteButton.jsx';

function RecipeCard({ meal }) {
  return (
    <article className="recipe-card">
      <Link to={`/recipes/${meal.idMeal}`} className="recipe-card-link">
        <img
          src={meal.strMealThumb}
          alt={`Photo of ${meal.strMeal}`}
          loading="lazy"
        />
        <h3>{meal.strMeal}</h3>
      </Link>
      <FavoriteButton meal={meal} />
    </article>
  );
}

export default memo(RecipeCard);