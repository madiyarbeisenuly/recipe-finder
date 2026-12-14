export function validateContact({ name, email, message }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';
  return errors;
}
