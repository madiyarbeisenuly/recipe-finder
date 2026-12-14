export function sortMeals(meals, sortBy = 'name') {
  const sorted = [...meals];

  if (sortBy === 'name') {
    return sorted.sort((a, b) =>
      a.strMeal.localeCompare(b.strMeal)
    );
  }

  if (sortBy === 'name-desc') {
    return sorted.sort((a, b) =>
      b.strMeal.localeCompare(a.strMeal)
    );
  }

  return sorted;
}

export function getIngredients(meal) {
  const ingredients = [];

  for (let i = 1; i <= 20; i += 1) {
    const ingredient = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();

    if (ingredient) {
      ingredients.push({
        ingredient,
        measure: measure || '',
      });
    }
  }

  return ingredients;
}