import { barajar, type Pregunta } from "@/data/bank";

export const NATURAL: readonly number[] = [0, 1, 2, 3];

/** Las alternativas se pueden reordenar solo si están escritas como texto. */
export function esReordenable(q: Pregunta): boolean {
  return (q.m === "t" || q.m === "h") && q.o?.length === 4;
}

export function esNatural(orden?: readonly number[] | null): boolean {
  return !orden || orden.every((v, i) => v === i);
}

/**
 * Orden en que se muestran las alternativas: orden[k] es el índice original de la que va en la
 * posición k. La correcta siempre cambia de lugar, para que no se aprenda la letra de memoria.
 */
export function barajarAlternativas(q: Pregunta, azar: () => number = Math.random): number[] {
  if (!esReordenable(q)) return [...NATURAL];
  let orden = barajar([...NATURAL], azar);
  for (let intento = 0; intento < 20 && orden.indexOf(q.c) === q.c; intento++) {
    orden = barajar([...NATURAL], azar);
  }
  if (orden.indexOf(q.c) === q.c) {
    // Garantía final: intercambia la correcta con la posición siguiente.
    const pos = orden.indexOf(q.c);
    const otra = (pos + 1) % 4;
    [orden[pos], orden[otra]] = [orden[otra]!, orden[pos]!];
  }
  return orden;
}

export function ordenesPara(
  preguntas: Pregunta[],
  azar: () => number = Math.random,
): Record<string, number[]> {
  const out: Record<string, number[]> = {};
  for (const q of preguntas) if (esReordenable(q)) out[q.id] = barajarAlternativas(q, azar);
  return out;
}
