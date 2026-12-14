import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import MyRecipes from './MyRecipes.jsx';
import { renderWithProviders } from '../test/renderWithProviders.jsx';

describe('My recipes page', () => {
  it('adds a recipe to the list and saves it', async () => {
    const user = userEvent.setup();
    renderWithProviders(<MyRecipes />);

    expect(screen.getByRole('heading', { name: 'No recipes yet' })).toBeInTheDocument();

    await user.type(screen.getByLabelText('Title'), 'Grandma soup');
    await user.type(screen.getByLabelText('Category'), 'Soup');
    await user.type(screen.getByLabelText('Ingredients (one per line)'), 'Water{enter}Carrot');
    await user.type(screen.getByLabelText('Instructions'), 'Boil everything for thirty minutes.');
    await user.click(screen.getByRole('button', { name: 'Add recipe' }));

    expect(screen.getByRole('heading', { name: 'Grandma soup' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('was added');
    expect(JSON.parse(window.localStorage.getItem('myRecipes'))).toHaveLength(1);
  });
});
