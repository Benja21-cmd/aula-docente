import { beforeEach, describe, expect, it } from "vitest";
import {
  MAX_COMENTARIO,
  contactoValido,
  normalizarContacto,
  reporteValido,
  reportar,
  yaReporto,
} from "./reportes";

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

describe("contacto para avisar la corrección", () => {
  it("acepta correo o celular chileno y rechaza lo demás", () => {
    expect(normalizarContacto(" Ana@Correo.cl ")).toBe("ana@correo.cl");
    expect(normalizarContacto("9 1234 5678")).toBe("56912345678");
    expect(normalizarContacto("12345")).toBeNull();
    expect(contactoValido("Ana Pérez", "ana@correo.cl")).toBe(true);
    expect(contactoValido("A", "ana@correo.cl")).toBe(false);
    expect(contactoValido("Ana Pérez", "")).toBe(false);
  });
});
