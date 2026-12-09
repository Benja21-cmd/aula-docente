import { conBase } from "@/lib/base";

export type ResultadoCompartir = "compartido" | "whatsapp" | "cancelado";

/** Comparte un texto con el enlace del sitio: menú del celular o, si no hay, WhatsApp. */
export async function compartir(texto: string): Promise<ResultadoCompartir> {
  const url = typeof window !== "undefined" ? window.location.origin + conBase("/") : "";
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({ text: texto, url });
      return "compartido";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return "cancelado";
    }
  }
  window.open(
    `https://wa.me/?text=${encodeURIComponent(`${texto} ${url}`)}`,
    "_blank",
    "noopener,noreferrer",
  );
  return "whatsapp";
}
