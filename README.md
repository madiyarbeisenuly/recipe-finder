# Recipe Finder

A single-page React application for finding recipes. Users can search meals by name,
filter them by category, sort the results, open a recipe with its ingredients and
instructions, save favourites, add their own recipes and send a message through a
contact form. The app supports light and dark themes and works on phones, tablets
and desktops.

Final project for **SFT6311 Front-end Development**.

**Live demo:** <https://recipe-finder-puce-nine.vercel.app/>

## Screenshots

| Recipes list | Recipe details |
|---|---|
| ![Recipes list](docs/screenshots/recipes.jpg) | ![Recipe details](docs/screenshots/details.jpg) |

| Favourites (dark theme) | My recipes |
|---|---|
| ![Favourites in dark theme](docs/screenshots/favorites-dark.jpg) | ![My recipes](docs/screenshots/my-recipes.jpg) |

| Contact form on a phone (375 px) |
|---|
| <img src="docs/screenshots/contact-mobile.jpg" alt="Contact form on a phone" width="250"> |

## Getting started

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/madiyarbeisenuly/recipe-finder.git
cd recipe-finder
npm install
npm start
```

Open <http://localhost:5173> in the browser.

## Scripts

| Command | What it does |
|---|---|
| `npm start` / `npm run dev` | Starts the development server |
| `npm test` | Runs all tests once (Vitest + React Testing Library) |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Builds the production version into `dist/` |
| `npm run preview` | Serves the production build locally |

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/recipes` | Recipe list with search, category filter and sorting |
| `/recipes/:id` | Recipe details: ingredients, instructions, favourite button |
| `/favorites` | Saved favourite recipes, "clear all" with a confirmation dialog |
| `/my-recipes` | Form to add your own recipes, list with delete confirmation |
| `/contact` | Contact form with validation |
| `*` | 404 page |

## Project structure

```
src/
  api/          TheMealDB request URLs
  components/
    layout/     Layout, Header, Footer
    recipes/    RecipeCard, RecipeList, RecipeFilters, FavoriteButton,
                RecipeForm, MyRecipeCard
    ui/         Loader, ErrorMessage, EmptyState, FormField, Modal
  context/      Theme and favourites contexts and providers
  hooks/        useFetch, useLocalStorage, useDebounce, useTheme, useFavorites
  pages/        One component per route
  utils/        Sorting, ingredients, validation and recipe helpers
  test/         Test setup and render helper
```

## How the requirements are met

| # | Requirement | Where |
|---|---|---|
| F1 | 8+ reusable components | `src/components/` (14 components in `layout`, `recipes`, `ui`) |
| F2 | useState: search, filter, sort, favourites | `pages/Recipes.jsx`, `components/recipes/RecipeFilters.jsx`, `FavoriteButton.jsx` |
| F3 | useEffect with cleanup | `hooks/useFetch.js` (AbortController), `hooks/useDebounce.js` (clearTimeout) |
| F4 | Context API | `context/ThemeProvider.jsx` (light/dark), `context/FavoritesProvider.jsx` (shared favourites) |
| F5 | React Router, 5+ routes, 404, navigation | `App.jsx`, `components/layout/Header.jsx` |
| F6 | Controlled forms with validation | `pages/Contact.jsx`, `components/recipes/RecipeForm.jsx`, `components/ui/FormField.jsx` |
| F7 | REST API with loading, error and empty states | TheMealDB via `useFetch`; `Loader`, `ErrorMessage`, `EmptyState` |
| F8 | Custom hooks used in 2+ places | `useFetch` (Recipes, RecipeDetails), `useLocalStorage` (theme, favourites, my recipes) |
| F9 | Performance optimisations | `React.memo` on `RecipeCard`; `useMemo` for sorted meals; `useCallback` in providers and My recipes; `useDebounce` for search; `React.lazy` for Favorites, My recipes and Contact pages |
| F10 | Advanced pattern | Compound component `Modal` (`Modal.Trigger`, `Modal.Content`, `Modal.Close`) built on the native `<dialog>` |
| F11 | Responsive layout | CSS grid with `auto-fill` and flex-wrap; checked at 360, 768 and 1280 px without horizontal scroll |
| F12 | Accessibility | Semantic landmarks, skip link, visible focus, labelled form fields with `aria-invalid` / `aria-describedby`, alt text, unique names for favourite and delete buttons |

## Tests

`npm test` runs 22 tests in 11 files:

- **Unit:** `utils/meals.test.js`, `utils/validators.test.js`, `utils/myRecipes.test.js`, `hooks/useLocalStorage.test.jsx`
- **Component:** `components/recipes/RecipeCard.test.jsx`, `components/ui/states.test.jsx`
- **User interaction:** `pages/Contact.test.jsx`, `components/recipes/FavoriteButton.test.jsx`,
  `components/recipes/RecipeForm.test.jsx`, `pages/MyRecipes.test.jsx`, `pages/Recipes.test.jsx`

## Libraries and APIs

- [React](https://react.dev/) 19 and [React Router](https://reactrouter.com/) 7
- [Vite](https://vite.dev/): project created from the official `react` template
- [Vitest](https://vitest.dev/), [React Testing Library](https://testing-library.com/), `@testing-library/user-event`, `@testing-library/jest-dom`, jsdom
- [ESLint](https://eslint.org/) with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`
- [TheMealDB](https://www.themealdb.com/api.php): free public recipe API (test key `1`, no secret needed)

## Team and responsibilities

| Student | Responsible for |
|---|---|
| **Madiyar Beisenuly** | Project setup (Vite, ESLint, Vitest); F1 layout and recipe components; F2 search, category filter and sorting; F3 `useFetch` and `useDebounce`; F4 theme and favourites contexts; F7 TheMealDB integration with loading/error/empty states; F8 custom hooks; F9 `React.memo`, `useMemo`, `useCallback`, debouncing; deployment config |
| **Azhar** | F5 Favorites, My recipes and Contact routes with `React.lazy`; F6 contact form and recipe form with validation (`FormField`); F10 compound `Modal`; "My recipes" feature; F11 responsive styles; F12 accessibility fixes; all automated tests; README |
