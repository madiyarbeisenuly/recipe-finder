import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="hero">
      <h1>Find Your Next Favorite Recipe</h1>
      <p>Discover delicious meals and explore new cooking ideas.</p>
      <Link to="/recipes" className="btn">
        Explore Recipes
      </Link>
    </section>
  );
}