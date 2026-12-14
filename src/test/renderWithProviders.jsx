import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeProvider.jsx';
import { FavoritesProvider } from '../context/FavoritesProvider.jsx';

export function renderWithProviders(ui, { route = '/' } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>
        <FavoritesProvider>{ui}</FavoritesProvider>
      </ThemeProvider>
    </MemoryRouter>
  );
}
