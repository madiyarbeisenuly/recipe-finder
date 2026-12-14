import Modal from '../ui/Modal.jsx';

export default function MyRecipeCard({ recipe, onDelete }) {
  return (
    <article className="recipe-card">
      <div>
        <h3>{recipe.title}</h3>
        <p className="muted">{recipe.category}</p>
        <h4>Ingredients</h4>
        <ul>
          {recipe.ingredients.map((item, index) => (
            <li key={`${item}-${index}`}>{item}</li>
          ))}
        </ul>
        <h4>Instructions</h4>
        <p className="recipe-text">{recipe.instructions}</p>
      </div>
      <Modal>
        <Modal.Trigger>
          Delete<span className="visually-hidden">: {recipe.title}</span>
        </Modal.Trigger>
        <Modal.Content title={`Delete "${recipe.title}"?`}>
          <p>This recipe will be removed from your list.</p>
          <div className="modal-actions">
            <Modal.Close>Cancel</Modal.Close>
            <Modal.Close className="btn" onClick={() => onDelete(recipe.id)}>
              Yes, delete
            </Modal.Close>
          </div>
        </Modal.Content>
      </Modal>
    </article>
  );
}
