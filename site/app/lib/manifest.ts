import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Manifest } from "vite";

const manifestPath = resolve(
  import.meta.dirname,
  "..",
  "..",
  "..",
  "pages",
  ".vite",
  "manifest.json",
);

/**
 * honox's <Link> looks for the client manifest under /dist inside the Vite
 * root, but this site writes into ../pages, so hand the manifest over
 * explicitly. Returns undefined in dev, where <Link> does not need it.
 */
export function readClientManifest(): Manifest | undefined {
  if (!existsSync(manifestPath)) return undefined;
  return JSON.parse(readFileSync(manifestPath, "utf-8")) as Manifest;
}
