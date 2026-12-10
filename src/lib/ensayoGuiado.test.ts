import { describe, expect, it } from "vitest";
import { getStudyContent } from "@/data/catalog";
import { cuposPorArea } from "@/data/bank";
import { AREAS } from "@/data/ecep/areas";
import { claveGrupo, estadoDe, unicas } from "./grupos";
import { armarEnsayoGuiado, TOPE_FALLADAS, vistaPrevia } from "./ensayoGuiado";
import { barajarAlternativas, esNatural, esReordenable, ordenesPara } from "./ordenAlternativas";
import type { Estado } from "./progress";

const LOG = getStudyContent("logistica-tp");

const vacio = (): Estado => ({
  v: 1,
  respuestas: {},
  marcadas: [],
  xp: 0,
  dias: [],
  ensayos: [],
  fichasVistas: [],
});

const intento = (ok: boolean, racha = ok ? 1 : 0, t = 1) => ({
  ultima: 0,
  ok,
  n: 1,
  aciertos: ok ? 1 : 0,
  racha,
  t,
});

/** Azar determinista para que los tests no sean intermitentes. */
function semilla(n = 7) {
  let x = n;
  return () => {
    x = (x * 1664525 + 1013904223) % 4294967296;
    return x / 4294967296;
  };
}

const ensayoPrevio = (correctas: number) => ({
  id: "e1",
  fecha: 1,
  anio: "mixto" as const,
  total: 60,
  correctas,
  segundos: 100,
  porArea: {},
});

describe("cuposPorArea", () => {
  it("reparte exactamente el total pedido entre los ejes", () => {
    for (const total of [60, 30, 10, 61]) {
      const c = cuposPorArea(total, LOG);
      expect(Object.values(c).reduce((a, b) => a + b, 0)).toBe(total);
      expect(Object.keys(c)).toHaveLength(AREAS.length);
    }
  });
});

describe("barajarAlternativas", () => {
  const reordenables = unicas(LOG.puntuables).filter(esReordenable);

  it("hay preguntas reordenables suficientes", () => {
    expect(reordenables.length).toBeGreaterThan(200);
  });

  it("devuelve una permutación y mueve la respuesta correcta", () => {
    const azar = semilla();
    for (const q of reordenables) {
      const orden = barajarAlternativas(q, azar);
      expect([...orden].sort()).toEqual([0, 1, 2, 3]);
      expect(orden.indexOf(q.c)).not.toBe(q.c);
      expect(esNatural(orden)).toBe(false);
    }
  });

  it("no genera orden para las preguntas que son solo imagen", () => {
    const soloImagen = unicas(LOG.puntuables).filter((q) => !esReordenable(q));
    expect(soloImagen.length).toBeGreaterThan(0);
    expect(Object.keys(ordenesPara(soloImagen))).toHaveLength(0);
  });
});

describe("armarEnsayoGuiado", () => {
  it("sin historial es un diagnóstico de 60 preguntas distintas y sin reordenar", () => {
    const plan = armarEnsayoGuiado(vacio(), LOG, semilla());
    expect(plan.etapa).toBe("diagnostico");
    expect(plan.preguntas).toHaveLength(60);
    expect(new Set(plan.preguntas.map(claveGrupo)).size).toBe(60);
    expect(plan.falladas).toBe(0);
    expect(Object.keys(plan.ordenes)).toHaveLength(0);
  });

  it("reparte las preguntas entre los ejes como en la prueba", () => {
    const plan = armarEnsayoGuiado(vacio(), LOG, semilla());
    const cupos = cuposPorArea(60, LOG);
    for (const a of AREAS) {
      const n = plan.preguntas.filter((q) => q.a === a.id).length;
      expect(Math.abs(n - (cupos[a.id] ?? 0))).toBeLessThanOrEqual(2);
    }
  });

  it("incluye las falladas, con otro orden, y no pasa del tope", () => {
    const e = vacio();
    const base = unicas(LOG.puntuables).filter(esReordenable);
    const falladas = base.slice(0, 35);
    for (const q of falladas) e.respuestas[q.id] = intento(false);
    e.ensayos = [ensayoPrevio(20)];
    const plan = armarEnsayoGuiado(e, LOG, semilla());
    expect(plan.etapa).toBe("guiado");
    expect(plan.preguntas).toHaveLength(60);
    expect(new Set(plan.preguntas.map(claveGrupo)).size).toBe(60);
    expect(plan.falladas).toBe(TOPE_FALLADAS);
    const volvieron = plan.preguntas.filter((q) => estadoDe(q, e) === "fallada");
    expect(volvieron).toHaveLength(TOPE_FALLADAS);
    for (const q of volvieron) {
      const orden = plan.ordenes[q.id];
      expect(orden).toBeDefined();
      expect(orden!.indexOf(q.c)).not.toBe(q.c);
    }
    // Las que no se habían visto no se reordenan.
    for (const q of plan.preguntas) {
      if (estadoDe(q, e) === "nueva") expect(plan.ordenes[q.id]).toBeUndefined();
    }
  });

  it("completa con repaso cuando las preguntas nuevas se acaban", () => {
    const e = vacio();
    for (const q of unicas(LOG.puntuables)) e.respuestas[q.id] = intento(true, 3, 5);
    e.ensayos = [ensayoPrevio(50)];
    const plan = armarEnsayoGuiado(e, LOG, semilla());
    expect(plan.preguntas).toHaveLength(60);
    expect(plan.nuevas).toBe(0);
    expect(plan.repaso).toBe(60);
    expect(new Set(plan.preguntas.map(claveGrupo)).size).toBe(60);
  });

  it("siempre arma 60 distintas, sea cual sea el historial", () => {
    const todas = unicas(LOG.puntuables);
    for (let semillaN = 1; semillaN <= 40; semillaN++) {
      const azar = semilla(semillaN);
      const e = vacio();
      const vistas = Math.floor(azar() * todas.length);
      const pFalla = azar();
      for (const q of todas.slice(0, vistas)) {
        e.respuestas[q.id] =
          azar() < pFalla ? intento(false) : intento(true, 1 + Math.floor(azar() * 3));
      }
      if (vistas > 0) e.ensayos = [ensayoPrevio(30)];
      const plan = armarEnsayoGuiado(e, LOG, azar);
      expect(plan.preguntas).toHaveLength(60);
      expect(new Set(plan.preguntas.map(claveGrupo)).size).toBe(60);
      expect(plan.falladas + plan.nuevas + plan.repaso).toBe(60);
      expect(plan.falladas).toBeLessThanOrEqual(TOPE_FALLADAS);
    }
  });

  it("la vista previa coincide con lo que arma el ensayo", () => {
    const e = vacio();
    for (const q of unicas(LOG.puntuables).slice(0, 40)) e.respuestas[q.id] = intento(false);
    e.ensayos = [ensayoPrevio(25)];
    const plan = armarEnsayoGuiado(e, LOG, semilla());
    const previa = vistaPrevia(e, LOG);
    expect(previa.falladas).toBe(plan.falladas);
    expect(previa.nuevas).toBe(plan.nuevas);
    expect(previa.repaso).toBe(plan.repaso);
  });
});

describe("estado de un grupo de preguntas repetidas", () => {
  it("fallar una variante marca el grupo como fallado", () => {
    const grupo = unicas(LOG.puntuables).find((q) => q.g && q.rep && q.rep.length > 1);
    expect(grupo).toBeDefined();
    const e = vacio();
    e.respuestas[grupo!.id] = intento(false);
    expect(estadoDe(grupo!, e)).toBe("fallada");
    expect(estadoDe(grupo!, vacio())).toBe("nueva");
  });
});
