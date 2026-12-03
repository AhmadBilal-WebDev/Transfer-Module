/**
 * Same-origin map preview URLs (no Google key in the browser).
 * Served by `/api/maps/preview` which attaches the key server-side.
 */

function coord(value) {
  const n = Number(value);
  return Number.isFinite(n) ? String(n) : "";
}

/**
 * @param {{
 *   mode: 'directions' | 'view',
 *   originLat?: string|number,
 *   originLng?: string|number,
 *   destLat?: string|number,
 *   destLng?: string|number,
 *   lat?: string|number,
 *   lng?: string|number,
 *   zoom?: number,
 *   w?: number,
 *   h?: number,
 * }} opts
 */
export function buildMapsPreviewSrc(opts) {
  const width = Math.min(1280, Math.max(200, Number(opts.w) || 640));
  const height = Math.min(1280, Math.max(160, Number(opts.h) || 360));

  const params = new URLSearchParams();
  params.set("mode", opts.mode === "directions" ? "directions" : "view");
  params.set("w", String(width));
  params.set("h", String(height));

  if (opts.mode === "directions") {
    params.set("originLat", coord(opts.originLat));
    params.set("originLng", coord(opts.originLng));
    params.set("destLat", coord(opts.destLat));
    params.set("destLng", coord(opts.destLng));
  } else {
    params.set("lat", coord(opts.lat));
    params.set("lng", coord(opts.lng));
    params.set(
      "zoom",
      String(Math.min(20, Math.max(1, Number(opts.zoom) || 14))),
    );
  }

  return `/api/maps/preview?${params.toString()}`;
}

/**
 * Keyless fallback embed (used only if static preview fails).
 * Does not use the Maps API key.
 */
export function buildKeylessMapsEmbedSrc(opts) {
  if (opts.mode === "directions") {
    const oLat = coord(opts.originLat);
    const oLng = coord(opts.originLng);
    const dLat = coord(opts.destLat);
    const dLng = coord(opts.destLng);
    if (!oLat || !oLng || !dLat || !dLng) return null;
    return `https://www.google.com/maps?saddr=${oLat},${oLng}&daddr=${dLat},${dLng}&output=embed`;
  }

  const lat = coord(opts.lat);
  const lng = coord(opts.lng);
  if (!lat || !lng) return null;
  const zoom = Math.min(20, Math.max(1, Number(opts.zoom) || 14));
  return `https://www.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`;
}
