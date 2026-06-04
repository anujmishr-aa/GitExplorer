import { useState } from 'react';
import { timeAgo, formatDate } from '../utils/formatters';

const LANG_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#2b7489', Python: '#3572A5',
  Java: '#b07219', 'C++': '#f34b7d', C: '#555555', Go: '#00ADD8',
  Rust: '#dea584', Ruby: '#701516', PHP: '#4F5D95', Swift: '#F05138',
  Kotlin: '#A97BFF', CSS: '#563d7c', HTML: '#e34c26', Shell: '#89e051',
  Dart: '#00B4AB'
};
const getLangColor = (lang) => LANG_COLORS[lang] || '#ccc';

export default function RepoCard({ repo }) {
  const [expanded, setExpanded] = useState(false);

  const handleClick = (e) => {
    if (e.target.closest('a')) return;
    setExpanded((v) => !v);
  };

  const truncate = (text, maxLength) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
  };

  return (
    <div
      className="repo-card"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setExpanded(v => !v); }}}
      aria-expanded={expanded}
    >
      {/* Top: name + badge */}
      <div className="repo-card-top">
        <div className="repo-name-row">
          {/* book icon */}
          <svg className="repo-book-icon" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M0 1.75A.75.75 0 0 1 .75 1h4.253c1.227 0 2.317.59 3 1.501A3.743 3.743 0 0 1 11.006 1h4.245a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-4.507a2.25 2.25 0 0 0-1.591.659l-.622.621a.75.75 0 0 1-1.06 0l-.622-.621A2.25 2.25 0 0 0 5.258 13H.75a.75.75 0 0 1-.75-.75Zm7.251 10.324.004-5.073-.002-2.253A2.25 2.25 0 0 0 5.003 2.5H1.5v9h3.757a3.75 3.75 0 0 1 1.994.574ZM8.755 4.75l-.004 7.322a3.752 3.752 0 0 1 1.992-.572H14.5v-9h-3.495a2.25 2.25 0 0 0-2.25 2.25Z"/>
          </svg>
          <a
            href={repo.html_url}
            className="repo-name-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {repo.name}
          </a>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          {repo.fork && <span className="repo-fork-pill">fork</span>}
          <span className="repo-visibility-pill">{repo.visibility || 'public'}</span>
        </div>
      </div>

      <p className="repo-desc">
        {truncate(repo.description, 120)}
      </p>

      <div className="repo-footer">
        <span className="repo-stat">
          <svg viewBox="0 0 16 16"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"/></svg>
          {repo.stargazers_count}
        </span>
        <span className="repo-stat">
          <svg viewBox="0 0 16 16"><path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z"/></svg>
          {repo.forks_count}
        </span>
        
        {repo.language && (
          <span className="repo-lang-badge">
            <span className="repo-lang-dot" style={{ backgroundColor: getLangColor(repo.language) }}></span>
            {repo.language}
          </span>
        )}
      </div>
      
      <span className="repo-updated">
        Updated {timeAgo(repo.updated_at)}
      </span>

      {expanded && (
        <div className="repo-expanded">
          <div className="repo-expanded-grid">
            <div className="repo-expanded-item">
              <span className="repo-expanded-label">Issues</span>
              <span className="repo-expanded-value">{repo.open_issues_count}</span>
            </div>
            <div className="repo-expanded-item">
              <span className="repo-expanded-label">Branch</span>
              <span className="repo-expanded-value">{repo.default_branch}</span>
            </div>
            <div className="repo-expanded-item">
              <span className="repo-expanded-label">Created</span>
              <span className="repo-expanded-value">{formatDate(repo.created_at)}</span>
            </div>
          </div>
          
          {repo.topics && repo.topics.length > 0 && (
            <div className="repo-topics">
              {repo.topics.map((topic) => (
                <span key={topic} className="repo-topic">{topic}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
