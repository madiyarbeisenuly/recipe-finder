import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Recipes from './Recipes.jsx';
import { renderWithProviders } from '../test/renderWithProviders.jsx';

const categories = { meals: [{ strCategory: 'Dessert' }] };
const desserts = {
  meals: [
    { idMeal: '1', strMeal: 'Apple Frangipan Tart', strMealThumb: 'a.jpg' },
    { idMeal: '2', strMeal: 'Chocolate Gateau', strMealThumb: 'c.jpg' },
  ],
};

function mockApi() {
  vi.stubGlobal(
    'fetch',
    vi.fn((url) => {
      let body = { meals: null };
      if (url.includes('list.php')) body = categories;
      else if (url.includes('filter.php')) body = desserts;
      return Promise.resolve({ ok: true, json: () => Promise.resolve(body) });
    })
  );
}

afterEach(() => vi.unstubAllGlobals());

describe('Recipes page', () => {
  it('filters a category and then narrows it by search text', async () => {
    mockApi();
    const user = userEvent.setup();
    renderWithProviders(<Recipes />);

    const select = await screen.findByRole('combobox', { name: 'Category' });
    await screen.findByRole('option', { name: 'Dessert' });
    await user.selectOptions(select, 'Dessert');
    expect(await screen.findByRole('heading', { name: 'Chocolate Gateau' })).toBeInTheDocument();

    await user.type(screen.getByRole('searchbox', { name: 'Search recipes' }), 'apple');
    expect(await screen.findByRole('heading', { name: 'Apple Frangipan Tart' })).toBeInTheDocument();
    await vi.waitFor(() =>
      expect(screen.queryByRole('heading', { name: 'Chocolate Gateau' })).not.toBeInTheDocument()
    );
  });
});
