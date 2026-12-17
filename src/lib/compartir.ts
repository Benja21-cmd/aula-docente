import { ENLACE_COMPARTIR } from "@/lib/base";
import { urlWhatsApp } from "@/lib/compartirSitio";

export type ResultadoCompartir = "compartido" | "whatsapp" | "cancelado";

/**
 * Comparte un texto con el enlace del sitio por WhatsApp (app en el celular, WhatsApp Web en el
 * computador). No se usa la hoja de compartir del sistema: en el iPhone WhatsApp recibe el texto
 * sin la vista previa del enlace, y en Windows no trae WhatsApp Web.
 */
export async function compartir(texto: string): Promise<ResultadoCompartir> {
  window.open(urlWhatsApp(`${texto} ${ENLACE_COMPARTIR}`), "_blank", "noopener,noreferrer");
  return "whatsapp";
}
