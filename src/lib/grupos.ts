import { PUNTUABLES, type Pregunta } from "@/data/bank";
import { esReordenable } from "@/lib/ordenAlternativas";
import type { Estado, Intento } from "@/lib/progress";

/** Una pregunta que se repite entre años cuenta como una sola. */
export const claveGrupo = (q: Pregunta): string => q.g ?? q.id;

let variantes: Map<string, Pregunta[]> | null = null;
function mapa(): Map<string, Pregunta[]> {
  if (!variantes) {
    variantes = new Map();
    for (const q of PUNTUABLES) {
      const k = claveGrupo(q);
      variantes.set(k, [...(variantes.get(k) ?? []), q]);
    }
  }
  return variantes;
}

export function variantesDe(q: Pregunta): Pregunta[] {
  return mapa().get(claveGrupo(q)) ?? [q];
}

/** Copia que se muestra: prefiere una con alternativas en texto y, entre ellas, la más reciente. */
export function representante(vs: Pregunta[]): Pregunta {
  return [...vs].sort(
    (a, b) => Number(esReordenable(b)) - Number(esReordenable(a)) || b.y - a.y || a.n - b.n,
  )[0]!;
}

/** Último intento en cualquiera de las copias del grupo. */
export function ultimoIntento(q: Pregunta, e: Estado): Intento | undefined {
  let mejor: Intento | undefined;
  for (const v of variantesDe(q)) {
    const r = e.respuestas[v.id];
    if (r && (!mejor || r.t > mejor.t)) mejor = r;
  }
  return mejor;
}

export type EstadoPregunta = "nueva" | "fallada" | "vista" | "dominada";

export function estadoDe(q: Pregunta, e: Estado): EstadoPregunta {
  const r = ultimoIntento(q, e);
  if (!r) return "nueva";
  if (!r.ok) return "fallada";
  return r.racha >= 2 ? "dominada" : "vista";
}

/** Una pregunta por grupo (la que se muestra). */
export function unicas(): Pregunta[] {
  return [...mapa().values()].map(representante);
}
