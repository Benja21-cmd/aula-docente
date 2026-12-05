import type { AreaId } from "@/data/ecep/areas";
import { PUNTUABLES, barajar, sinRepetidas, type Pregunta } from "@/data/bank";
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
  const r = e.respuestas[q.id];
  if (!r) return 1;
  if (!r.ok) return 0;
  return r.racha >= 2 ? 3 : 2;
}

export function candidatas(f: Filtro, e: Estado, base: Pregunta[] = PUNTUABLES): Pregunta[] {
  let lista = base;
  if (f.eje) lista = lista.filter((q) => q.a === f.eje);
  if (f.anio) lista = lista.filter((q) => q.y === f.anio);
  if (f.modo === "errores") lista = lista.filter((q) => e.respuestas[q.id]?.ok === false);
  if (f.modo === "marcadas") lista = lista.filter((q) => e.marcadas.includes(q.id));
  // Con filtro de año se respeta la prueba completa; si no, una sola copia de cada repetida.
  return f.anio ? lista : sinRepetidas(lista);
}

export function armarSesion(
  f: Filtro,
  e: Estado,
  n = 10,
  azar: () => number = Math.random,
  base: Pregunta[] = PUNTUABLES,
): Pregunta[] {
  const pool = candidatas(f, e, base);
  if (f.modo === "errores" || f.modo === "marcadas") return barajar(pool, azar).slice(0, n);
  const grupos: Pregunta[][] = [[], [], [], []];
  for (const q of pool) grupos[prioridad(q, e)]!.push(q);
  return grupos
    .flatMap((g) => barajar(g, azar))
    .slice(0, n)
    .sort(() => azar() - 0.5);
}
