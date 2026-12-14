import { describe, expect, it } from 'vitest';
import { getIngredients, sortMeals } from './meals.js';

describe('sortMeals', () => {
  const meals = [{ strMeal: 'Pasta' }, { strMeal: 'Apple pie' }, { strMeal: 'Soup' }];

  it('sorts A-Z without mutating the original array', () => {
    const result = sortMeals(meals, 'name');
    expect(result.map((m) => m.strMeal)).toEqual(['Apple pie', 'Pasta', 'Soup']);
    expect(meals[0].strMeal).toBe('Pasta');
  });

  it('sorts Z-A', () => {
    expect(sortMeals(meals, 'name-desc').map((m) => m.strMeal)).toEqual([
      'Soup',
      'Pasta',
      'Apple pie',
    ]);
  });
});

describe('getIngredients', () => {
  it('returns only filled ingredients with their measures', () => {
    const meal = {
      strIngredient1: 'Flour',
      strMeasure1: '200g',
      strIngredient2: ' Eggs ',
      strMeasure2: '2',
      strIngredient3: '',
      strMeasure3: ' ',
      strIngredient4: null,
    };
    expect(getIngredients(meal)).toEqual([
      { ingredient: 'Flour', measure: '200g' },
      { ingredient: 'Eggs', measure: '2' },
    ]);
  });
});
