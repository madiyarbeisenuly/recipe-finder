import { describe, expect, it } from 'vitest';
import { validateContact } from './validators.js';

describe('validateContact', () => {
  it('returns errors for every invalid field', () => {
    const errors = validateContact({ name: 'A', email: 'not-an-email', message: 'short' });
    expect(Object.keys(errors)).toEqual(['name', 'email', 'message']);
  });

  it('returns no errors for valid data', () => {
    const errors = validateContact({
      name: 'Azhar',
      email: 'student@example.com',
      message: 'Hello, this is a valid message.',
    });
    expect(errors).toEqual({});
  });
});
