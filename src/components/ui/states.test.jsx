import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ErrorMessage from './ErrorMessage.jsx';
import Loader from './Loader.jsx';
import EmptyState from './EmptyState.jsx';

describe('request state components', () => {
  it('Loader announces loading status', () => {
    render(<Loader />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading');
  });

  it('ErrorMessage renders an alert with the message', () => {
    render(<ErrorMessage message="Request failed (500)" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Request failed (500)');
  });

  it('EmptyState renders title and message', () => {
    render(<EmptyState title="No recipes found" message="Try another search." />);
    expect(screen.getByRole('heading', { name: 'No recipes found' })).toBeInTheDocument();
    expect(screen.getByText('Try another search.')).toBeInTheDocument();
  });
});
