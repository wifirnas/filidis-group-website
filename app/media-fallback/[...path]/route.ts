/**
 * Dev/demo-only media proxy for the public repository.
 *
 * The ~1 GB of project photos and videos under /public/yliko and /public/Video
 * is not committed. next.config.ts rewrites requests for missing files there to
 * this handler, which streams them from MEDIA_FALLBACK_ORIGIN (the live site).
 * In the production deployment the files exist on disk, so this never runs.
 *
 * Why a route handler instead of an external rewrite: folder names are Greek
 * with spaces/commas, and the next/image optimizer forwards them unescaped,
 * which Node's HTTP client rejects. Here each segment is encoded explicitly.
 */

const ALLOWED_ROOTS = new Set(["yliko", "Video"]);
const FORWARDED_HEADERS = [
  "content-type",
  "content-length",
  "content-range",
  "accept-ranges",
  "last-modified",
  "etag",
] as const;

function getOrigin(): string | undefined {
  const raw = process.env.MEDIA_FALLBACK_ORIGIN ?? "https://filidisgroup.gr";
  return raw.trim().replace(/\/$/, "") || undefined;
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const origin = getOrigin();
  const { path } = await params;

  if (!origin || !ALLOWED_ROOTS.has(path[0] ?? "") || path.some((s) => s === "..")) {
    return new Response("Not found", { status: 404 });
  }

  const upstreamUrl = `${origin}/${path.map(encodeURIComponent).join("/")}`;
  const range = request.headers.get("range");

  const upstream = await fetch(upstreamUrl, {
    headers: range ? { range } : undefined,
    cache: "no-store",
  }).catch(() => undefined);

  if (!upstream || (!upstream.ok && upstream.status !== 206)) {
    return new Response("Not found", { status: upstream?.status ?? 502 });
  }

  const headers = new Headers({ "cache-control": "public, max-age=86400" });
  for (const name of FORWARDED_HEADERS) {
    const value = upstream.headers.get(name);
    if (value) headers.set(name, value);
  }

  return new Response(upstream.body, { status: upstream.status, headers });
}
