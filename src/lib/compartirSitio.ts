import { evento } from "@/lib/analitica";
import { BASE_ROUTER } from "@/lib/base";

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

/** Mensaje completo para WhatsApp, con el enlace al final. */
export function mensajeWhatsApp(enlace: string): string {
  return `${TEXTO_SITIO_WHATSAPP}\n\n👉 ${enlace}`;
}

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
      await navigator.share({ title: "DeProfe!", text: TEXTO_SITIO_WHATSAPP, url });
      return "compartido";
    }
  } catch {
    return "nada"; // la persona cerró la hoja de compartir
  }
  return (await copiar(url)) ? "copiado" : "nada";
}
