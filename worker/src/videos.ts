import type { Env } from "./env";

/** Only these folders of the bucket are public. */
const PREFIXES = ["public/home/assets/videos/", "webflow/", "wix/"];

/** Serves a video from R2. Returns null for any other request, so the lead routes carry on. */
export async function serveVideo(request: Request, env: Env, url: URL): Promise<Response | null> {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  let key: string;
  try {
    key = decodeURIComponent(url.pathname.slice(1));
  } catch {
    return null;
  }
  if (!key.endsWith(".mp4") || !PREFIXES.some((prefix) => key.startsWith(prefix))) return null;

  if (request.method === "HEAD") {
    const head = await env.VIDEOS.head(key);
    return head ? new Response(null, { headers: videoHeaders(head, head.size) }) : new Response(null, { status: 404 });
  }

  let object: R2ObjectBody | R2Object | null;
  try {
    object = await env.VIDEOS.get(key, { range: request.headers, onlyIf: request.headers });
  } catch {
    return new Response(null, { status: 416 });
  }
  if (!object) return new Response("Not found", { status: 404 });
  if (!("body" in object)) return new Response(null, { status: 304, headers: videoHeaders(object, 0) });

  const asked = request.headers.get("range");
  if (!asked || !object.range) return new Response(object.body, { headers: videoHeaders(object, object.size) });

  // R2 answers a start past the end with the whole file. Say the range cannot be met instead.
  const from = /^bytes=(\d+)-/.exec(asked)?.[1];
  if (from !== undefined && Number(from) >= object.size) {
    await object.body.cancel();
    return new Response(null, { status: 416, headers: { "content-range": `bytes */${object.size}` } });
  }

  const range = object.range as { offset?: number; length?: number; suffix?: number };
  const start = range.suffix === undefined ? range.offset ?? 0 : Math.max(object.size - range.suffix, 0);
  const length = range.suffix === undefined ? range.length ?? object.size - start : object.size - start;
  const headers = videoHeaders(object, length);
  headers.set("content-range", `bytes ${start}-${start + length - 1}/${object.size}`);
  return new Response(object.body, { status: 206, headers });
}

function videoHeaders(object: R2Object, length: number) {
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  if (!headers.has("content-type")) headers.set("content-type", "video/mp4");
  headers.set("etag", object.httpEtag);
  headers.set("accept-ranges", "bytes");
  headers.set("cache-control", "public, max-age=86400");
  if (length) headers.set("content-length", String(length));
  return headers;
}
