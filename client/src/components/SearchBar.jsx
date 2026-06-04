import { useState, useEffect, useRef } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import RecentSearches from './RecentSearches';

const RECENT_KEY = 'gitexplorer_recent';

/**
 * SearchBar component with input, debouncing, and recent searches.
 *
 * @param {Object} props
 * @param {Function} props.onSearch - Callback triggered when search is executed.
 * @param {boolean} props.loading - Current loading state.
 */
export default function SearchBar({ onSearch, loading }) {
  const [inputValue, setInputValue] = useState('');
  const debouncedValue = useDebounce(inputValue, 500);
  const [recentSearches, setRecentSearches] = useState([]);
  
  // Track if we just selected from recent so we don't double search
  const skipNextDebounce = useRef(false);

  useEffect(() => {
    const saved = localStorage.getItem(RECENT_KEY);
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        // ignore
      }
    }
  }, []);

  const saveRecentSearch = (term) => {
    if (!term) return;
    const lowerTerm = term.toLowerCase();
    const updated = [lowerTerm, ...recentSearches.filter(s => s !== lowerTerm)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
  };

  const executeSearch = (term) => {
    if (!term.trim()) return;
    saveRecentSearch(term.trim());
    onSearch(term.trim());
  };

  useEffect(() => {
    if (debouncedValue && debouncedValue.trim() !== '') {
      if (skipNextDebounce.current) {
        skipNextDebounce.current = false;
        return;
      }
      executeSearch(debouncedValue);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedValue]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeSearch(inputValue);
    }
  };

  const handleSearchClick = () => {
    executeSearch(inputValue);
  };

  const handleRecentSelect = (term) => {
    setInputValue(term);
    skipNextDebounce.current = true;
    executeSearch(term);
  };

  return (
    <div className="search-container">
      <div className="search-input-group">
        <input
          type="text"
          className="search-input"
          placeholder="Enter a GitHub username..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          aria-label="GitHub username search"
        />
        <button 
          className="search-button" 
          onClick={handleSearchClick}
          disabled={loading || !inputValue.trim()}
          aria-label="Search"
        >
          Search
        </button>
      </div>
      
      {loading && <div className="searching-text" role="status" aria-live="polite">Searching...</div>}
      
      <RecentSearches searches={recentSearches} onSelect={handleRecentSelect} />
    </div>
  );
}
