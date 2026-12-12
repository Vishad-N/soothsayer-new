/**
 * Uploads a folder of videos to the R2 bucket, or checks what the worker serves against that folder.
 * The path of each file inside the folder is its key in the bucket.
 *
 *   npm run videos -- <folder>                    upload to the real bucket
 *   npm run videos -- <folder> --check <url>      compare every file with what the worker at <url> serves
 *   npm run videos -- <folder> --local            upload to Wrangler's local test bucket
 */
import { spawnSync } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const BUCKET = "soothsayer-videos";
const worker = fileURLToPath(new URL("..", import.meta.url));
const wrangler = join(worker, "node_modules", "wrangler", "bin", "wrangler.js");

const [folder, ...options] = process.argv.slice(2);
if (!folder || folder.startsWith("--")) {
  console.error("usage: npm run videos -- <folder> [--check <worker url> | --local]");
  process.exit(2);
}

const files = readdirSync(folder, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith(".mp4"))
  .map((entry) => {
    const path = join(entry.parentPath, entry.name);
    return { path, key: relative(folder, path).split(sep).join("/"), size: statSync(path).size };
  });
if (!files.length) {
  console.error(`no .mp4 files in ${folder}`);
  process.exit(2);
}

/** No shell, so names with spaces, & or brackets reach Wrangler unchanged. */
function upload({ path, key }, local) {
  const args = ["r2", "object", "put", `${BUCKET}/${key}`, "--file", path, "--content-type", "video/mp4", local ? "--local" : "--remote"];
  const run = spawnSync(process.execPath, [wrangler, ...args], { cwd: worker, encoding: "utf8" });
  return run.status === 0 ? "" : `${run.stderr}${run.stdout}`.trim().split("\n").slice(-6).join("\n");
}

async function served(base, { key, size }) {
  const url = `${base.replace(/\/+$/, "")}/${key.split("/").map(encodeURIComponent).join("/")}`;
  try {
    const res = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(30_000) });
    if (!res.ok) return `status ${res.status}`;
    const length = Number(res.headers.get("content-length"));
    return length === size ? "" : `size ${length}, expected ${size}`;
  } catch (error) {
    return error.message;
  }
}

const check = options.indexOf("--check");
const base = check < 0 ? "" : options[check + 1];
if (check >= 0 && !base) {
  console.error("--check needs the worker URL");
  process.exit(2);
}

const failed = [];
for (const [index, file] of files.entries()) {
  let problem;
  if (base) problem = await served(base, file);
  else {
    const local = options.includes("--local");
    problem = upload(file, local);
    if (problem) problem = upload(file, local); // one retry
  }
  console.log(`${index + 1}/${files.length} ${problem ? "FAIL" : "ok"} ${file.key}`);
  if (problem) {
    console.log(problem);
    failed.push(file.key);
    // nothing will work without a sign-in or R2, so do not repeat the same error for every file
    if (!base && failed.length === 3 && index === 2) break;
  }
}
console.log(failed.length ? `${failed.length} failed` : `all ${files.length} files ${base ? "match" : "uploaded"}`);
process.exit(failed.length ? 1 : 0);
