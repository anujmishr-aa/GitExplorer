const express = require('express');
const router = express.Router();
const githubService = require('../services/githubService');
const cache = require('../cache/inMemoryCache');

const CACHE_TTL = 60000; // 60 seconds

/**
 * Shape the repository object according to requirements.
 */
function shapeRepo(repo) {
  return {
    id: repo.id,
    name: repo.name,
    full_name: repo.full_name,
    description: repo.description,
    html_url: repo.html_url,
    language: repo.language,
    stargazers_count: repo.stargazers_count,
    forks_count: repo.forks_count,
    open_issues_count: repo.open_issues_count,
    default_branch: repo.default_branch,
    updated_at: repo.updated_at,
    created_at: repo.created_at,
    topics: repo.topics || [],
    visibility: repo.visibility,
    fork: repo.fork
  };
}

/**
 * GET /api/github/user/:username
 * Fetches user profile and their first page of repositories.
 */
router.get('/user/:username', async (req, res, next) => {
  try {
    const username = req.params.username.trim().toLowerCase();
    const cacheKey = `user_${username}`;

    const cachedData = cache.get(cacheKey, CACHE_TTL);
    if (cachedData) {
      return res.json({ ...cachedData, fromCache: true });
    }

    const [userProfile, userRepos] = await Promise.all([
      githubService.fetchUserProfile(username),
      githubService.fetchUserRepos(username, 1, 30)
    ]);

    const responseData = {
      fromCache: false,
      user: {
        login: userProfile.login,
        name: userProfile.name,
        bio: userProfile.bio,
        avatar_url: userProfile.avatar_url,
        followers: userProfile.followers,
        following: userProfile.following,
        public_repos: userProfile.public_repos,
        html_url: userProfile.html_url,
        location: userProfile.location,
        company: userProfile.company,
        blog: userProfile.blog
      },
      repos: userRepos.map(shapeRepo),
      totalRepos: userProfile.public_repos
    };

    cache.set(cacheKey, responseData);
    res.json(responseData);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/github/user/:username/repos
 * Fetches a specific page of repositories for a user.
 */
router.get('/user/:username/repos', async (req, res, next) => {
  try {
    const username = req.params.username.trim().toLowerCase();
    const page = parseInt(req.query.page, 10) || 1;
    const cacheKey = `repos_${username}_${page}`;

    const cachedData = cache.get(cacheKey, CACHE_TTL);
    if (cachedData) {
      return res.json({ ...cachedData, fromCache: true });
    }

    const repos = await githubService.fetchUserRepos(username, page, 30);
    const shapedRepos = repos.map(shapeRepo);
    
    const responseData = {
      repos: shapedRepos,
      page,
      hasMore: shapedRepos.length === 30,
      fromCache: false
    };

    cache.set(cacheKey, responseData);
    res.json(responseData);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
