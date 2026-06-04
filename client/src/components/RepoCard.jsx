import { useState } from 'react';
import { timeAgo, formatDate } from '../utils/formatters';

const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  TypeScript: '#2b7489',
  Java: '#b07219',
  'C++': '#f34b7d',
  Go: '#00ADD8',
  Rust: '#dea584',
  Ruby: '#701516'
};

const getLanguageColor = (lang) => {
  return LANGUAGE_COLORS[lang] || '#ccc';
};

/**
 * Renders a single repository card with expandable details.
 *
 * @param {Object} props
 * @param {Object} props.repo - The repository data object.
 */
export default function RepoCard({ repo }) {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = (e) => {
    // Prevent toggling if a link was clicked
    if (e.target.tagName.toLowerCase() === 'a') {
      return;
    }
    setExpanded(!expanded);
  };

  const truncate = (text, maxLength) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
  };

  return (
    <div 
      className={`repo-card ${expanded ? 'expanded' : ''}`} 
      onClick={toggleExpand}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleExpand(e);
        }
      }}
      aria-expanded={expanded}
    >
      <div className="repo-header">
        <a 
          href={repo.html_url} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="repo-name"
        >
          {repo.name}
        </a>
        <div className="repo-badges">
          <span className="repo-visibility">{repo.visibility}</span>
          {repo.fork && <span className="repo-fork-badge">Forked repo</span>}
        </div>
      </div>
      
      <p className="repo-description">
        {truncate(repo.description, 120)}
      </p>

      <div className="repo-stats-primary">
        {repo.language && (
          <span className="repo-lang">
            <span 
              className="lang-dot" 
              style={{ backgroundColor: getLanguageColor(repo.language) }}
            ></span>
            {repo.language}
          </span>
        )}
        <span className="repo-stat">⭐ {repo.stargazers_count}</span>
        <span className="repo-stat">🍴 {repo.forks_count}</span>
        <span className="repo-updated">Updated {timeAgo(repo.updated_at)}</span>
      </div>

      {expanded && (
        <div className="repo-expanded-details">
          <div className="expanded-grid">
            <div className="detail-item">
              <span className="detail-label">Open Issues:</span>
              <span className="detail-value">{repo.open_issues_count}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Default Branch:</span>
              <span className="detail-value">{repo.default_branch}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Created At:</span>
              <span className="detail-value">{formatDate(repo.created_at)}</span>
            </div>
          </div>
          
          {repo.topics && repo.topics.length > 0 && (
            <div className="repo-topics">
              {repo.topics.map((topic) => (
                <span key={topic} className="topic-tag">{topic}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
