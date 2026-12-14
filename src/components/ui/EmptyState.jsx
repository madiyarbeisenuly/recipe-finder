export default function EmptyState({
  title = 'Nothing found',
  message = 'There is nothing to display yet.',
  action,
}) {
  return (
    <div className="state state-empty">
      <h2>{title}</h2>
      <p>{message}</p>
      {action}
    </div>
  );
}