import { useCallback, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import RecipeForm from '../components/recipes/RecipeForm.jsx';
import MyRecipeCard from '../components/recipes/MyRecipeCard.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';

export default function MyRecipes() {
  const [recipes, setRecipes] = useLocalStorage('myRecipes', []);
  const [added, setAdded] = useState(null);

  const handleAdd = useCallback(
    (recipe) => {
      setRecipes((prev) => [recipe, ...prev]);
      setAdded(recipe.title);
    },
    [setRecipes]
  );

  const handleDelete = useCallback(
    (id) => setRecipes((prev) => prev.filter((r) => r.id !== id)),
    [setRecipes]
  );

  return (
    <section>
      <h1>My recipes</h1>
      <p>Add your own recipes. They are saved in this browser.</p>

      {added && (
        <p role="status" className="success">
          &quot;{added}&quot; was added to your recipes.
        </p>
      )}

      <RecipeForm onAdd={handleAdd} />

      <h2>Saved recipes ({recipes.length})</h2>
      {recipes.length === 0 ? (
        <EmptyState
          title="No recipes yet"
          message="Use the form above to add your first recipe."
        />
      ) : (
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <MyRecipeCard key={recipe.id} recipe={recipe} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </section>
  );
}
