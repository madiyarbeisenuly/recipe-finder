import { useState } from 'react';
import { createRecipe, validateRecipe } from '../../utils/myRecipes.js';
import FormField from '../ui/FormField.jsx';

const INITIAL = { title: '', category: '', ingredients: '', instructions: '' };

export default function RecipeForm({ onAdd }) {
  const [values, setValues] = useState(INITIAL);
  const [touched, setTouched] = useState({});

  const errors = validateRecipe(values);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    onAdd(createRecipe(values));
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
    <form className="form" onSubmit={handleSubmit} noValidate aria-label="Add a recipe">
      <FormField label="Title" {...fieldProps('title')} />
      <FormField label="Category" {...fieldProps('category')} />
      <FormField label="Ingredients (one per line)" multiline {...fieldProps('ingredients')} />
      <FormField label="Instructions" multiline {...fieldProps('instructions')} />
      <button type="submit" className="btn" disabled={!isValid}>
        Add recipe
      </button>
    </form>
  );
}
