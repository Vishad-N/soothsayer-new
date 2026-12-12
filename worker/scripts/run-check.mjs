import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import * as esbuild from "esbuild";

await esbuild.build({
  entryPoints: ["src/self-check.ts"],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: "dist-check.mjs",
  external: ["postgres"],
  loader: { ".sql": "text" },
});

const result = spawnSync(process.execPath, ["dist-check.mjs"], { stdio: "inherit" });
rmSync("dist-check.mjs", { force: true });
process.exit(result.status ?? 1);
