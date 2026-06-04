import { useGitHub } from './hooks/useGitHub';
import UserProfile from './components/UserProfile';
import RepoList from './components/RepoList';
import RepoSkeleton from './components/RepoSkeleton';
import LanguageChart from './components/LanguageChart';
import ErrorMessage from './components/ErrorMessage';
import HeroPage from './components/HeroPage';
import TopBar from './components/TopBar';
import './App.css';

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
    loadMore,
  } = useGitHub();

  return (
    <div>
      <TopBar
        onSearch={searchUser}
        loading={loading}
        hasResults={!!userData}
      />

      {/* Error always visible below navbar */}
      {error && <ErrorMessage message={error} />}

      {/* Landing hero — shown when no results yet */}
      {!userData && !loading && (
        <HeroPage onSearch={searchUser} loading={loading} />
      )}

      {/* Loading skeletons before first result */}
      {loading && !userData && (
        <div className="results-wrapper">
          <div className="skeleton-grid">
            {[...Array(6)].map((_, i) => <RepoSkeleton key={i} />)}
          </div>
        </div>
      )}

      {/* Results */}
      {userData && (
        <div className="results-wrapper">
          <div className="results-layout">
            <aside className="sidebar">
              <UserProfile user={userData} />
              <LanguageChart repos={sortedRepos} />
            </aside>

            <main className="main-col">
              {loading ? (
                <div className="skeleton-grid">
                  {[...Array(6)].map((_, i) => <RepoSkeleton key={i} />)}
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
            </main>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
