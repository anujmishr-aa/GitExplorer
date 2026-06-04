import RepoCard from './RepoCard';

/**
 * Renders the list of repositories, sort controls, and load more button.
 *
 * @param {Object} props
 * @param {Array} props.repos - Array of repository objects.
 * @param {boolean} props.hasMore - Whether there are more repos to load.
 * @param {Function} props.onLoadMore - Callback to load more repos.
 * @param {string} props.sortBy - Current sort field ('updated', 'stars', 'name').
 * @param {Function} props.onSortChange - Callback to change the sort field.
 */
export default function RepoList({ repos, hasMore, onLoadMore, sortBy, onSortChange }) {
  if (!repos || repos.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-text">This user has no public repositories yet.</p>
      </div>
    );
  }

  return (
    <div className="repo-list-container">
      <div className="sort-row">
        <span className="sort-count">Sort by:</span>
        <div className="sort-btns">
          <button 
            className={`sort-btn ${sortBy === 'updated' ? 'active' : ''}`}
            onClick={() => onSortChange('updated')}
          >
            Last Updated
          </button>
          <button 
            className={`sort-btn ${sortBy === 'stars' ? 'active' : ''}`}
            onClick={() => onSortChange('stars')}
          >
            Stars
          </button>
          <button 
            className={`sort-btn ${sortBy === 'name' ? 'active' : ''}`}
            onClick={() => onSortChange('name')}
          >
            Name
          </button>
        </div>
      </div>

      <div className="repo-grid">
        {repos.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>

      {hasMore && (
        <div className="load-more-container">
          <button className="load-more-btn" onClick={onLoadMore}>
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
