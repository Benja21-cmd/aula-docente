import { evento } from "@/lib/analitica";
import { ENLACE_COMPARTIR } from "@/lib/base";

/**
 * Mensaje al compartir el sitio. En WhatsApp los asteriscos ponen el texto en negrita; en las demás
 * redes (X, etc.) se muestra la versión sin asteriscos.
 */
const LINEAS_MENSAJE = [
  "Estoy practicando la *ECEP 2026* con *DeProfe!* 🚀",
  "📚 Preguntas reales de *todas las pruebas anteriores, 100% gratis*.",
  "¡Practiquemos juntos y lleguemos mejor preparados! 💪",
];

/** Mensaje con negritas de WhatsApp, sin el enlace. */
export const TEXTO_SITIO_WHATSAPP = LINEAS_MENSAJE.join("\n\n");

/** Mensaje sin formato, sin el enlace. */
export const TEXTO_SITIO = TEXTO_SITIO_WHATSAPP.replaceAll("*", "");

/** ¿Es un celular o tablet? Ahí existe la app de WhatsApp; en un computador se usa WhatsApp Web. */
export function esMovil(): boolean {
  if (typeof navigator === "undefined") return false;
  if (/Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent)) return true;
  // iPadOS se presenta como Mac, pero tiene pantalla táctil.
  return /Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
}

/**
 * Dirección que abre WhatsApp con el texto listo para elegir a quién enviarlo. En el celular
 * `wa.me` abre la app; en el computador se va directo a WhatsApp Web, sin la página intermedia
 * de `wa.me` ni la hoja de compartir del sistema (que no incluye WhatsApp Web).
 */
export function urlWhatsApp(texto: string, movil: boolean = esMovil()): string {
  const base = movil ? "https://wa.me/" : "https://web.whatsapp.com/send";
  return `${base}?text=${encodeURIComponent(texto)}`;
}

/** Mensaje completo para WhatsApp, con el enlace al final. */
export function mensajeWhatsApp(enlace: string): string {
  return `${TEXTO_SITIO_WHATSAPP}\n\n👉 ${enlace}`;
}

/** Abre WhatsApp (app o Web) con el texto. Debe llamarse directo desde un clic, sin esperas antes. */
export function abrirWhatsApp(texto: string): void {
  window.open(urlWhatsApp(texto), "_blank", "noopener,noreferrer");
}

/**
 * Enlace al sitio para pasar a otra persona (no el de la pantalla en que estás): la dirección
 * pública con la versión de la vista previa, la misma desde la que se pide la imagen.
 */
export function enlaceDelSitio(): string {
  return ENLACE_COMPARTIR;
}

export async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    return false;
  }
}

/**
 * Comparte por WhatsApp. En el celular se abre la app con el mensaje ya escrito: así WhatsApp arma
 * él mismo la vista previa del enlace (con imagen). La hoja de compartir del iPhone, en cambio,
 * manda el texto sin vista previa. Debe llamarse directo desde un clic.
 */
export function compartirPorWhatsApp(): void {
  evento("compartir_sitio", { via: "whatsapp" });
  abrirWhatsApp(mensajeWhatsApp(enlaceDelSitio()));
}

/** Para el menú del celular: abre el compartir del sistema (otras apps) y, si no existe, copia el enlace. */
export async function compartirDesdeCelular(): Promise<"compartido" | "copiado" | "nada"> {
  const url = enlaceDelSitio();
  evento("compartir_sitio", { via: "sistema" });
  try {
    if (esMovil() && typeof navigator.share === "function") {
      await navigator.share({ title: "DeProfe!", text: TEXTO_SITIO_WHATSAPP, url });
      return "compartido";
    }
  } catch {
    return "nada"; // la persona cerró la hoja de compartir
  }
  return (await copiar(url)) ? "copiado" : "nada";
}
