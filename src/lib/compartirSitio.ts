import { evento } from "@/lib/analitica";
import { BASE_ROUTER } from "@/lib/base";

export const TEXTO_SITIO =
  "Estoy practicando para la ECEP con DeProfe!: preguntas reales de pruebas anteriores.";

/** Dirección del sitio (no la de la pantalla en que estás): es lo que tiene sentido pasar a otra persona. */
export function enlaceDelSitio(): string {
  const base = BASE_ROUTER === "/" ? "" : BASE_ROUTER;
  return `${window.location.origin}${base}/`;
}

export async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    return false;
  }
}

/** Para el menú del celular: abre el compartir del sistema y, si no existe, copia el enlace. */
export async function compartirDesdeCelular(): Promise<"compartido" | "copiado" | "nada"> {
  const url = enlaceDelSitio();
  evento("compartir_sitio");
  try {
    if (typeof navigator.share === "function") {
      await navigator.share({ title: "DeProfe!", text: TEXTO_SITIO, url });
      return "compartido";
    }
  } catch {
    return "nada"; // la persona cerró la hoja de compartir
  }
  return (await copiar(url)) ? "copiado" : "nada";
}
