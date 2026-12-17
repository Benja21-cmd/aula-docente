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

/**
 * Dirección pública del sitio, con su prefijo (VITE_SITE_URL; en el dominio propio es "https://www.deprofe.cl").
 * Las vistas previas al compartir (WhatsApp, X) exigen una dirección completa para la imagen.
 */
const SITIO_PUBLICO = (
  import.meta.env["VITE_SITE_URL"] || "https://benja21-cmd.github.io/aula-docente"
).replace(/\/$/, "");

/** Imagen (1200 × 630) que aparece al compartir el enlace de la portada. */
export const IMAGEN_COMPARTIR = `${SITIO_PUBLICO}/og/deprofe-ecep-2026.jpg`;

/**
 * Versión de la vista previa. WhatsApp y otras redes guardan la vista previa de cada enlace; al
 * cambiar este número el enlace compartido pasa a ser «nuevo» y se vuelve a leer la imagen.
 * Súbelo cada vez que cambie la imagen, el título o la descripción.
 */
export const VERSION_VISTA_PREVIA = "2";

/**
 * Enlace que se comparte: siempre la dirección pública del sitio, la misma desde la que se pide la
 * imagen (así no se mezclan dominios), con la versión de la vista previa. Es también el `og:url`.
 */
export const ENLACE_COMPARTIR = `${SITIO_PUBLICO}/?v=${VERSION_VISTA_PREVIA}`;
