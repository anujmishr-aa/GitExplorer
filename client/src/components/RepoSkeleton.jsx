/**
 * Displays a shimmer loading skeleton that mimics a RepoCard.
 */
export default function RepoSkeleton() {
  return (
    <div className="repo-card skeleton" aria-hidden="true">
      <div className="repo-header">
        <div className="skeleton-line title"></div>
        <div className="repo-badges">
          <div className="skeleton-badge"></div>
        </div>
      </div>
      
      <div className="repo-description">
        <div className="skeleton-line"></div>
        <div className="skeleton-line short"></div>
      </div>

      <div className="repo-stats-primary">
        <div className="skeleton-stat"></div>
        <div className="skeleton-stat"></div>
        <div className="skeleton-stat"></div>
        <div className="skeleton-stat last"></div>
      </div>
    </div>
  );
}
