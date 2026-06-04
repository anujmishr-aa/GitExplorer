import { useState, useEffect } from 'react';

const RECENT_KEY = 'gitexplorer_recent';

export default function TopBar({ onSearch, loading, hasResults }) {
  const [val, setVal] = useState('');

  const handleSearch = (term) => {
    if (!term.trim()) return;
    onSearch(term.trim());
  };

  return (
    <header className="topbar">
      {/* Logo */}
      <a className="topbar-logo" href="/" onClick={(e) => { e.preventDefault(); window.location.reload(); }}>
        {/* GitHub Octocat mark */}
        <svg className="topbar-logo-icon" viewBox="0 0 98 96" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"/>
        </svg>
        <span className="topbar-logo-name">GitExplorer</span>
        <span className="topbar-logo-badge">v1.0</span>
      </a>

      {/* Inline search — only when results are shown */}
      {hasResults && (
        <div
          className="topbar-search"
          onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(val); }}
        >
          <svg className="topbar-search-icon" viewBox="0 0 16 16">
            <path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z"/>
          </svg>
          <input
            className="topbar-search-input"
            type="text"
            placeholder="Search another user…"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            disabled={loading}
            aria-label="Search GitHub username"
          />
          <span className="topbar-search-kbd">⏎</span>
        </div>
      )}

      {/* Suggested User */}
      {hasResults && (
        <div className="topbar-recents">
          <button
            className="topbar-recent-chip"
            onClick={() => handleSearch('anujmishr-aa')}
            aria-label="Search for anujmishr-aa"
          >
            anujmishr-aa
          </button>
        </div>
      )}
    </header>
  );
}
