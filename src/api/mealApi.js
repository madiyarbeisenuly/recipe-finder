const BASE = 'https://www.themealdb.com/api/json/v1/1';

export const mealApi = {
  search: (query) => `${BASE}/search.php?s=${encodeURIComponent(query)}`,
  byCategory: (category) => `${BASE}/filter.php?c=${encodeURIComponent(category)}`,
  details: (id) => `${BASE}/lookup.php?i=${encodeURIComponent(id)}`,
  categories: `${BASE}/list.php?c=list`,
  random: `${BASE}/random.php`,
};