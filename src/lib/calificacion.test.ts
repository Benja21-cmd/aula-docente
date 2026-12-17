import { describe, expect, it } from "vitest";
import { CONFIG_ENCUESTA, calificacionValida, debeInvitar } from "./calificacion";

const DIA = 86_400_000;
const ahora = Date.UTC(2026, 11, 17);
const hechos = (n: number, desde = ahora - 40 * DIA) =>
  Array.from({ length: n }, (_, i) => desde + i * 1000);
const sin = { ultima: null };

describe("debeInvitar", () => {
  it("no invita con cero, uno o dos ensayos", () => {
    for (const n of [0, 1, 2]) expect(debeInvitar(hechos(n), sin, ahora)).toBe(false);
  });
  it("invita desde el tercero, también a quien ya llevaba más", () => {
    expect(debeInvitar(hechos(3), sin, ahora)).toBe(true);
    expect(debeInvitar(hechos(12), sin, ahora)).toBe(true);
  });
  it("tras «Ahora no» espera tres ensayos nuevos", () => {
    const e = { ultima: { tipo: "postergada" as const, fecha: ahora } };
    const antes = hechos(5);
    expect(debeInvitar(antes, e, ahora + 1000)).toBe(false);
    expect(debeInvitar([...antes, ahora + 10, ahora + 20], e, ahora + 1000)).toBe(false);
    expect(debeInvitar([...antes, ahora + 10, ahora + 20, ahora + 30], e, ahora + 1000)).toBe(true);
  });
  it("tras responder exige 30 días y tres ensayos nuevos, las dos cosas", () => {
    const e = { ultima: { tipo: "respondida" as const, fecha: ahora } };
    const nuevos = [ahora + 1, ahora + 2, ahora + 3];
    const todos = [...hechos(5), ...nuevos];
    expect(debeInvitar(todos, e, ahora + 10 * DIA)).toBe(false);
    expect(debeInvitar(hechos(5), e, ahora + 40 * DIA)).toBe(false);
    expect(debeInvitar(todos, e, ahora + 29 * DIA)).toBe(false);
    expect(debeInvitar(todos, e, ahora + CONFIG_ENCUESTA.diasTrasResponder * DIA)).toBe(true);
  });
});

describe("calificacionValida", () => {
  it("acepta solo enteros de 1 a 5", () => {
    for (const v of [1, 2, 3, 4, 5]) expect(calificacionValida(v)).toBe(true);
    for (const v of [0, -1, 6, 3.5, Number.NaN]) expect(calificacionValida(v)).toBe(false);
  });
});
