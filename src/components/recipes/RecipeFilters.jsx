export default function RecipeFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  sortBy,
  onSortChange,
  categories = [],
  categoriesLoading = false,
}) {
  return (
    <section className="recipe-filters" aria-label="Recipe filters">
      <label>
        Search recipes
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search meals..."
        />
      </label>

      <label>
        Category
        <select
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
          disabled={categoriesLoading}
        >
          <option value="">
            {categoriesLoading ? 'Loading categories...' : 'All categories'}
          </option>
          {categories.map((item) => (
            <option key={item.strCategory} value={item.strCategory}>
              {item.strCategory}
            </option>
          ))}
        </select>
      </label>

      <label>
        Sort by
        <select
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="name">Name: A–Z</option>
          <option value="name-desc">Name: Z–A</option>
        </select>
      </label>
    </section>
  );
}