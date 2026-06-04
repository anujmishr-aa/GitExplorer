/**
 * Displays an error message inside a styled box.
 *
 * @param {Object} props
 * @param {string} props.message - The error message to display.
 */
export default function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div className="error-message-container" role="alert" aria-live="assertive">
      <span className="error-icon" aria-hidden="true">⚠️</span>
      <p className="error-text">{message}</p>
    </div>
  );
}
