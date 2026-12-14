import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import FavoriteButton from './FavoriteButton.jsx';
import { renderWithProviders } from '../../test/renderWithProviders.jsx';

const meal = { idMeal: '1', strMeal: 'Soup', strMealThumb: 'https://example.com/s.jpg' };

describe('FavoriteButton', () => {
  it('toggles pressed state and stores the favorite', async () => {
    const user = userEvent.setup();
    renderWithProviders(<FavoriteButton meal={meal} />);

    const button = screen.getByRole('button', { name: /soup/i });
    expect(button).toHaveAttribute('aria-pressed', 'false');

    await user.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(JSON.parse(window.localStorage.getItem('favorites'))).toHaveLength(1);

    await user.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });
});
