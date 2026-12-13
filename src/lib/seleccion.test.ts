import { describe, expect, it } from "vitest";
import { PUNTUABLES } from "@/test/logistica";
import type { Estado } from "./progress";
import { armarSesion as armar, candidatas as candidatasDe, type Filtro } from "./seleccion";

const base = (): Estado => ({
  v: 1,
  respuestas: {},
  marcadas: [],
  xp: 0,
  dias: [],
  ensayos: [],
  fichasVistas: [],
});

const intento = (ok: boolean, racha = ok ? 1 : 0) => ({
  ultima: 0,
  ok,
  n: 1,
  aciertos: ok ? 1 : 0,
  racha,
  t: 0,
});
const fijo = () => 0.5;
const candidatas = (f: Filtro, e: Estado) => candidatasDe(f, e, PUNTUABLES);
const armarSesion = (f: Filtro, e: Estado, n = 10, azar: () => number = Math.random) =>
  armar(f, e, n, azar, PUNTUABLES);

describe("armarSesion", () => {
  it("devuelve la cantidad pedida sin repetir preguntas", () => {
    const s = armarSesion({ modo: "rapida" }, base(), 10);
    expect(s).toHaveLength(10);
    expect(new Set(s.map((q) => q.id)).size).toBe(10);
  });

  it("respeta el eje pedido", () => {
    const s = armarSesion({ modo: "rapida", eje: "seguridad" }, base(), 10);
    expect(s.length).toBeGreaterThan(0);
    expect(s.every((q) => q.a === "seguridad")).toBe(true);
  });

  it("con un año usa solo esa prueba y no excluye las repetidas", () => {
    const s = candidatas({ modo: "rapida", anio: 2024 }, base());
    expect(s.every((q) => q.y === 2024)).toBe(true);
    expect(s).toHaveLength(PUNTUABLES.filter((q) => q.y === 2024).length);
  });

  it("con un año las preguntas salen en el orden de la prueba, desde la primera sin responder", () => {
    const e = base();
    const orden = PUNTUABLES.filter((q) => q.y === 2024).sort((a, b) => a.n - b.n);
    const s = armarSesion({ modo: "rapida", anio: 2024 }, e, 5);
    expect(s.map((q) => q.n)).toEqual(orden.slice(0, 5).map((q) => q.n));
    e.respuestas[orden[0]!.id] = intento(true, 1);
    e.respuestas[orden[1]!.id] = intento(false);
    const t = armarSesion({ modo: "rapida", anio: 2024 }, e, 3);
    expect(t.map((q) => q.n)).toEqual(orden.slice(2, 5).map((q) => q.n));
  });

  it("nunca incluye preguntas excluidas del puntaje", () => {
    const s = candidatas({ modo: "rapida" }, base());
    expect(s.some((q) => q.x)).toBe(false);
  });

  it("prioriza lo fallado y después lo no visto antes que lo dominado", () => {
    const e = base();
    const eje = PUNTUABLES.filter((q) => q.a === "gestion");
    const pool = candidatas({ modo: "rapida", eje: "gestion" }, e);
    const [fallada, dominada] = [pool[0]!, pool[1]!];
    e.respuestas[fallada.id] = intento(false);
    e.respuestas[dominada.id] = intento(true, 3);
    const s = armarSesion({ modo: "rapida", eje: "gestion" }, e, 5, fijo);
    expect(s.map((q) => q.id)).toContain(fallada.id);
    expect(s.map((q) => q.id)).not.toContain(dominada.id);
    expect(eje.length).toBeGreaterThan(5);
  });

  it("«errores» solo trae lo último fallado y «marcadas» solo lo marcado", () => {
    const e = base();
    const [a, b, c] = PUNTUABLES.slice(0, 3) as [
      (typeof PUNTUABLES)[0],
      (typeof PUNTUABLES)[0],
      (typeof PUNTUABLES)[0],
    ];
    e.respuestas[a.id] = intento(false);
    e.respuestas[b.id] = intento(true);
    e.marcadas = [c.id];
    expect(armarSesion({ modo: "errores" }, e, 10).map((q) => q.id)).toEqual([a.id]);
    expect(armarSesion({ modo: "marcadas" }, e, 10).map((q) => q.id)).toEqual([c.id]);
  });

  it("devuelve vacío si no hay errores", () => {
    expect(armarSesion({ modo: "errores" }, base(), 10)).toEqual([]);
  });
});
