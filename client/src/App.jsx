import { useGitHub } from './hooks/useGitHub';
import SearchBar from './components/SearchBar';
import UserProfile from './components/UserProfile';
import RepoList from './components/RepoList';
import RepoSkeleton from './components/RepoSkeleton';
import LanguageChart from './components/LanguageChart';
import ErrorMessage from './components/ErrorMessage';
import './App.css';

/**
 * Main Application Component for GitExplorer.
 */
function App() {
  const {
    userData,
    sortedRepos,
    loading,
    error,
    hasMore,
    sortBy,
    setSortBy,
    searchUser,
    loadMore
  } = useGitHub();

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">GitExplorer</h1>
        <p className="app-subtitle">Search GitHub profiles and repositories</p>
      </header>

      <main className="app-main">
        <SearchBar onSearch={searchUser} loading={loading} />

        {error && <ErrorMessage message={error} />}

        {loading && !userData && (
          <div className="skeleton-container">
            {[...Array(6)].map((_, i) => (
              <RepoSkeleton key={i} />
            ))}
          </div>
        )}

        {userData && (
          <div className="content-container">
            <div className="sidebar">
              <UserProfile user={userData} />
              <LanguageChart repos={sortedRepos} />
            </div>
            
            <div className="main-content">
              {loading && userData ? (
                // Show skeletons if loading subsequent searches while having old data
                <div className="skeleton-container">
                  {[...Array(6)].map((_, i) => (
                    <RepoSkeleton key={i} />
                  ))}
                </div>
              ) : (
                <RepoList 
                  repos={sortedRepos} 
                  hasMore={hasMore} 
                  onLoadMore={loadMore} 
                  sortBy={sortBy} 
                  onSortChange={setSortBy} 
                />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
