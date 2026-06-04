import { useState, useEffect } from 'react';

const RECENT_KEY = 'gitexplorer_recent';

const SUGGESTED = [
  'anujmishr-aa', 'torvalds', 'gaearon', 'sindresorhus', 'yyx990803',
  'antirez', 'addyosmani', 'taylorotwell', 'kelseyhightower',
];

export default function HeroPage({ onSearch, loading }) {
  const [val, setVal] = useState('');

  const handleSearch = (term) => {
    if (!term.trim()) return;
    onSearch(term.trim());
  };

  return (
    <div className="hero">
      {/* 2. Heading */}
      <h1 className="hero-heading">
        Explore any{' '}
        <span className="hero-heading-accent">GitHub profile</span>
        <br />
        in seconds
      </h1>

      {/* 3. Subtitle */}
      <p className="hero-sub">
        Search any GitHub user to instantly view their profile,
        repositories, language stats, and contribution history — all in one place.
      </p>

      {/* 4. Search bar */}
      <div className="hero-search-wrap">
        <div className="hero-search-inner">
          <div className="hero-search-icon-wrap" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z"/>
            </svg>
          </div>
          <input
            className="hero-search-input"
            type="text"
            placeholder="Enter a GitHub username, e.g. torvalds"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(val); }}
            disabled={loading}
            aria-label="GitHub username search"
            autoFocus
          />
          <button
            className="hero-search-btn"
            onClick={() => handleSearch(val)}
            disabled={loading || !val.trim()}
          >
            {loading ? 'Searching…' : 'Search'}
          </button>
        </div>
      </div>

      {/* Suggested User under search bar */}
      <div className="hero-recents">
        <button
          className="hero-recent-chip"
          onClick={() => { setVal('anujmishr-aa'); handleSearch('anujmishr-aa'); }}
          aria-label="Search for anujmishr-aa"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" style={{ width: 12, height: 12, fill: 'var(--text-tertiary)', marginRight: 4 }}>
            <path d="M10.561 8.073a6.005 6.005 0 0 1 3.432 5.427v.544a.75.75 0 0 1-1.5 0v-.544a4.505 4.505 0 0 0-2.471-3.9L8.5 10.5v.003a.75.75 0 0 1-1 0V10.5L5.979 9.1a4.505 4.505 0 0 0-2.471 3.9v.544a.75.75 0 0 1-1.5 0v-.544a6.005 6.005 0 0 1 3.432-5.427L3.5 6.622a3.5 3.5 0 1 1 9 0l-1.939.946ZM8 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/>
          </svg>
          anujmishr-aa
        </button>
      </div>

      {/* 5. Divider */}
      <hr className="hero-divider" />

      {/* 6. Feature cards */}
      <p className="hero-features-label">What you get</p>
      <div className="hero-features">
        <div className="feat-card">
          <div className="feat-icon feat-icon--blue" aria-hidden="true">
            {/* person icon */}
            <svg viewBox="0 0 16 16">
              <path d="M10.561 8.073a6.005 6.005 0 0 1 3.432 5.427v.544a.75.75 0 0 1-1.5 0v-.544a4.505 4.505 0 0 0-2.471-3.9L8.5 10.5v.003a.75.75 0 0 1-1 0V10.5L5.979 9.1a4.505 4.505 0 0 0-2.471 3.9v.544a.75.75 0 0 1-1.5 0v-.544a6.005 6.005 0 0 1 3.432-5.427L3.5 6.622a3.5 3.5 0 1 1 9 0l-1.939.946ZM8 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/>
            </svg>
          </div>
          <div className="feat-title">Profile overview</div>
          <div className="feat-desc">Avatar, bio, followers, following, company, and location at a glance.</div>
        </div>

        <div className="feat-card">
          <div className="feat-icon feat-icon--green" aria-hidden="true">
            {/* repo/book icon */}
            <svg viewBox="0 0 16 16">
              <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h7A2.5 2.5 0 0 1 14 2.5v10.042a.75.75 0 0 1-1.228.575l-1.196-.894-1.196.894a.75.75 0 0 1-.897 0l-1.196-.894-1.197.894a.75.75 0 0 1-.897 0l-1.197-.894-1.196.894A.75.75 0 0 1 2 12.542V2.5Zm3.25 5.25a.75.75 0 0 0 0 1.5h5.5a.75.75 0 0 0 0-1.5h-5.5Zm0-2.5a.75.75 0 0 0 0 1.5h5.5a.75.75 0 0 0 0-1.5h-5.5Zm0-2.5a.75.75 0 0 0 0 1.5h5.5a.75.75 0 0 0 0-1.5h-5.5Z"/>
            </svg>
          </div>
          <div className="feat-title">All public repos</div>
          <div className="feat-desc">Sort by stars, name or last updated. Click any card to expand full details.</div>
        </div>

        <div className="feat-card">
          <div className="feat-icon feat-icon--purple" aria-hidden="true">
            {/* toggle/pill icon representing language chart */}
            <svg viewBox="0 0 16 16">
              <path d="M1 7a4 4 0 0 1 4-4h6a4 4 0 0 1 0 8H5a4 4 0 0 1-4-4Zm4-2.5a2.5 2.5 0 0 0 0 5h6a2.5 2.5 0 0 0 0-5H5Z"/>
            </svg>
          </div>
          <div className="feat-title">Language chart</div>
          <div className="feat-desc">Visual bar breakdown of every language used across all repositories.</div>
        </div>
      </div>

      {/* 7. Suggested users */}
      <div className="hero-suggested">
        <div className="hero-suggested-header">
          <span className="hero-suggested-label">
            {/* lightning bolt icon */}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M7.936.036a.75.75 0 0 1 .085.87L7.255 2.5h2.992a.75.75 0 0 1 .596 1.197L5.498 9.5h2.07a.75.75 0 0 1 .608 1.19L5.218 15.84a.75.75 0 0 1-1.338-.676L6.124 11H3.75a.75.75 0 0 1-.611-1.184l5.089-7.362L6.81.84a.75.75 0 0 1 1.126-.804Z"/>
            </svg>
            Popular developers to explore
          </span>
        </div>
        <div className="hero-suggested-chips">
          {SUGGESTED.map((name) => (
            <button
              key={name}
              className="suggested-chip"
              onClick={() => { setVal(name); handleSearch(name); }}
              aria-label={`Explore ${name}`}
            >
              {/* small lightning bolt */}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M7.936.036a.75.75 0 0 1 .085.87L7.255 2.5h2.992a.75.75 0 0 1 .596 1.197L5.498 9.5h2.07a.75.75 0 0 1 .608 1.19L5.218 15.84a.75.75 0 0 1-1.338-.676L6.124 11H3.75a.75.75 0 0 1-.611-1.184l5.089-7.362L6.81.84a.75.75 0 0 1 1.126-.804Z"/>
              </svg>
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
