import { getMapsApiKey } from "@/lib/get-maps-api-key";
import { isSameOriginMapsRequest } from "@/lib/maps-request-guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function parseCoord(value, maxAbs = 180) {
  const n = Number(value);
  if (!Number.isFinite(n) || Math.abs(n) > maxAbs) return null;
  return n;
}

async function fetchDirectionsPolyline(origin, destination, key) {
  const params = new URLSearchParams({
    origin,
    destination,
    mode: "driving",
    key,
  });
  const response = await fetch(
    `https://maps.googleapis.com/maps/api/directions/json?${params}`,
    { cache: "no-store" },
  );
  if (!response.ok) return null;
  const data = await response.json().catch(() => null);
  return data?.routes?.[0]?.overview_polyline?.points || null;
}

export async function GET(request) {
  if (!isSameOriginMapsRequest(request)) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const mode = searchParams.get("mode") === "directions" ? "directions" : "view";
    const width = Math.min(1280, Math.max(200, Number(searchParams.get("w")) || 640));
    const height = Math.min(1280, Math.max(160, Number(searchParams.get("h")) || 360));
    const key = await getMapsApiKey();

    const staticParams = new URLSearchParams({
      size: `${width}x${height}`,
      scale: "2",
      maptype: "roadmap",
      key,
    });

    if (mode === "directions") {
      const originLat = parseCoord(searchParams.get("originLat"), 90);
      const originLng = parseCoord(searchParams.get("originLng"), 180);
      const destLat = parseCoord(searchParams.get("destLat"), 90);
      const destLng = parseCoord(searchParams.get("destLng"), 180);

      if (
        originLat == null ||
        originLng == null ||
        destLat == null ||
        destLng == null
      ) {
        return Response.json({ error: "Invalid coordinates" }, { status: 400 });
      }

      const origin = `${originLat},${originLng}`;
      const destination = `${destLat},${destLng}`;

      staticParams.append("markers", `color:0x2f9e44|label:A|${origin}`);
      staticParams.append("markers", `color:0xe03131|label:B|${destination}`);

      const polyline = await fetchDirectionsPolyline(origin, destination, key);
      if (polyline) {
        staticParams.append("path", `weight:4|color:0x014B95ff|enc:${polyline}`);
      } else {
        staticParams.append(
          "path",
          `weight:3|color:0x014B95ff|${origin}|${destination}`,
        );
      }
    } else {
      const lat = parseCoord(searchParams.get("lat"), 90);
      const lng = parseCoord(searchParams.get("lng"), 180);
      const zoom = Math.min(20, Math.max(1, Number(searchParams.get("zoom")) || 14));

      if (lat == null || lng == null) {
        return Response.json({ error: "Invalid coordinates" }, { status: 400 });
      }

      staticParams.set("center", `${lat},${lng}`);
      staticParams.set("zoom", String(zoom));
      staticParams.append("markers", `color:0x014B95|${lat},${lng}`);
    }

    const upstream = await fetch(
      `https://maps.googleapis.com/maps/api/staticmap?${staticParams.toString()}`,
      { cache: "no-store" },
    );

    if (!upstream.ok) {
      return Response.json({ error: "Map preview failed" }, { status: 502 });
    }

    const bytes = await upstream.arrayBuffer();
    const contentType = upstream.headers.get("content-type") || "image/png";

    return new Response(bytes, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "private, max-age=300",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("maps preview error:", error);
    return Response.json({ error: "Unable to load map preview" }, { status: 500 });
  }
}
