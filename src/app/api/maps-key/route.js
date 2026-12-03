/**
 * Intentionally disabled: plaintext Maps keys must not be sent to the browser.
 * Use `/api/maps/js` (script bootstrap) and `/api/maps/preview` (static images)
 * which attach the decrypted key only on the server.
 */
export async function GET() {
  return Response.json(
    {
      error:
        "Maps API keys are not exposed to the client. Use /api/maps/js or /api/maps/preview.",
    },
    {
      status: 410,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
