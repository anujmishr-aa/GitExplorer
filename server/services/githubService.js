const fetch = require('node-fetch');

/**
 * Helper to generate common headers for GitHub API requests.
 * Includes authorization if GITHUB_TOKEN is present in environment variables.
 *
 * @returns {Object} Headers object.
 */
function getHeaders() {
  const headers = {
    'Accept': 'application/vnd.github.v3+json',
    'User-Agent': 'GitExplorer-App'
  };
  
  if (process.env.GITHUB_TOKEN) {
    headers['Authorization'] = `token ${process.env.GITHUB_TOKEN}`;
  }
  
  return headers;
}

/**
 * Handle HTTP response status and throw appropriately formatted errors.
 *
 * @param {Response} response - Fetch response object.
 */
async function handleResponse(response) {
  if (response.ok) {
    return response.json();
  }

  if (response.status === 404) {
    const error = new Error('User not found');
    error.status = 404;
    throw error;
  }

  if (response.status === 403) {
    // GitHub uses 403 for rate limits
    const error = new Error('GitHub rate limit exceeded. Please try again later.');
    error.status = 429;
    throw error;
  }

  const error = new Error(`GitHub API error: ${response.statusText}`);
  error.status = response.status;
  throw error;
}

/**
 * Fetches the GitHub user profile for a given username.
 *
 * @param {string} username - The GitHub username.
 * @returns {Promise<Object>} The user profile data.
 */
async function fetchUserProfile(username) {
  const url = `https://api.github.com/users/${encodeURIComponent(username)}`;
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

/**
 * Fetches repositories for a given GitHub username.
 *
 * @param {string} username - The GitHub username.
 * @param {number} [page=1] - The page number for pagination.
 * @param {number} [perPage=30] - The number of repos per page.
 * @returns {Promise<Array>} An array of repository objects.
 */
async function fetchUserRepos(username, page = 1, perPage = 30) {
  const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=${perPage}&page=${page}&sort=updated`;
  const response = await fetch(url, { headers: getHeaders() });
  return handleResponse(response);
}

module.exports = {
  fetchUserProfile,
  fetchUserRepos
};
