import { type Pregunta } from "@/data/bank";
import { todasLasPreguntas, versionContenidos } from "@/data/catalog";
import { esReordenable } from "@/lib/ordenAlternativas";
import type { Estado, Intento } from "@/lib/progress";

/** Una pregunta que se repite entre años cuenta como una sola. */
export const claveGrupo = (q: Pregunta): string => q.g ?? q.id;

let variantes: Map<string, Pregunta[]> | null = null;
let versionMapa = -1;
function mapa(): Map<string, Pregunta[]> {
  if (!variantes || versionMapa !== versionContenidos()) {
    versionMapa = versionContenidos();
    variantes = new Map();
    for (const q of todasLasPreguntas()) {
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
export function unicas(base: Pregunta[]): Pregunta[] {
  const grupos = new Map<string, Pregunta[]>();
  for (const q of base) grupos.set(claveGrupo(q), [...(grupos.get(claveGrupo(q)) ?? []), q]);
  return [...grupos.values()].map(representante);
}
