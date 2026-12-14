import { Link } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites.js';
import EmptyState from '../components/ui/EmptyState.jsx';
import Modal from '../components/ui/Modal.jsx';
import RecipeList from '../components/recipes/RecipeList.jsx';

export default function Favorites() {
  const { favorites, clearFavorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <EmptyState
        title="No favorites yet"
        message="Save recipes to see them here."
        action={<Link to="/recipes" className="btn">Browse recipes</Link>}
      />
    );
  }

  return (
    <section>
      <h1>Favorites</h1>
      <div className="page-actions">
        <Modal>
          <Modal.Trigger>Clear all</Modal.Trigger>
          <Modal.Content title="Clear all favorites?">
            <p>This will remove {favorites.length} saved recipes.</p>
            <div className="modal-actions">
              <Modal.Close>Cancel</Modal.Close>
              <Modal.Close className="btn" onClick={clearFavorites}>
                Yes, clear
              </Modal.Close>
            </div>
          </Modal.Content>
        </Modal>
      </div>
      <RecipeList meals={favorites} />
    </section>
  );
}
