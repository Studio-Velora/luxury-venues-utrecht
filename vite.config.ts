// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

import vercel from "./vercel.json";

// De build kiest zelf waarvoor hij bouwt: op Vercel voor Vercel, overal anders voor Cloudflare
// Workers (wrangler.jsonc). Vercel haalt de beveiligingsheaders uit vercel.json. Cloudflare kent dat
// bestand niet, dus daar geeft Nitro dezelfde headers mee. In de Lovable-editor blijven ze weg:
// X-Frame-Options zou de voorvertoning daar blokkeren.
const env = process.env;
const onVercel = !!env["VERCEL"];
const inLovable = env["LOVABLE_SANDBOX"] === "1" || !!env["DEV_SERVER__PROJECT_PATH"];
const headers = Object.fromEntries(
  vercel.headers.flatMap((rule) => rule.headers.map(({ key, value }) => [key, value])),
);
const nitro = {
  cloudflare: { nodeCompat: true, deployConfig: true },
  ...(onVercel || inLovable ? {} : { routeRules: { "/**": { headers } } }),
};

export default defineConfig({
  nitro,
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
