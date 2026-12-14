import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Contact from './Contact.jsx';
import { renderWithProviders } from '../test/renderWithProviders.jsx';

describe('Contact form', () => {
  it('keeps submit disabled and shows errors for invalid input', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Contact />);

    const submit = screen.getByRole('button', { name: 'Send' });
    expect(submit).toBeDisabled();

    await user.type(screen.getByLabelText('Email'), 'wrong');
    await user.tab();
    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument();
    expect(submit).toBeDisabled();
  });

  it('enables submit and shows a success message for valid input', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Contact />);

    await user.type(screen.getByLabelText('Name'), 'Azhar');
    await user.type(screen.getByLabelText('Email'), 'student@example.com');
    await user.type(screen.getByLabelText('Message'), 'This is a long enough message.');

    const submit = screen.getByRole('button', { name: 'Send' });
    expect(submit).toBeEnabled();
    await user.click(submit);

    expect(screen.getByRole('status')).toHaveTextContent('Your message has been sent');
  });
});
