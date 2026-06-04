/**
 * Simple in-memory cache using a Map.
 * Stores entries with a timestamp for TTL validation.
 */
class InMemoryCache {
  constructor() {
    this.cache = new Map();
  }

  /**
   * Set a key in the cache with the current timestamp.
   * @param {string} key - Cache key.
   * @param {any} data - Data to cache.
   */
  set(key, data) {
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    });
  }

  /**
   * Get a key from the cache if it hasn't expired.
   * @param {string} key - Cache key.
   * @param {number} ttlMs - Time to live in milliseconds.
   * @returns {any|null} The cached data or null if not found/expired.
   */
  get(key, ttlMs) {
    const entry = this.cache.get(key);
    if (!entry) return null;

    if (Date.now() - entry.timestamp < ttlMs) {
      return entry.data;
    }

    // Expired, clean it up
    this.cache.delete(key);
    return null;
  }

  /**
   * Delete a key from the cache.
   * @param {string} key - Cache key.
   */
  clear(key) {
    this.cache.delete(key);
  }
}

// Export a single shared instance (singleton pattern)
module.exports = new InMemoryCache();
