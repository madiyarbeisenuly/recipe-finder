export default function ErrorMessage({ message }) {
  return (
    <div className="state state-error" role="alert">
      <p>{message || 'Something went wrong. Please try again.'}</p>
    </div>
  );
}
