"use client";

import { useEffect, useState } from "react";
import { lockMapsApiKey, getLockedMapsApiKey } from "@/lib/googleMapsLoader";

/** @type {{ key: string, fetchedAt: number } | null} */
let memoryCache = null;
/** @type {Promise<string> | null} */
let inflight = null;

const CACHE_TTL_MS = 45 * 60 * 1000; // refresh before typical 1h expiry

async function fetchMapsKey() {
  const locked = getLockedMapsApiKey();
  if (locked) return locked;

  if (memoryCache?.key && Date.now() - memoryCache.fetchedAt < CACHE_TTL_MS) {
    return lockMapsApiKey(memoryCache.key);
  }

  if (!inflight) {
    inflight = fetch("/api/maps-key", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data?.key) {
          throw new Error(data?.error || "Maps key request failed");
        }
        memoryCache = { key: data.key, fetchedAt: Date.now() };
        return lockMapsApiKey(data.key);
      })
      .finally(() => {
        inflight = null;
      });
  }

  return inflight;
}

/**
 * Client hook: loads Google Maps API key from `/api/maps-key`
 * (Laravel encrypted key → Next decrypt).
 */
export default function useGoogleMapsKey() {
  const [mapsApiKey, setMapsApiKey] = useState(
    () => getLockedMapsApiKey() || memoryCache?.key || "",
  );
  const [loading, setLoading] = useState(!getLockedMapsApiKey() && !memoryCache?.key);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setLoading(true);
        setError(null);
        const key = await fetchMapsKey();
        if (!cancelled) setMapsApiKey(key);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Maps key request failed");
          // Never clear a key that already locked the Google loader
          const existing = getLockedMapsApiKey() || memoryCache?.key || "";
          if (!existing) setMapsApiKey("");
          else setMapsApiKey(existing);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return { mapsApiKey, loading, error };
}
