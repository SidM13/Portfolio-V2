// GitHub Pages build of the Lovable "Siddharth Growth Story" site (Version 2).
// Served at https://sidm13.github.io/Portfolio-V2/ as static files:
//   - nitro: false  -> no Cloudflare server bundle, client files only
//   - prerender "/" -> real HTML for the home page (good for SEO and first paint)
//   - spa shell     -> fallback page copied to 404.html by the deploy workflow
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const BASE_PATH = "/Portfolio-V2/";

export default defineConfig({
  nitro: false,
  vite: { base: BASE_PATH },
  tanstackStart: {
    server: { entry: "server" },
    spa: { enabled: true },
    prerender: { enabled: true, crawlLinks: false, failOnError: true },
    pages: [{ path: "/" }],
  },
});
