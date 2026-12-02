import { createDecipheriv } from "node:crypto";

/**
 * @typedef {{
 *   version: number,
 *   algorithm: string,
 *   iv: string,
 *   ciphertext: string,
 *   tag: string,
 *   aad: string,
 *   expires_at: number,
 * }} MapsKeyEnvelope
 */

/**
 * Decrypt Laravel AES-256-GCM Maps key envelope.
 * @param {MapsKeyEnvelope} envelope
 * @returns {{ key: string, expiresAt: number }}
 */
export function decryptMapsKey(envelope) {
  if (envelope.version !== 1 || envelope.algorithm !== "A256GCM") {
    throw new Error("Unsupported encrypted Maps key format");
  }

  const now = Math.floor(Date.now() / 1000);

  if (!Number.isFinite(envelope.expires_at) || envelope.expires_at <= now) {
    throw new Error("Encrypted Maps key has expired");
  }

  const encodedKey = process.env.MAPS_KEY_ENCRYPTION_KEY;

  if (!encodedKey) {
    throw new Error("MAPS_KEY_ENCRYPTION_KEY is not configured");
  }

  const key = Buffer.from(encodedKey, "base64");

  if (key.length !== 32) {
    throw new Error("MAPS_KEY_ENCRYPTION_KEY must decode to 32 bytes");
  }

  const iv = Buffer.from(envelope.iv, "base64url");
  const ciphertext = Buffer.from(envelope.ciphertext, "base64url");
  const tag = Buffer.from(envelope.tag, "base64url");
  const aad = Buffer.from(envelope.aad, "base64url");

  if (iv.length !== 12 || tag.length !== 16) {
    throw new Error("Invalid AES-GCM parameters");
  }

  const decipher = createDecipheriv("aes-256-gcm", key, iv, {
    authTagLength: 16,
  });
  decipher.setAAD(aad);
  decipher.setAuthTag(tag);

  const plaintext = Buffer.concat([
    decipher.update(ciphertext),
    decipher.final(),
  ]);
  const payload = JSON.parse(plaintext.toString("utf8"));

  if (
    typeof payload.key !== "string" ||
    payload.key.length === 0 ||
    !Number.isFinite(payload.iat) ||
    !Number.isFinite(payload.exp) ||
    payload.exp <= now
  ) {
    throw new Error("Invalid or expired Maps key payload");
  }

  return {
    key: payload.key,
    expiresAt: Math.min(Number(payload.exp) || 0, Number(envelope.expires_at) || 0),
  };
}
