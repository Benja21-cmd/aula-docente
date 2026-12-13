import { beforeEach, describe, expect, it } from "vitest";
import { MAX_COMENTARIO, reporteValido, reportar, yaReporto } from "./reportes";

const base = {
  pregunta: "2023-28",
  anio: 2023,
  numero: 28,
  motivo: "ortografia" as const,
  comentario: "  Falta una tilde en el enunciado.  ",
  marco: "B",
  especialidad: "logistica",
};

describe("reportes", () => {
  beforeEach(() => localStorage.clear());

  it("pide un motivo y, para «otra cosa», un comentario que explique", () => {
    expect(reporteValido(null, "")).toBe(false);
    expect(reporteValido("ortografia", "")).toBe(true);
    expect(reporteValido("otro", "no sé")).toBe(false);
    expect(reporteValido("otro", "La imagen de la B está cortada")).toBe(true);
    expect(reporteValido("respuesta", "x".repeat(MAX_COMENTARIO + 1))).toBe(false);
  });

  it("guarda el reporte en el dispositivo, sin espacios sobrantes, y queda pendiente sin dirección de envío", async () => {
    expect(yaReporto("2023-28")).toBe(false);
    const r = await reportar(base);
    expect(r.comentario).toBe("Falta una tilde en el enunciado.");
    expect(r.enviado).toBe(false);
    expect(yaReporto("2023-28")).toBe(true);
    expect(yaReporto("2023-29")).toBe(false);
  });

  it("un segundo reporte de la misma pregunta reemplaza al anterior", async () => {
    await reportar(base);
    await reportar({ ...base, motivo: "respuesta", comentario: "" });
    const guardado = JSON.parse(localStorage.getItem("deprofe.reportes.v1") ?? "[]");
    expect(guardado).toHaveLength(1);
    expect(guardado[0].motivo).toBe("respuesta");
  });
});

describe("envío de reportes sin hoja de Google", () => {
  beforeEach(() => localStorage.clear());

  it("arma un texto legible con la prueba, la pregunta y el detalle", async () => {
    const { textoDeReportes, porMandar } = await import("./reportes");
    const r = await reportar(base);
    expect(porMandar()).toHaveLength(1);
    const t = textoDeReportes([r]);
    expect(t).toContain("Prueba 2023, pregunta 28");
    expect(t).toContain("Falta una tilde en el enunciado.");
    expect(t).toContain("Marqué: B");
  });

  it("al copiar, los reportes dejan de estar por mandar", async () => {
    const { copiarReportes, porMandar } = await import("./reportes");
    const r = await reportar(base);
    Object.assign(navigator, { clipboard: { writeText: async () => undefined } });
    expect(await copiarReportes([r])).toBe(true);
    expect(porMandar()).toHaveLength(0);
  });
});
