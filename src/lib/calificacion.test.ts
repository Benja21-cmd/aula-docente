import { describe, expect, it } from "vitest";
import { calificacionValida, debeCalificar } from "./calificacion";

const sin = { calificacion: null, descartado: "", preguntas: 0 };

describe("debeCalificar", () => {
  it("no pide antes del tercer ensayo", () => {
    expect(debeCalificar(0, sin, "2026-12-16")).toBe(false);
    expect(debeCalificar(2, sin, "2026-12-16")).toBe(false);
  });
  it("pide desde el tercer ensayo, también a quien ya llevaba más", () => {
    expect(debeCalificar(3, sin, "2026-12-16")).toBe(true);
    expect(debeCalificar(12, sin, "2026-12-16")).toBe(true);
  });
  it("no vuelve a pedir si ya calificó", () => {
    const e = { ...sin, calificacion: { v: 1 as const } as never };
    expect(debeCalificar(5, e, "2026-12-16")).toBe(false);
  });
  it("si dijo ahora no, espera 7 días y pregunta como máximo 3 veces", () => {
    const e = { ...sin, descartado: "2026-12-10", preguntas: 1 };
    expect(debeCalificar(5, e, "2026-12-16")).toBe(false);
    expect(debeCalificar(5, e, "2026-12-17")).toBe(true);
    expect(debeCalificar(5, { ...e, preguntas: 3 }, "2027-01-30")).toBe(false);
  });
});

describe("calificacionValida", () => {
  it("acepta de 1 a 5 estrellas enteras", () => {
    expect(calificacionValida(1)).toBe(true);
    expect(calificacionValida(5)).toBe(true);
    expect(calificacionValida(0)).toBe(false);
    expect(calificacionValida(6)).toBe(false);
    expect(calificacionValida(3.5)).toBe(false);
  });
});
