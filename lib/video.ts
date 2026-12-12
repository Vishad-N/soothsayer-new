/**
 * Where a video file plays from. The files are not part of this site. Until they are uploaded to
 * Cloudflare R2 they play from the old server, the last thing this site still needs from it; set
 * NEXT_PUBLIC_VIDEO_BASE_URL to the R2 address to move them. content/video-urls.json can give a
 * single video its own address.
 */
import ADDRESSES from "@/content/video-urls.json";

export const VIDEO_PATH = "/public/home/assets/videos/";

const BASE = (process.env.NEXT_PUBLIC_VIDEO_BASE_URL || "https://soothsayeranalytics.com").replace(/\/+$/, "");

const WEBFLOW = "https://cdn.prod.website-files.com/6687c738a732506c2bf59c22/";
const wix = (id: string) => [`https://video.wixstatic.com/video/${id}/1080p/mp4/file.mp4`, `wix/${id}.mp4`];
const webflow = (name: string, key: string) => [`${WEBFLOW}${name}-transcode.mp4`, `webflow/${key}.mp4`];

/** Videos that live on other hosts, and the key each has in the bucket. */
const ELSEWHERE = Object.fromEntries([
  webflow("66881e933d75a27701aac5a3_Banner%20Video", "66881e933d75a27701aac5a3_Banner-Video"),
  webflow("668d1ff63a092ee19d76715d_Mobile%20Banner", "668d1ff63a092ee19d76715d_Mobile-Banner"),
  webflow("66abcff94f9872f7303a240e_Banner%204", "66abcff94f9872f7303a240e_Banner-4"),
  webflow("66b3b2957fb5fd731f6baeac_Event%20Banner", "66b3b2957fb5fd731f6baeac_Event-Banner"),
  webflow("686fa65073c73c3cd80b029c_file%20%283%29", "686fa65073c73c3cd80b029c_file-3"),
  wix("53d759_a44cd6d4e1a34ea6a07949c89b1bbb07"),
  wix("53d759_e3ef32f725f341fc9f5618ac23ab7cdb"),
  wix("53d759_20c83685cc3745c2bea7ec3836421422"),
  wix("53d759_72d4b02db81f42b5bbb9e52af564a647"),
]) as Record<string, string>;

/** A video from another host: it plays from the bucket once NEXT_PUBLIC_VIDEO_BASE_URL is set. */
export function movedUrl(url: string): string {
  const key = ELSEWHERE[url];
  return key && process.env.NEXT_PUBLIC_VIDEO_BASE_URL ? `${BASE}/${key}` : url;
}

/** `path` is the file's path on the old site, encoded or not, with any ?query or #fragment it needs. */
export function videoUrl(path: string): string {
  const cut = path.search(/[?#]/);
  const file = decodeURIComponent(cut < 0 ? path : path.slice(0, cut));
  const rest = cut < 0 ? "" : path.slice(cut);
  const own = (ADDRESSES as Record<string, string>)[file];
  if (own?.startsWith("https://")) return own + rest;
  return BASE + file.split("/").map(encodeURIComponent).join("/") + rest;
}
