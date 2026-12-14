export function parseIngredients(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function validateRecipe({ title, category, ingredients, instructions }) {
  const errors = {};
  if (title.trim().length < 3) errors.title = 'Title must be at least 3 characters.';
  if (!category.trim()) errors.category = 'Enter a category.';
  if (parseIngredients(ingredients).length === 0) {
    errors.ingredients = 'Add at least one ingredient (one per line).';
  }
  if (instructions.trim().length < 20) {
    errors.instructions = 'Instructions must be at least 20 characters.';
  }
  return errors;
}

export function createRecipe(values) {
  return {
    id: crypto.randomUUID(),
    title: values.title.trim(),
    category: values.category.trim(),
    ingredients: parseIngredients(values.ingredients),
    instructions: values.instructions.trim(),
    createdAt: new Date().toISOString(),
  };
}
