import type { Area, AreaId } from "@/data/ecep/areas";
import type { BaseDeEspecialidad } from "@/data/bank";
import { estadoDe } from "@/lib/grupos";
import { unicas } from "@/lib/grupos";
import type { Estado } from "@/lib/progress";

export type NivelPrep = "sin-datos" | "inicial" | "en-desarrollo" | "buen-nivel" | "muy-buen-nivel";

export interface Preparacion {
  /** Porcentaje de preguntas distintas ya dominadas (dos aciertos seguidos). */
  dominioPct: number;
  /** Resultado del último ensayo, o null si aún no rinde uno. */
  ultimoEnsayoPct: number | null;
  /** Indicador de la plataforma: 60 % último ensayo + 40 % dominio. Null sin ensayos. */
  pct: number | null;
  nivel: NivelPrep;
  etiqueta: string;
  /** Preparación por eje (0 a 100) o null si no hay datos de ese eje. */
  porEje: Record<AreaId, number | null>;
  ejeDebil: Area | null;
  vistas: number;
  dominadas: number;
  falladas: number;
  total: number;
}

export const ETIQUETAS: Record<NivelPrep, string> = {
  "sin-datos": "Sin medir",
  inicial: "Inicial",
  "en-desarrollo": "En desarrollo",
  "buen-nivel": "Buen nivel",
  "muy-buen-nivel": "Muy buen nivel",
};

export function nivelDePct(pct: number | null): NivelPrep {
  if (pct === null) return "sin-datos";
  if (pct >= 80) return "muy-buen-nivel";
  if (pct >= 60) return "buen-nivel";
  if (pct >= 40) return "en-desarrollo";
  return "inicial";
}

export function calcularPreparacion(e: Estado, base: BaseDeEspecialidad): Preparacion {
  const lista = unicas(base.puntuables);
  const total = lista.length;
  const estados = lista.map((q) => ({ q, s: estadoDe(q, e) }));
  const dominadas = estados.filter((x) => x.s === "dominada").length;
  const falladas = estados.filter((x) => x.s === "fallada").length;
  const vistas = estados.filter((x) => x.s !== "nueva").length;
  const dominioPct = total ? Math.round((dominadas / total) * 100) : 0;

  const ultimo = e.ensayos[0];
  const ultimoEnsayoPct = ultimo ? Math.round((ultimo.correctas / ultimo.total) * 100) : null;
  const pct =
    ultimoEnsayoPct === null ? null : Math.round(0.6 * ultimoEnsayoPct + 0.4 * dominioPct);

  const porEje = {} as Record<AreaId, number | null>;
  let ejeDebil: Area | null = null;
  let peor = Infinity;
  for (const a of base.areas) {
    const delEje = estados.filter((x) => x.q.a === a.id);
    const dom = delEje.length
      ? (delEje.filter((x) => x.s === "dominada").length / delEje.length) * 100
      : 0;
    const par = ultimo?.porArea[a.id];
    const ens = par && par[1] ? (par[0] / par[1]) * 100 : null;
    porEje[a.id] =
      ens === null ? (vistas ? Math.round(dom) : null) : Math.round(0.6 * ens + 0.4 * dom);
    const valor = porEje[a.id] ?? null;
    if (valor !== null && valor < peor) {
      peor = valor;
      ejeDebil = a;
    }
  }
  const nivel = nivelDePct(pct);
  return {
    dominioPct,
    ultimoEnsayoPct,
    pct,
    nivel,
    etiqueta: ETIQUETAS[nivel],
    porEje,
    ejeDebil,
    vistas,
    dominadas,
    falladas,
    total,
  };
}
