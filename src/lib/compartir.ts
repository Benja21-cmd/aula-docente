import { ENLACE_COMPARTIR } from "@/lib/base";
import { esMovil, urlWhatsApp } from "@/lib/compartirSitio";

export type ResultadoCompartir = "compartido" | "whatsapp" | "cancelado";

/** Comparte un texto con el enlace del sitio: menú del celular o, si no hay, WhatsApp. */
export async function compartir(texto: string): Promise<ResultadoCompartir> {
  const url = ENLACE_COMPARTIR;
  // En un computador la hoja de compartir del sistema no trae WhatsApp Web: se va directo a él.
  if (esMovil() && typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({ text: texto, url });
      return "compartido";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return "cancelado";
    }
  }
  window.open(urlWhatsApp(`${texto} ${url}`), "_blank", "noopener,noreferrer");
  return "whatsapp";
}
