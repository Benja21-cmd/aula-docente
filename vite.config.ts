import path from "node:path";
import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// Dónde se publica: Netlify por defecto. Para otro destino define NITRO_PRESET al compilar
// (por ejemplo "vercel", "cloudflare-module" o "node-server").
const DEPLOY_PRESET = process.env["NITRO_PRESET"] ?? "netlify";

// Dirección base del sitio. En GitHub Pages cuelga de "/aula-docente/"; en Netlify, de la raíz.
const BASE = process.env["SITE_BASE"] ?? "/";

export default defineConfig(({ command, mode }) => {
  // Expone las variables VITE_* también al código que corre en el servidor.
  const viteEnv = loadEnv(mode, process.cwd(), "VITE_");
  const define = Object.fromEntries(
    Object.entries(viteEnv).map(([key, value]) => [
      `import.meta.env.${key}`,
      JSON.stringify(value),
    ]),
  );

  return {
    base: BASE,
    define,
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        // Usa src/server.ts como entrada del servidor (envoltorio con página de error SSR).
        server: { entry: "server" },
        importProtection: {
          behavior: "error",
          client: { files: ["**/server/**"], specifiers: ["server-only"] },
        },
      }),
      // Nitro solo empaqueta el servidor al compilar; en desarrollo no hace falta.
      ...(command === "build"
        ? [
            nitro({
              preset: DEPLOY_PRESET,
              // Las imágenes de preguntas casi no cambian: que el navegador las guarde una semana.
              routeRules: {
                "/ecep/**": { headers: { "cache-control": "public, max-age=604800" } },
                "/favicon.png": { headers: { "cache-control": "public, max-age=604800" } },
              },
            }),
          ]
        : []),
      viteReact(),
    ],
    resolve: {
      alias: { "@": path.resolve(process.cwd(), "src") },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    server: { host: true, port: 8080 },
  };
});
