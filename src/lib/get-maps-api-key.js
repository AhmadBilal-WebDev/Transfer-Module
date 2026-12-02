import { decryptMapsKey } from "@/lib/decrypt-maps-key";

/** @type {{ key: string, expiresAt: number } | null} */
let cached = null;

/**
 * Fetch + decrypt Google Maps frontend key from Laravel.
 * Server-only. Cached until envelope/payload expiry (60s safety buffer).
 * @returns {Promise<string>}
 */
export async function getMapsApiKey() {
  const now = Math.floor(Date.now() / 1000);
  if (cached?.key && cached.expiresAt > now + 60) {
    return cached.key;
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
  }

  const endpoint = `${baseUrl}/api/google-maps/frontend-key`;
  const response = await fetch(endpoint, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Laravel Maps key request failed");
  }

  const body = await response.json();
  if (body.status !== "success" || !body.data) {
    throw new Error("Laravel returned an invalid Maps key response");
  }

  const decrypted = decryptMapsKey(body.data);
  cached = {
    key: decrypted.key,
    expiresAt: decrypted.expiresAt,
  };
  return decrypted.key;
}
