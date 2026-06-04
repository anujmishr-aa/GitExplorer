export default function ErrorMessage({ message }) {
  if (!message) return null;
  return (
    <div className="error-banner" role="alert" aria-live="assertive">
      <span className="error-banner-icon" aria-hidden="true">⚠️</span>
      <p className="error-banner-text">{message}</p>
    </div>
  );
}
