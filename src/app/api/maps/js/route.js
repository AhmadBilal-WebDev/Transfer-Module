import { getMapsApiKey } from "@/lib/get-maps-api-key";
import { isSameOriginMapsRequest } from "@/lib/maps-request-guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Same-origin Google Maps JS bootstrap.
 * Browser requests `/api/maps/js?libraries=places&callback=...` — the API key
 * is attached only on the server when fetching Google.
 */
export async function GET(request) {
  if (!isSameOriginMapsRequest(request)) {
    return new Response("Forbidden", { status: 403 });
  }

  try {
    const key = await getMapsApiKey();
    const incoming = new URL(request.url);
    const libraries = incoming.searchParams.get("libraries") || "places";
    const callback = incoming.searchParams.get("callback") || "";
    const language = incoming.searchParams.get("language") || "";
    const v = incoming.searchParams.get("v") || "weekly";

    const googleParams = new URLSearchParams({
      key,
      v,
      libraries,
    });
    if (callback) googleParams.set("callback", callback);
    if (language) googleParams.set("language", language);

    const upstream = await fetch(
      `https://maps.googleapis.com/maps/api/js?${googleParams.toString()}`,
      {
        cache: "no-store",
        headers: {
          Accept: "application/javascript,*/*",
          "User-Agent": request.headers.get("user-agent") || "Mozilla/5.0",
        },
      },
    );

    if (!upstream.ok) {
      return new Response("Maps bootstrap failed", { status: 502 });
    }

    const body = await upstream.text();

    return new Response(body, {
      status: 200,
      headers: {
        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": "private, max-age=1800",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("maps js proxy error:", error);
    return new Response("Unable to load Maps", { status: 500 });
  }
}
