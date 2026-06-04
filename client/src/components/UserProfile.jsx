import { formatNumber } from '../utils/formatters';

/**
 * Displays the GitHub user's profile information.
 *
 * @param {Object} props
 * @param {Object} props.user - The GitHub user data object.
 */
export default function UserProfile({ user }) {
  if (!user) return null;

  return (
    <div className="user-profile">
      <img 
        src={user.avatar_url} 
        alt={`Avatar of ${user.name || user.login}`} 
        className="user-avatar"
        width="80"
        height="80"
      />
      
      <div className="user-info">
        {user.name && <h1 className="user-name">{user.name}</h1>}
        <a 
          href={user.html_url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="user-login"
        >
          @{user.login}
        </a>
        
        {user.bio && <p className="user-bio">{user.bio}</p>}
        
        <div className="user-details">
          {user.location && <span className="detail-item">📍 {user.location}</span>}
          {user.company && <span className="detail-item">🏢 {user.company}</span>}
          {user.blog && (
            <a 
              href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="detail-item blog-link"
            >
              🔗 {user.blog}
            </a>
          )}
        </div>
      </div>

      <div className="user-stats">
        <div className="stat-box">
          <span className="stat-value">{formatNumber(user.followers)}</span>
          <span className="stat-label">Followers</span>
        </div>
        <div className="stat-box">
          <span className="stat-value">{formatNumber(user.following)}</span>
          <span className="stat-label">Following</span>
        </div>
        <div className="stat-box">
          <span className="stat-value">{formatNumber(user.public_repos)}</span>
          <span className="stat-label">Public Repos</span>
        </div>
      </div>
    </div>
  );
}
