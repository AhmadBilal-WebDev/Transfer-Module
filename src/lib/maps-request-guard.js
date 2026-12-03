/**
 * Allow only same-origin browser requests for Maps proxy routes.
 * @param {Request} request
 * @returns {boolean}
 */
export function isSameOriginMapsRequest(request) {
  const host = request.headers.get("host");
  if (!host) return false;

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== host) return false;
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      if (new URL(referer).host !== host) return false;
    } catch {
      return false;
    }
  }

  // Script/img navigations usually send Referer; block obvious cross-site tools with neither
  // when an Origin is missing but Sec-Fetch-Site says cross-site.
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") return false;

  return true;
}
