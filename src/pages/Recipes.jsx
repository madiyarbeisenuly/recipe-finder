import { useMemo, useState } from 'react';
import { mealApi } from '../api/mealApi.js';
import { useFetch } from '../hooks/useFetch.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { sortMeals } from '../utils/meals.js';
import RecipeList from '../components/recipes/RecipeList.jsx';
import RecipeFilters from '../components/recipes/RecipeFilters.jsx';
import Loader from '../components/ui/Loader.jsx';
import ErrorMessage from '../components/ui/ErrorMessage.jsx';

export default function Recipes() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const debouncedSearch = useDebounce(search);
  const mealsUrl = category
    ? mealApi.byCategory(category)
    : mealApi.search(debouncedSearch);

  const { data, loading, error } = useFetch(mealsUrl);
  const {
    data: categoriesData,
    loading: categoriesLoading,
    error: categoriesError,
  } = useFetch(mealApi.categories);

  const meals = useMemo(() => {
    let items = data?.meals || [];
    const query = debouncedSearch.trim().toLowerCase();
    if (category && query) {
      items = items.filter((meal) => meal.strMeal.toLowerCase().includes(query));
    }
    return sortMeals(items, sortBy);
  }, [data, sortBy, category, debouncedSearch]);

  return (
    <section>
      <h1>Recipes</h1>

      <RecipeFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
        categories={categoriesData?.meals || []}
        categoriesLoading={categoriesLoading}
      />
      {categoriesError && (
        <ErrorMessage message={`Categories could not be loaded: ${categoriesError}`} />
      )}

      <h2 className="visually-hidden">Results</h2>
      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && <RecipeList meals={meals} />}
    </section>
  );
}