import { describe, expect, it } from "vitest";
import { unicas } from "./grupos";
import { calcularPreparacion, nivelDePct } from "./preparacion";
import type { Estado } from "./progress";
import { calcularRuta } from "./ruta";

const vacio = (): Estado => ({
  v: 1,
  respuestas: {},
  marcadas: [],
  xp: 0,
  dias: [],
  ensayos: [],
  fichasVistas: [],
});

const ensayo = (correctas: number, porArea = {}) => ({
  id: "e",
  fecha: 1,
  anio: "mixto" as const,
  total: 60,
  correctas,
  segundos: 1,
  porArea,
});

describe("calcularPreparacion", () => {
  it("sin ensayos no entrega porcentaje", () => {
    const p = calcularPreparacion(vacio());
    expect(p.pct).toBeNull();
    expect(p.nivel).toBe("sin-datos");
  });

  it("mezcla 60 % último ensayo y 40 % dominio", () => {
    const e = vacio();
    e.ensayos = [ensayo(48)]; // 80 %
    const todas = unicas();
    todas.slice(0, Math.floor(todas.length / 2)).forEach((q) => {
      e.respuestas[q.id] = { ultima: 0, ok: true, n: 2, aciertos: 2, racha: 2, t: 1 };
    });
    const p = calcularPreparacion(e);
    expect(p.ultimoEnsayoPct).toBe(80);
    expect(p.pct).toBe(Math.round(0.6 * 80 + 0.4 * p.dominioPct));
  });

  it("clasifica por tramos", () => {
    expect(nivelDePct(39)).toBe("inicial");
    expect(nivelDePct(40)).toBe("en-desarrollo");
    expect(nivelDePct(60)).toBe("buen-nivel");
    expect(nivelDePct(80)).toBe("muy-buen-nivel");
    expect(nivelDePct(null)).toBe("sin-datos");
  });
});

describe("calcularRuta", () => {
  it("parte por el diagnóstico", () => {
    const r = calcularRuta(vacio());
    expect(r.actual.id).toBe("diagnostico");
    expect(r.hechos).toBe(0);
    expect(r.pasos).toHaveLength(4);
  });

  it("después del diagnóstico pide estudiar el eje más débil", () => {
    const e = vacio();
    e.ensayos = [ensayo(30, { gestion: [1, 10], inventarios: [9, 10] })];
    const r = calcularRuta(e);
    expect(r.pasos[0]!.estado).toBe("hecho");
    expect(r.actual.id).toBe("estudiar");
  });

  it("al estudiar y no tener falladas pasa a un nuevo ensayo", () => {
    const e = vacio();
    e.ensayos = [ensayo(55, { gestion: [10, 10] })];
    const eje = calcularRuta(e).ejeDebil;
    if (eje) e.fichasVistas = [`${eje.id}/x`];
    const r = calcularRuta(e);
    expect(r.actual.id).toBe("ensayo");
    expect(r.hechos).toBe(3);
  });
});
