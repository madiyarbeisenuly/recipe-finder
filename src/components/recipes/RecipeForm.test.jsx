import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import RecipeForm from './RecipeForm.jsx';

describe('RecipeForm', () => {
  it('shows an inline error and keeps submit disabled for invalid input', async () => {
    const user = userEvent.setup();
    render(<RecipeForm onAdd={vi.fn()} />);

    await user.type(screen.getByLabelText('Title'), 'ab');
    await user.tab();

    expect(screen.getByText('Title must be at least 3 characters.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add recipe' })).toBeDisabled();
  });

  it('calls onAdd with the new recipe and clears the form', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<RecipeForm onAdd={onAdd} />);

    await user.type(screen.getByLabelText('Title'), 'Grandma soup');
    await user.type(screen.getByLabelText('Category'), 'Soup');
    await user.type(screen.getByLabelText('Ingredients (one per line)'), 'Water{enter}Carrot');
    await user.type(screen.getByLabelText('Instructions'), 'Boil everything for thirty minutes.');
    await user.click(screen.getByRole('button', { name: 'Add recipe' }));

    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd.mock.calls[0][0]).toMatchObject({
      title: 'Grandma soup',
      ingredients: ['Water', 'Carrot'],
    });
    expect(screen.getByLabelText('Title')).toHaveValue('');
  });
});
