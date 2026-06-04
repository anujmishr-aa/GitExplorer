import { formatNumber } from '../utils/formatters';

export default function UserProfile({ user }) {
  if (!user) return null;

  return (
    <div className="profile-card">
      <div className="profile-avatar-wrap">
        <img
          src={user.avatar_url}
          alt={`${user.name || user.login}'s avatar`}
          className="profile-avatar"
          width={72}
          height={72}
        />
      </div>

      {user.name && <div className="profile-name">{user.name}</div>}

      <a
        href={user.html_url}
        className="profile-login"
        target="_blank"
        rel="noopener noreferrer"
      >
        @{user.login}
      </a>

      {user.bio && <p className="profile-bio">{user.bio}</p>}

      <div className="profile-meta">
        {user.location && (
          <div className="profile-meta-item">
            {/* map pin */}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="m12.596 11.596-3.535 3.536a1.5 1.5 0 0 1-2.122 0l-3.535-3.536a6.5 6.5 0 1 1 9.192-9.193 6.5 6.5 0 0 1 0 9.193Zm-1.06-8.132v-.001a5 5 0 1 0-7.072 7.072L8 14.07l3.536-3.534a5 5 0 0 0 0-7.072ZM8 9a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 9Z"/>
            </svg>
            {user.location}
          </div>
        )}
        {user.company && (
          <div className="profile-meta-item">
            {/* building */}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M1.5 14.25c0 .138.112.25.25.25H4v-1.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75v1.25h2.25a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25v12.5ZM1.75 16A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0h8.5C11.216 0 12 .784 12 1.75v12.5c0 .085-.006.168-.018.25h2.268a.25.25 0 0 0 .25-.25V8.285a.25.25 0 0 0-.111-.208l-1.055-.703a.749.749 0 1 1 .832-1.248l1.055.703c.487.325.779.871.779 1.456v5.965A1.75 1.75 0 0 1 14.25 16h-3.5a.75.75 0 0 1-.75-.75V14h-1v1.25a.75.75 0 0 1-.75.75H1.75ZM3 3.75A.75.75 0 0 1 3.75 3h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 3.75ZM3.75 6h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5ZM3 9.75A.75.75 0 0 1 3.75 9h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 9.75ZM7.75 3h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5ZM7 6.75A.75.75 0 0 1 7.75 6h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 7 6.75ZM7.75 9h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5Z"/>
            </svg>
            {user.company.replace(/^@/, '')}
          </div>
        )}
        {user.blog && (
          <div className="profile-meta-item">
            {/* link icon */}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 2 2 0 0 0 2.83 0l2.5-2.5a2 2 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a2 2 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 2 2 0 0 0-2.83 0l-2.5 2.5a2 2 0 0 0 0 2.83Z"/>
            </svg>
            <a
              href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
              className="profile-meta-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              {user.blog.replace(/^https?:\/\//, '')}
            </a>
          </div>
        )}
      </div>

      <div className="profile-stats">
        <div className="profile-stat">
          <span className="profile-stat-value">{formatNumber(user.followers)}</span>
          <span className="profile-stat-label">Followers</span>
        </div>
        <div className="profile-stat">
          <span className="profile-stat-value">{formatNumber(user.following)}</span>
          <span className="profile-stat-label">Following</span>
        </div>
        <div className="profile-stat">
          <span className="profile-stat-value">{formatNumber(user.public_repos)}</span>
          <span className="profile-stat-label">Repos</span>
        </div>
      </div>
    </div>
  );
}
