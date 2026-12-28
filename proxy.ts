/**
 * Vercel keeps assets of earlier deployments reachable at their old URLs. The
 * site has no JPEGs now, so refuse those requests and their resized copies.
 * The matcher limits this to JPEG addresses; other requests never run it.
 */
export function proxy() {
  return new Response(null, { status: 410, headers: { "Cache-Control": "no-store" } });
}

export const config = {
  matcher: [
    "/_next/static/:file(.*\\.jpe?g)",
    {
      source: "/_next/image",
      has: [{ type: "query", key: "url", value: ".*\\.jpe?g.*" }],
    },
  ],
};
