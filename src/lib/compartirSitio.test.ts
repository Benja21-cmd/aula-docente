import { describe, expect, it } from "vitest";
import { ENLACE_COMPARTIR, IMAGEN_COMPARTIR, VERSION_VISTA_PREVIA } from "@/lib/base";
import { enlaceDelSitio, mensajeWhatsApp, TEXTO_SITIO, urlWhatsApp } from "@/lib/compartirSitio";

describe("mensaje al compartir el sitio", () => {
  it("en WhatsApp lleva negritas y el enlace al final", () => {
    const m = mensajeWhatsApp("https://www.deprofe.cl/");
    expect(m.startsWith("Estoy practicando la *ECEP 2026* con *DeProfe!* 🚀")).toBe(true);
    expect(m).toContain("*todas las pruebas anteriores, 100% gratis*.");
    expect(m.endsWith("👉 https://www.deprofe.cl/")).toBe(true);
  });
  it("sin formato no queda ningún asterisco", () => {
    expect(TEXTO_SITIO).not.toContain("*");
    expect(TEXTO_SITIO).toContain("ECEP 2026");
  });

  it("el enlace lleva la versión de la vista previa y sale de la misma dirección que la imagen", () => {
    expect(enlaceDelSitio()).toBe(ENLACE_COMPARTIR);
    expect(ENLACE_COMPARTIR.endsWith(`/?v=${VERSION_VISTA_PREVIA}`)).toBe(true);
    const sitio = ENLACE_COMPARTIR.replace(/\/\?v=.*$/, "");
    expect(IMAGEN_COMPARTIR.startsWith(`${sitio}/`)).toBe(true);
  });

  it("en el celular abre wa.me y en el computador WhatsApp Web, con el texto codificado", () => {
    const t = "Hola *profe* 🚀\n👉 https://www.deprofe.cl/?v=2";
    expect(urlWhatsApp(t, true)).toBe(`https://wa.me/?text=${encodeURIComponent(t)}`);
    expect(urlWhatsApp(t, false)).toBe(
      `https://web.whatsapp.com/send?text=${encodeURIComponent(t)}`,
    );
  });
});
