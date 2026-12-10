import { resolve } from "node:path";
import ssg from "@hono/vite-ssg";
import tailwindcss from "@tailwindcss/vite";
import honox from "honox/vite";
import client from "honox/vite/client";
import { defineConfig } from "vite";

const root = import.meta.dirname;
const outDir = resolve(root, "..", "pages");
const entry = resolve(root, "app", "server.ts");

// The slide decks are built into ../pages by `vertical-slides buildAll` first.
// This site is rendered on top of that output, so never empty the directory.
export default defineConfig(({ mode }) => {
  // Two-pass build: the client pass emits CSS (with a manifest), then the SSG
  // pass renders HTML that references it.
  if (mode === "client") {
    return {
      root,
      build: { outDir, emptyOutDir: false },
      plugins: [tailwindcss(), client({ input: ["/app/style.css"] })],
    };
  }
  return {
    root,
    build: { outDir, emptyOutDir: false },
    // honox sets ssr.noExternal: true; keep CommonJS-only deps external so
    // they load through Node's require instead of the ESM module runner.
    ssr: { external: ["gray-matter"] },
    plugins: [
      tailwindcss(),
      honox({ client: { input: ["/app/style.css"] } }),
      ssg({ entry }),
    ],
  };
});
