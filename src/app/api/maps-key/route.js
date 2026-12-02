import { getMapsApiKey } from "@/lib/get-maps-api-key";

const responseHeaders = {
  "Cache-Control": "no-store, private",
};

export async function GET() {
  try {
    const key = await getMapsApiKey();
    return Response.json({ key }, { headers: responseHeaders });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to retrieve the Maps key";

    const status =
      message.includes("not configured") || message.includes("must decode")
        ? 500
        : 502;

    return Response.json(
      { error: message },
      { status, headers: responseHeaders },
    );
  }
}
