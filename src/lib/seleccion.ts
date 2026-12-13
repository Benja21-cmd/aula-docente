import type { AreaId } from "@/data/ecep/areas";
import { barajar, type Pregunta } from "@/data/bank";
import { claveGrupo, estadoDe, representante } from "@/lib/grupos";
import type { Estado } from "@/lib/progress";

export type Modo = "rapida" | "errores" | "marcadas";

export interface Filtro {
  modo: Modo;
  eje?: AreaId | undefined;
  anio?: number | undefined;
}

/**
 * Orden de prioridad para aprender: primero lo fallado, luego lo que nunca se vio,
 * después lo acertado una vez y al final lo ya dominado (dos aciertos seguidos).
 */
function prioridad(q: Pregunta, e: Estado): number {
  const s = estadoDe(q, e);
  return s === "fallada" ? 0 : s === "nueva" ? 1 : s === "vista" ? 2 : 3;
}

/** Deja una sola copia de cada pregunta repetida entre años (la que se puede reordenar y es más nueva). */
function unaPorGrupo(lista: Pregunta[]): Pregunta[] {
  const grupos = new Map<string, Pregunta[]>();
  for (const q of lista) grupos.set(claveGrupo(q), [...(grupos.get(claveGrupo(q)) ?? []), q]);
  return [...grupos.values()].map(representante);
}

export function candidatas(f: Filtro, e: Estado, base: Pregunta[]): Pregunta[] {
  let lista = base;
  if (f.eje) lista = lista.filter((q) => q.a === f.eje);
  if (f.anio) lista = lista.filter((q) => q.y === f.anio);
  if (f.modo === "errores") lista = lista.filter((q) => estadoDe(q, e) === "fallada");
  if (f.modo === "marcadas") lista = lista.filter((q) => e.marcadas.includes(q.id));
  // Con filtro de año se respeta la prueba completa; si no, una sola copia de cada repetida.
  return f.anio ? lista : unaPorGrupo(lista);
}

export function armarSesion(
  f: Filtro,
  e: Estado,
  n = 10,
  azar: () => number = Math.random,
  base: Pregunta[],
): Pregunta[] {
  const pool = candidatas(f, e, base);
  if (f.modo === "errores" || f.modo === "marcadas") return barajar(pool, azar).slice(0, n);
  // Con una prueba elegida, las preguntas salen en el orden de esa prueba (1, 2, 3…), desde la
  // primera que aún no se ha respondido; si ya respondió todas, desde el principio.
  if (f.anio) {
    const enOrden = [...pool].sort((a, b) => a.n - b.n);
    const desde = enOrden.findIndex((q) => estadoDe(q, e) === "nueva");
    return enOrden.slice(Math.max(desde, 0), Math.max(desde, 0) + n);
  }
  const grupos: Pregunta[][] = [[], [], [], []];
  for (const q of pool) grupos[prioridad(q, e)]!.push(q);
  return grupos
    .flatMap((g) => barajar(g, azar))
    .slice(0, n)
    .sort(() => azar() - 0.5);
}

export interface Composicion {
  falladas: number;
  nuevas: number;
  repaso: number;
}

/**
 * De qué estará hecha una ronda mixta de `n` preguntas, con la misma prioridad con que se arma:
 * primero lo fallado, luego lo que nunca se vio y al final lo que se acertó.
 */
export function composicion(f: Filtro, e: Estado, n: number, base: Pregunta[]): Composicion {
  const pool = candidatas(f, e, base);
  let falladas = 0;
  let nuevas = 0;
  for (const q of pool) {
    const s = estadoDe(q, e);
    if (s === "fallada") falladas++;
    else if (s === "nueva") nuevas++;
  }
  const f1 = Math.min(n, falladas);
  const n1 = Math.min(n - f1, nuevas);
  const r1 = Math.min(n - f1 - n1, pool.length - falladas - nuevas);
  return { falladas: f1, nuevas: n1, repaso: r1 };
}
