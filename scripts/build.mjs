// Minimaler Build für die daniel-nimmrichter.at Landingpage:
// kopiert die statischen Dateien (Root) nach dist/
import { cp, rm, mkdir } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "dist");

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

const { readdir } = await import("node:fs/promises");
const skip = new Set(["dist", "dist-firebase", "src", "node_modules", ".git", ".gitmodules", ".wrangler", ".gitignore", "vt-website", "scripts", "package.json", "package.json.bak", "wrangler.toml", "AGENTS.md", "AGENTS.md.bak", "CLAUDE.md", "CLAUDE.md.bak", "README.md", "README.md.bak"]);
for (const entry of await readdir(root)) {
  if (skip.has(entry)) continue;
  await cp(resolve(root, entry), resolve(out, entry), { recursive: true });
}
console.log("Landingpage build created in dist/");
