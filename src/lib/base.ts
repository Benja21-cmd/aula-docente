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
export const SITIO_PUBLICO = (import.meta.env["VITE_SITE_URL"] || "https://www.deprofe.cl").replace(
  /\/$/,
  "",
);

/** Imagen (1200 × 630) que aparece al compartir el enlace de la portada. */
export const IMAGEN_COMPARTIR = `${SITIO_PUBLICO}/og/deprofe-ecep-2026.jpg`;

/**
 * Enlace que se comparte: la dirección pública del sitio, limpia y sin parámetros. Es la misma desde
 * la que se pide la imagen (así no se mezclan dominios) y es también el `og:url`.
 */
export const ENLACE_COMPARTIR = SITIO_PUBLICO;

/** Dirección canónica de una página: la del dominio público, con barra final (así la sirve el sitio). */
export const canonica = (ruta: string) => `${SITIO_PUBLICO}${ruta.replace(/\/+$/, "")}/`;

/** Bloque de datos estructurados (JSON-LD) para el `head` de una ruta. */
export const jsonLd = (datos: Record<string, unknown>) => ({
  type: "application/ld+json",
  children: JSON.stringify({ "@context": "https://schema.org", ...datos }),
});
