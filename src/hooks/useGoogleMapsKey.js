"use client";

import { useEffect, useState } from "react";
import {
  isGoogleMapsReady,
  loadGoogleMapsScript,
} from "@/lib/googleMapsLoader";

/**
 * Loads Google Maps JS through `/api/maps/js` (server attaches the key).
 * The browser never receives a plaintext Maps API key.
 */
export default function useGoogleMapsKey() {
  const [mapsReady, setMapsReady] = useState(() => isGoogleMapsReady());
  const [loading, setLoading] = useState(() => !isGoogleMapsReady());
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setLoading(true);
        setError(null);
        await loadGoogleMapsScript();
        if (!cancelled) setMapsReady(true);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Maps failed to load",
          );
          setMapsReady(isGoogleMapsReady());
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    mapsReady,
    loading,
    error,
    /** @deprecated Always empty — key is never sent to the client. Use mapsReady. */
    mapsApiKey: "",
  };
}
