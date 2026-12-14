import { describe, expect, it } from 'vitest';
import { createRecipe, parseIngredients, validateRecipe } from './myRecipes.js';

const valid = {
  title: 'Grandma soup',
  category: 'Soup',
  ingredients: 'Water\n  Carrot  \n\nSalt',
  instructions: 'Boil everything for thirty minutes.',
};

describe('parseIngredients', () => {
  it('splits by line, trims and drops empty lines', () => {
    expect(parseIngredients(valid.ingredients)).toEqual(['Water', 'Carrot', 'Salt']);
  });
});

describe('validateRecipe', () => {
  it('returns an error for every invalid field', () => {
    const errors = validateRecipe({ title: 'ab', category: ' ', ingredients: '\n', instructions: 'short' });
    expect(Object.keys(errors)).toEqual(['title', 'category', 'ingredients', 'instructions']);
  });

  it('returns no errors for valid data', () => {
    expect(validateRecipe(valid)).toEqual({});
  });
});

describe('createRecipe', () => {
  it('builds a clean recipe object with an id', () => {
    const recipe = createRecipe(valid);
    expect(recipe).toMatchObject({
      title: 'Grandma soup',
      category: 'Soup',
      ingredients: ['Water', 'Carrot', 'Salt'],
      instructions: 'Boil everything for thirty minutes.',
    });
    expect(recipe.id).toEqual(expect.any(String));
  });
});
