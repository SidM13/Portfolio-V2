// Lovable stores uploaded images in its own storage (/__l5e/assets-v1/...), which only
// exists on the lovable.app domain. Before building for GitHub Pages, download each image
// into public/lovable-assets/ and point the asset JSON at the local copy.
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://siddharth-growth-story.lovable.app";
const BASE = "/Portfolio-V2/";
const ASSET_DIR = "src/assets/portfolio";
const OUT_DIR = "public/lovable-assets";

await mkdir(OUT_DIR, { recursive: true });
const files = (await readdir(ASSET_DIR)).filter((f) => f.endsWith(".asset.json"));
let failed = 0;
for (const file of files) {
  const jsonPath = path.join(ASSET_DIR, file);
  const meta = JSON.parse(await readFile(jsonPath, "utf8"));
  if (!meta.url?.startsWith("/__l5e/")) continue;
  const res = await fetch(ORIGIN + meta.url);
  if (!res.ok) {
    console.error(`FAILED ${res.status} ${meta.url}`);
    failed++;
    continue;
  }
  const name = `${meta.asset_id}-${meta.original_filename}`;
  await writeFile(path.join(OUT_DIR, name), Buffer.from(await res.arrayBuffer()));
  meta.url = `${BASE}lovable-assets/${name}`;
  await writeFile(jsonPath, JSON.stringify(meta, null, 2) + "\n");
  console.log(`ok ${meta.original_filename}`);
}
if (failed) process.exit(1);
