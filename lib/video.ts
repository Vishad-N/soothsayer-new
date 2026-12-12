/**
 * Where a video file plays from. The files are not part of this site. Until they are uploaded to
 * Cloudflare R2 they play from the old server, the last thing this site still needs from it; set
 * NEXT_PUBLIC_VIDEO_BASE_URL to the R2 address to move them. content/video-urls.json can give a
 * single video its own address.
 */
import ADDRESSES from "@/content/video-urls.json";

export const VIDEO_PATH = "/public/home/assets/videos/";

const BASE = (process.env.NEXT_PUBLIC_VIDEO_BASE_URL || "https://soothsayeranalytics.com").replace(/\/+$/, "");

/** `path` is the file's path on the old site, encoded or not, with any ?query or #fragment it needs. */
export function videoUrl(path: string): string {
  const cut = path.search(/[?#]/);
  const file = decodeURIComponent(cut < 0 ? path : path.slice(0, cut));
  const rest = cut < 0 ? "" : path.slice(cut);
  const own = (ADDRESSES as Record<string, string>)[file];
  if (own?.startsWith("https://")) return own + rest;
  return BASE + file.split("/").map(encodeURIComponent).join("/") + rest;
}
