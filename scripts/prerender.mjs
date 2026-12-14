// Genera las páginas como HTML estático después de compilar (solo con el preset de Netlify).
// Las páginas no dependen de datos del servidor: el progreso vive en el dispositivo. Servirlas
// desde el CDN evita despertar una función en cada visita, que era lo que más demoraba.
import { mkdir, writeFile, readFile, access } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const raiz = process.cwd();
const ssr = path.join(raiz, ".netlify/functions-internal/server/_ssr/ssr.mjs");
const salida = path.join(raiz, "dist");
// Si el sitio cuelga de una subruta (GitHub Pages: /aula-docente/), las páginas se piden con ella.
const base = (process.env.SITE_BASE ?? "/").replace(/\/$/, "");

try {
  await access(ssr);
} catch {
  console.log("[prerender] No hay salida de Netlify; se omite.");
  process.exit(0);
}

const modulo = await import(pathToFileURL(ssr).href);
const servicio = modulo.default ?? modulo;

const rutas = [
  "/",
  "/ensayo",
  "/practicar",
  "/biblioteca",
  "/temario",
  "/progreso",
  "/news",
  "/datos",
  "/especialidades",
  ...(process.env.PRERENDER_EXTRA?.split(",").filter(Boolean) ?? []),
];

let fallos = 0;
for (const ruta of rutas) {
  const res = await servicio.fetch(
    new Request(`http://localhost${base}${ruta === "/" ? "/" : ruta}`),
  );
  const html = await res.text();
  if (res.status !== 200 || !html.startsWith("<!DOCTYPE html>")) {
    console.error(`[prerender] ${ruta} respondió ${res.status}`);
    fallos++;
    continue;
  }
  const destino = path.join(salida, ruta === "/" ? "" : ruta, "index.html");
  await mkdir(path.dirname(destino), { recursive: true });
  await writeFile(destino, html);
  console.log(
    `[prerender] ${ruta} -> ${path.relative(raiz, destino)} (${(html.length / 1024).toFixed(1)} kB)`,
  );
}
// GitHub Pages y Cloudflare Pages muestran 404.html en las direcciones que no existen (con estado
// 404): se deja la página de inicio. Sin este archivo, Cloudflare trataría el sitio como una
// aplicación de una sola página y respondería 200 con el inicio en cualquier dirección.
await writeFile(path.join(salida, "404.html"), await readFile(path.join(salida, "index.html")));
// Solo GitHub Pages necesita saltarse Jekyll.
if (process.env.SITE_BASE) {
  await writeFile(path.join(salida, ".nojekyll"), "");
}
if (fallos) process.exit(1);
