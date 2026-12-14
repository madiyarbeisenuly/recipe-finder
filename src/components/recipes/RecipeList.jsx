import RecipeCard from './RecipeCard.jsx';
import EmptyState from '../ui/EmptyState.jsx';

export default function RecipeList({ meals = [] }) {
  if (meals.length === 0) {
    return (
      <EmptyState
        title="No recipes found"
        message="Try another search or category."
      />
    );
  }

  return (
    <div className="recipe-grid">
      {meals.map((meal) => (
        <RecipeCard key={meal.idMeal} meal={meal} />
      ))}
    </div>
  );
}