import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RecipeCard from './RecipeCard.jsx';
import { renderWithProviders } from '../../test/renderWithProviders.jsx';

const meal = {
  idMeal: '52772',
  strMeal: 'Teriyaki Chicken',
  strMealThumb: 'https://example.com/t.jpg',
};

describe('RecipeCard', () => {
  it('shows the title, image with alt text and a link to the details page', () => {
    renderWithProviders(<RecipeCard meal={meal} />);
    expect(screen.getByRole('heading', { name: 'Teriyaki Chicken' })).toBeInTheDocument();
    expect(screen.getByAltText('Photo of Teriyaki Chicken')).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '/recipes/52772');
  });
});
