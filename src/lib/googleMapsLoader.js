/**
 * Shared Google Maps JS API loader options for @react-google-maps/api.
 * Keep these stable — changing apiKey/libraries after first load throws:
 * "Loader must not be called again with different options."
 */

export const GOOGLE_MAPS_SCRIPT_ID = 'google-maps-script';

/** Must be a module-level constant (never inline `['places']` in a component). */
export const GOOGLE_MAPS_LIBRARIES = ['places'];

/** First non-empty key wins for the lifetime of this JS realm. */
let lockedMapsApiKey = '';

/**
 * Lock the first real Maps API key so useJsApiLoader always sees the same options.
 * @param {string} key
 * @returns {string}
 */
export function lockMapsApiKey(key) {
  const next = String(key || '').trim();
  if (!lockedMapsApiKey && next) {
    lockedMapsApiKey = next;
  }
  return lockedMapsApiKey || next;
}

export function getLockedMapsApiKey() {
  return lockedMapsApiKey;
}
