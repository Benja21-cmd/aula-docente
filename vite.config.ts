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

  // Servicios externos que el sitio necesita contactar: la hoja de Google (registro, reportes y
  // calificación; Apps Script redirige a googleusercontent.com) y la analítica PostHog.
  const hostPosthog = viteEnv["VITE_POSTHOG_HOST"] || "https://us.i.posthog.com";
  const origenPosthog = (() => {
    try {
      return new URL(hostPosthog).origin;
    } catch {
      return "https://us.i.posthog.com";
    }
  })();
  const origenPosthogAssets = origenPosthog.replace(".i.posthog.com", "-assets.i.posthog.com");
  const conectar = [
    "'self'",
    "https://script.google.com",
    "https://script.googleusercontent.com",
    origenPosthog,
    origenPosthogAssets,
  ].join(" ");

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
                // Cabeceras de seguridad para todo el sitio. Si más adelante se conecta Supabase u otro
                // servicio, hay que agregar su dirección a connect-src.
                "/**": {
                  headers: {
                    "x-content-type-options": "nosniff",
                    "x-frame-options": "DENY",
                    "referrer-policy": "strict-origin-when-cross-origin",
                    "permissions-policy": "camera=(), microphone=(), geolocation=()",
                    "strict-transport-security": "max-age=31536000",
                    "content-security-policy": [
                      "default-src 'self'",
                      `script-src 'self' 'unsafe-inline' ${origenPosthogAssets}`,
                      "style-src 'self' 'unsafe-inline'",
                      "img-src 'self' data: blob:",
                      "font-src 'self' data:",
                      `connect-src ${conectar}`,
                      "object-src 'none'",
                      "base-uri 'self'",
                      "form-action 'self'",
                      "frame-ancestors 'none'",
                    ].join("; "),
                  },
                },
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
