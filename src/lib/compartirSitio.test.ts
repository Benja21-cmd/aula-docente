import { describe, expect, it } from "vitest";
import { mensajeWhatsApp, TEXTO_SITIO } from "@/lib/compartirSitio";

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
});
