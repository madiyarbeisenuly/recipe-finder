import { useParams } from 'react-router-dom';
import { mealApi } from '../api/mealApi.js';
import { useFetch } from '../hooks/useFetch.js';
import { getIngredients } from '../utils/meals.js';
import FavoriteButton from '../components/recipes/FavoriteButton.jsx';
import Loader from '../components/ui/Loader.jsx';
import ErrorMessage from '../components/ui/ErrorMessage.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';

export default function RecipeDetails() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(mealApi.details(id));

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  const meal = data?.meals?.[0];

  if (!meal) {
    return <EmptyState title="Recipe not found" />;
  }

  const ingredients = getIngredients(meal);

  return (
    <article className="recipe-details">
      <h1>{meal.strMeal}</h1>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <FavoriteButton meal={meal} />

      <h2>Ingredients</h2>
      <ul>
        {ingredients.map((item, index) => (
          <li key={`${item.ingredient}-${index}`}>
            {item.ingredient} - {item.measure}
          </li>
        ))}
      </ul>

      <h2>Instructions</h2>
      <p>{meal.strInstructions}</p>
    </article>
  );
}