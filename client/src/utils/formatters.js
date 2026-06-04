/**
 * Formats a date string into a human-readable date.
 * Example: "2024-01-12T00:00:00Z" -> "Jan 12, 2024"
 *
 * @param {string} dateString - The ISO date string to format.
 * @returns {string} The formatted date string.
 */
export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
}

/**
 * Formats a large number with a compact notation suffix (e.g. 1.2K).
 *
 * @param {number} n - The number to format.
 * @returns {string} The formatted number.
 */
export function formatNumber(n) {
  if (n === null || n === undefined) return '0';
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    compactDisplay: 'short'
  }).format(n);
}

/**
 * Returns a relative time string (e.g., "3 days ago", "2 months ago").
 *
 * @param {string} dateString - The ISO date string.
 * @returns {string} The relative time string.
 */
export function timeAgo(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  let interval = Math.floor(seconds / 31536000);
  if (interval >= 1) {
    return interval + (interval === 1 ? ' year ago' : ' years ago');
  }
  
  interval = Math.floor(seconds / 2592000);
  if (interval >= 1) {
    return interval + (interval === 1 ? ' month ago' : ' months ago');
  }
  
  interval = Math.floor(seconds / 86400);
  if (interval >= 1) {
    return interval + (interval === 1 ? ' day ago' : ' days ago');
  }
  
  interval = Math.floor(seconds / 3600);
  if (interval >= 1) {
    return interval + (interval === 1 ? ' hour ago' : ' hours ago');
  }
  
  interval = Math.floor(seconds / 60);
  if (interval >= 1) {
    return interval + (interval === 1 ? ' minute ago' : ' minutes ago');
  }
  
  return Math.floor(seconds) + ' seconds ago';
}
