/**
 * Prefijo de la dirección donde vive el sitio. En Netlify es "/", pero en GitHub Pages el sitio
 * cuelga de "/aula-docente/": las imágenes y los enlaces que se escriben con "/…" deben llevarlo.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

/**
 * Las imágenes se publican en AVIF (pesan cerca de la mitad que WebP). Los datos conservan la
 * ruta ".webp" de siempre y aquí se resuelve al archivo real.
 */
export function rutaImagen(ruta: string): string {
  return ruta.endsWith(".webp") ? ruta.slice(0, -5) + ".avif" : ruta;
}

/** Agrega el prefijo del sitio a una ruta absoluta ("/ecep/q/2020-01.webp"). */
export function conBase(ruta: string): string {
  const r = rutaImagen(ruta);
  return r.startsWith("/") && !r.startsWith("//") ? BASE + r : r;
}

/** Ajusta las imágenes y enlaces absolutos que traen los textos de las explicaciones. */
export function htmlConBase(html: string): string {
  const h = html.replace(/(\ssrc="\/[^"]*)\.webp"/g, '$1.avif"');
  if (!BASE) return h;
  return h.replace(/(\s(?:src|href)=")\/(?!\/)/g, `$1${BASE}/`);
}

/** Prefijo para el enrutador (vacío en la raíz). */
export const BASE_ROUTER = BASE || "/";
