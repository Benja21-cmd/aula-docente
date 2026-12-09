/**
 * Puntaje y categoría estimados a partir del porcentaje de logro.
 * Es una referencia de entrenamiento de esta plataforma: la evaluación ECEP oficial usa sus
 * propios procedimientos y puntos de corte, que no se publican por pregunta.
 */
export type Categoria = "A" | "B" | "C" | "D";

interface Tramo {
  categoria: Categoria;
  /** Porcentaje de logro, enteros: desde y hasta (incluidos). */
  desde: number;
  hasta: number;
  /** Puntaje estimado en el borde inferior y superior del tramo. */
  nota: [number, number];
}

/** De mayor a menor. Entre un tramo y el siguiente no quedan porcentajes sin cubrir. */
export const TRAMOS: readonly Tramo[] = [
  { categoria: "A", desde: 78, hasta: 100, nota: [3.38, 4.0] },
  { categoria: "B", desde: 55, hasta: 77, nota: [2.75, 3.37] },
  { categoria: "C", desde: 40, hasta: 54, nota: [1.88, 2.74] },
  { categoria: "D", desde: 0, hasta: 39, nota: [1.0, 1.87] },
];

export interface PuntajeEstimado {
  categoria: Categoria;
  /** Entre 1,00 y 4,00. */
  puntaje: number;
}

export function estimarPuntaje(correctas: number, total: number): PuntajeEstimado {
  const pct = total > 0 ? Math.min(100, Math.max(0, (correctas / total) * 100)) : 0;
  const entero = Math.floor(pct + 1e-9);
  const tramo = TRAMOS.find((t) => entero >= t.desde)!;
  const ancho = tramo.hasta - tramo.desde;
  const avance = Math.min(1, Math.max(0, (pct - tramo.desde) / ancho));
  const [bajo, alto] = tramo.nota;
  const puntaje = Math.round((bajo + (alto - bajo) * avance) * 100) / 100;
  return { categoria: tramo.categoria, puntaje };
}

export const INTERPRETACION: Record<Categoria, string> = {
  A: "Nivel alto. Mantén el ritmo: repasa tus errores y practica los ejes donde todavía fallas.",
  B: "Nivel medio-alto. Vas bien; afina los ejes más débiles con práctica por eje.",
  C: "Riesgo moderado. Refuerza los ejes con más errores con las fichas de estudio y vuelve a practicar.",
  D: "Riesgo alto. Parte por las fichas de estudio de tus ejes más débiles y practica de a poco antes de rendir otro ensayo completo.",
};

/** Igual que INTERPRETACION, para las especialidades que aún no tienen fichas de estudio. */
export const INTERPRETACION_SIN_FICHAS: Record<Categoria, string> = {
  ...INTERPRETACION,
  C: "Riesgo moderado. Refuerza los ejes con más errores practicando por eje y vuelve a rendir un ensayo.",
  D: "Riesgo alto. Parte practicando tus ejes más débiles, de a poco, antes de rendir otro ensayo completo.",
};
