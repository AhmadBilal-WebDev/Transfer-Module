/**
 * Shared Google Maps JS loader — key stays on the server.
 * Browser only loads `/api/maps/js` (same-origin proxy).
 */

export const GOOGLE_MAPS_SCRIPT_ID = "google-maps-script";

/** Must be a module-level constant (never inline `['places']` in a component). */
export const GOOGLE_MAPS_LIBRARIES = ["places"];

export const GOOGLE_MAPS_PROXY_SRC = "/api/maps/js";

let loadPromise = null;
let mapsReady = false;

export function isGoogleMapsReady() {
  if (mapsReady) return true;
  if (typeof window !== "undefined" && window.google?.maps) {
    mapsReady = true;
    return true;
  }
  return false;
}

/**
 * Load Maps JS via same-origin proxy (API key never appears in the script URL).
 * @param {string[]} [libraries]
 * @returns {Promise<boolean>}
 */
export function loadGoogleMapsScript(libraries = GOOGLE_MAPS_LIBRARIES) {
  if (typeof window === "undefined") {
    return Promise.resolve(false);
  }

  if (isGoogleMapsReady()) {
    return Promise.resolve(true);
  }

  if (loadPromise) return loadPromise;

  loadPromise = new Promise((resolve, reject) => {
    const existing = document.getElementById(GOOGLE_MAPS_SCRIPT_ID);
    if (existing) {
      if (window.google?.maps) {
        mapsReady = true;
        resolve(true);
        return;
      }
      existing.addEventListener("load", () => {
        mapsReady = !!window.google?.maps;
        resolve(mapsReady);
      });
      existing.addEventListener("error", () => {
        loadPromise = null;
        reject(new Error("Google Maps failed to load"));
      });
      return;
    }

    const callbackName = `__gmapsInit_${Date.now()}`;
    window[callbackName] = () => {
      try {
        delete window[callbackName];
      } catch {
        window[callbackName] = undefined;
      }
      mapsReady = !!window.google?.maps;
      if (mapsReady) resolve(true);
      else {
        loadPromise = null;
        reject(new Error("Google Maps loaded without maps namespace"));
      }
    };

    const libs = Array.isArray(libraries)
      ? libraries.join(",")
      : String(libraries || "places");

    const script = document.createElement("script");
    script.id = GOOGLE_MAPS_SCRIPT_ID;
    script.async = true;
    script.defer = true;
    script.src = `${GOOGLE_MAPS_PROXY_SRC}?libraries=${encodeURIComponent(libs)}&callback=${encodeURIComponent(callbackName)}`;
    script.onerror = () => {
      try {
        delete window[callbackName];
      } catch {
        window[callbackName] = undefined;
      }
      loadPromise = null;
      reject(new Error("Google Maps failed to load"));
    };
    document.head.appendChild(script);
  });

  return loadPromise;
}

/**
 * @deprecated Prefer loadGoogleMapsScript — kept so older call sites compile.
 * @param {string} _key
 * @returns {string}
 */
export function lockMapsApiKey(_key) {
  return "";
}

/** @deprecated */
export function getLockedMapsApiKey() {
  return "";
}
