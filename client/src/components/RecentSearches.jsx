/**
 * Displays a list of recent searches as clickable chips.
 *
 * @param {Object} props
 * @param {string[]} props.searches - Array of recent search strings.
 * @param {Function} props.onSelect - Callback when a recent search is clicked.
 */
export default function RecentSearches({ searches, onSelect }) {
  if (!searches || searches.length === 0) return null;

  return (
    <div className="recent-searches">
      <span className="recent-label">Recent:</span>
      {searches.map((search) => (
        <button 
          key={search} 
          className="recent-chip" 
          onClick={() => onSelect(search)}
          aria-label={`Search for ${search}`}
        >
          {search}
        </button>
      ))}
    </div>
  );
}
