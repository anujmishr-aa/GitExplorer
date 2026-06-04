import { useState, useMemo } from 'react';

/**
 * Custom hook for interacting with the GitHub backend API.
 *
 * @returns {Object} State and functions for GitHub data.
 */
const API_URL = import.meta.env.VITE_API_URL || '';

export function useGitHub() {
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('updated'); // 'stars' | 'name' | 'updated'
  const [searchQuery, setSearchQuery] = useState('');

  /**
   * Search for a GitHub user and fetch their first page of repos.
   *
   * @param {string} username - The GitHub username to search for.
   */
  const searchUser = async (username) => {
    if (!username) return;
    setLoading(true);
    setError(null);
    setSearchQuery(username);
    setPage(1);

    try {
      const response = await fetch(`${API_URL}/api/github/user/${encodeURIComponent(username)}`);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        if (response.status === 404) {
          throw new Error(errorData.error || "User not found. Check the username and try again.");
        }
        if (response.status === 429) {
          throw new Error(errorData.error || "GitHub rate limit hit. Please wait a moment.");
        }
        throw new Error("Network error. Check your connection.");
      }

      const data = await response.json();
      setUserData(data.user);
      setRepos(data.repos);
      setHasMore(data.totalRepos > 30); // Or use what's returned
      // The requirement says:
      // totalRepos: user.public_repos
      // hasMore isn't explicitly returned for the first call in the route
      // Let's just set it based on length for now.
      setHasMore(data.repos.length === 30);
    } catch (err) {
      setError(err.message || 'Something went wrong');
      setUserData(null);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Load the next page of repositories.
   */
  const loadMore = async () => {
    if (!hasMore || loading) return;
    
    const nextPage = page + 1;
    setPage(nextPage);
    
    try {
      const response = await fetch(`${API_URL}/api/github/user/${encodeURIComponent(searchQuery)}/repos?page=${nextPage}`);
      
      if (!response.ok) {
        throw new Error("Failed to load more repositories.");
      }
      
      const data = await response.json();
      setRepos((prev) => [...prev, ...data.repos]);
      setHasMore(data.hasMore);
    } catch (err) {
      setError(err.message);
    }
  };

  const sortedRepos = useMemo(() => {
    const reposCopy = [...repos];
    if (sortBy === 'stars') {
      return reposCopy.sort((a, b) => b.stargazers_count - a.stargazers_count);
    }
    if (sortBy === 'name') {
      return reposCopy.sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'updated') {
      return reposCopy.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());
    }
    return reposCopy;
  }, [repos, sortBy]);

  return {
    userData,
    sortedRepos,
    loading,
    error,
    hasMore,
    sortBy,
    setSortBy,
    searchUser,
    loadMore
  };
}
