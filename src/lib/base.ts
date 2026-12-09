/**
 * Prefijo de la dirección donde vive el sitio. En Netlify es "/", pero en GitHub Pages el sitio
 * cuelga de "/aula-docente/": las imágenes y los enlaces que se escriben con "/…" deben llevarlo.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Agrega el prefijo del sitio a una ruta absoluta ("/ecep/q/2020-01.webp"). */
export function conBase(ruta: string): string {
  return ruta.startsWith("/") && !ruta.startsWith("//") ? BASE + ruta : ruta;
}

/** Ajusta las imágenes y enlaces absolutos que traen los textos de las explicaciones. */
export function htmlConBase(html: string): string {
  if (!BASE) return html;
  return html.replace(/(\s(?:src|href)=")\/(?!\/)/g, `$1${BASE}/`);
}

/** Prefijo para el enrutador (vacío en la raíz). */
export const BASE_ROUTER = BASE || "/";
