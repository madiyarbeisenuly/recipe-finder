import { useState } from 'react';
import { validateContact } from '../utils/validators.js';
import FormField from '../components/ui/FormField.jsx';

const INITIAL = { name: '', email: '', message: '' };

export default function Contact() {
  const [values, setValues] = useState(INITIAL);
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);

  const errors = validateContact(values);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setSent(false);
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    setSent(true);
    setValues(INITIAL);
    setTouched({});
  };

  const fieldProps = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: touched[name] ? errors[name] : undefined,
  });

  return (
    <>
      <h1>Contact</h1>
      {sent && (
        <p role="status" className="success">
          Thank you! Your message has been sent.
        </p>
      )}
      <form className="form" onSubmit={handleSubmit} noValidate>
        <FormField label="Name" {...fieldProps('name')} />
        <FormField label="Email" type="email" {...fieldProps('email')} />
        <FormField label="Message" multiline {...fieldProps('message')} />
        <button type="submit" className="btn" disabled={!isValid}>
          Send
        </button>
      </form>
    </>
  );
}
