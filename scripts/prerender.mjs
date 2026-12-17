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

// Cada especialidad tiene su propia página (con título y descripción propios), así Google puede
// encontrarla y se sirve con estado 200 aunque se recargue. El módulo solo tiene datos y tipos.
const { SPECIALTIES } = await import(
  pathToFileURL(path.join(raiz, "src/data/specialties.ts")).href
);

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
  ...SPECIALTIES.map((e) => `/especialidades/${e.id}`),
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
// Mapa del sitio para Google: solo las páginas con contenido propio (las pantallas de uso personal,
// como Practicar o Progreso, van con noindex). Se omite en GitHub Pages, que no es la dirección
// pública. Las especialidades "próximamente" quedan fuera hasta que tengan preguntas.
if (!process.env.SITE_BASE) {
  const sitio = (process.env.VITE_SITE_URL || "https://www.deprofe.cl").replace(/\/+$/, "");
  const hoy = new Date().toISOString().slice(0, 10);
  const urls = [
    ["/", "1.0"],
    ["/especialidades", "0.8"],
    ["/temario", "0.6"],
    ...SPECIALTIES.filter((e) => e.active).map((e) => [`/especialidades/${e.id}`, "0.7"]),
  ];
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map(
        ([ruta, prioridad]) =>
          `  <url><loc>${sitio}${ruta === "/" ? "/" : `${ruta}/`}</loc><lastmod>${hoy}</lastmod><priority>${prioridad}</priority></url>`,
      )
      .join("\n") +
    `\n</urlset>\n`;
  await writeFile(path.join(salida, "sitemap.xml"), xml);
  console.log(`[prerender] sitemap.xml con ${urls.length} direcciones`);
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
