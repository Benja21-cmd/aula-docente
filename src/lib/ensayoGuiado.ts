import type { AreaId } from "@/data/ecep/areas";
import { barajar, cuposPorArea, type BaseDeEspecialidad, type Pregunta } from "@/data/bank";
import { estadoDe, representante, ultimoIntento, unicas, variantesDe } from "@/lib/grupos";
import { ordenesPara } from "@/lib/ordenAlternativas";
import type { Estado } from "@/lib/progress";

export const TOTAL_ENSAYO = 60;
/** Tope de preguntas falladas que vuelven en un ensayo: una de cada tres. */
export const TOPE_FALLADAS = 20;

export interface PlanEnsayo {
  preguntas: Pregunta[];
  /** Orden de las alternativas de las preguntas que vuelven por haberse fallado. */
  ordenes: Record<string, number[]>;
  falladas: number;
  nuevas: number;
  repaso: number;
  etapa: "diagnostico" | "guiado";
}

interface Candidata {
  q: Pregunta;
  estado: ReturnType<typeof estadoDe>;
  errores: number;
  t: number;
}

function describir(q: Pregunta, e: Estado): Candidata {
  const vs = variantesDe(q);
  const errores = vs.reduce((s, v) => {
    const r = e.respuestas[v.id];
    return s + (r ? r.n - r.aciertos : 0);
  }, 0);
  return { q: representante(vs), estado: estadoDe(q, e), errores, t: ultimoIntento(q, e)?.t ?? 0 };
}

/**
 * Arma un ensayo de 60 preguntas distintas: vuelven las falladas (con las alternativas en otro
 * orden, hasta un tercio) y el resto son preguntas nunca vistas, repartidas entre los ejes como en
 * la prueba real. Si las nuevas no alcanzan, se completa con las menos recientes.
 */
export function armarEnsayoGuiado(
  e: Estado,
  base: BaseDeEspecialidad,
  azar: () => number = Math.random,
  total = TOTAL_ENSAYO,
): PlanEnsayo {
  const todas = unicas(base.puntuables).map((q) => describir(q, e));
  const falladasTodas = todas
    .filter((c) => c.estado === "fallada")
    .sort((a, b) => b.errores - a.errores || b.t - a.t);
  const tope = Math.min(TOPE_FALLADAS, Math.floor(total / 3));
  const falladas = falladasTodas.slice(0, tope);

  const cupos = cuposPorArea(total, base);
  const elegidas = new Map<string, Candidata>();
  const tomar = (c: Candidata) => elegidas.set(c.q.id, c);
  falladas.forEach(tomar);

  const porArea = (lista: Candidata[], a: AreaId) => lista.filter((c) => c.q.a === a);
  const nuevasPool = todas.filter((c) => c.estado === "nueva");
  const nuevasElegidas: Candidata[] = [];
  for (const area of base.areas) {
    const yaHay = falladas.filter((c) => c.q.a === area.id).length;
    const faltan = Math.max(0, (cupos[area.id] ?? 0) - yaHay);
    nuevasElegidas.push(...barajar(porArea(nuevasPool, area.id), azar).slice(0, faltan));
  }
  // Si las falladas de un eje superan su cupo, otros ejes no deben pasarse del total: se quita de
  // los que más se alejan de su cupo.
  while (falladas.length + nuevasElegidas.length > total) {
    const exceso = (id: AreaId) =>
      falladas.filter((c) => c.q.a === id).length +
      nuevasElegidas.filter((c) => c.q.a === id).length -
      (cupos[id] ?? 0);
    const eje = base.areas
      .filter((a) => nuevasElegidas.some((c) => c.q.a === a.id))
      .sort((x, y) => exceso(y.id) - exceso(x.id))[0];
    if (!eje) break;
    const pos = nuevasElegidas.findIndex((c) => c.q.a === eje.id);
    nuevasElegidas.splice(pos, 1);
  }
  nuevasElegidas.forEach(tomar);

  // Si sobran lugares: más nuevas de cualquier eje.
  const libres = () => total - elegidas.size;
  if (libres() > 0) {
    const resto = barajar(
      nuevasPool.filter((c) => !elegidas.has(c.q.id)),
      azar,
    );
    resto.slice(0, libres()).forEach(tomar);
  }
  // Y si ya se vio casi todo: primero las falladas que quedaron fuera, luego las menos recientes.
  if (libres() > 0) {
    const orden: Candidata[] = [
      ...falladasTodas.filter((c) => !elegidas.has(c.q.id)),
      ...todas
        .filter((c) => c.estado === "vista" && !elegidas.has(c.q.id))
        .sort((a, b) => a.t - b.t),
      ...todas
        .filter((c) => c.estado === "dominada" && !elegidas.has(c.q.id))
        .sort((a, b) => a.t - b.t),
    ];
    for (const c of orden.slice(0, libres())) tomar(c);
  }

  const elegidasLista = [...elegidas.values()];
  const preguntas = barajar(
    elegidasLista.map((c) => c.q),
    azar,
  );
  const sonFalladas = new Set(
    elegidasLista.filter((c) => c.estado === "fallada").map((c) => c.q.id),
  );
  const ordenes = ordenesPara(
    preguntas.filter((q) => sonFalladas.has(q.id)),
    azar,
  );
  const nuevas = elegidasLista.filter((c) => c.estado === "nueva").length;
  return {
    preguntas,
    ordenes,
    falladas: sonFalladas.size,
    nuevas,
    repaso: elegidasLista.length - sonFalladas.size - nuevas,
    etapa: e.ensayos.length === 0 ? "diagnostico" : "guiado",
  };
}

/** Cuántas preguntas de cada tipo llevaría el próximo ensayo, sin armarlo. */
export function vistaPrevia(
  e: Estado,
  base: BaseDeEspecialidad,
): { falladas: number; nuevas: number; repaso: number } {
  const todas = unicas(base.puntuables).map((q) => estadoDe(q, e));
  const falladas = Math.min(TOPE_FALLADAS, todas.filter((s) => s === "fallada").length);
  const nuevasDisp = todas.filter((s) => s === "nueva").length;
  const nuevas = Math.min(TOTAL_ENSAYO - falladas, nuevasDisp);
  return { falladas, nuevas, repaso: TOTAL_ENSAYO - falladas - nuevas };
}
