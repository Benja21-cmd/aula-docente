import raw from "./ecep/banco.json";
import { AREAS, type AreaId } from "./ecep/areas";

export interface Pregunta {
  id: string;
  /** Año de la prueba. */
  y: number;
  /** Número de la pregunta en esa prueba. */
  n: number;
  /** Eje temático. */
  a: AreaId;
  /** Modo de presentación: texto o imagen (figuras, tablas o símbolos). */
  m: "t" | "i";
  /** Índice (0 a 3) de la alternativa correcta, según la planilla oficial. */
  c: number;
  img: string[];
  /** Estado de verificación contra la planilla oficial. */
  v: "ok" | "libro" | "corregida" | "discrepa" | "sin_libro" | "sin_letra";
  s?: string;
  o?: string[];
  obs?: string;
  /** Excluida del puntaje. */
  x?: 1;
  /** Grupo de preguntas idénticas que se repiten entre años. */
  g?: string;
  rep?: number[];
}

export const BANCO = raw as unknown as Pregunta[];
export const ANIOS = [...new Set(BANCO.map((q) => q.y))].sort((a, b) => a - b);
export const PUNTUABLES = BANCO.filter((q) => !q.x);
export const POR_ID = new Map(BANCO.map((q) => [q.id, q]));

export const LETRAS = ["A", "B", "C", "D"] as const;

/** Una sola pregunta por grupo de repetidas (la más reciente). */
export function sinRepetidas(lista: Pregunta[]): Pregunta[] {
  const vistos = new Map<string, Pregunta>();
  const sueltas: Pregunta[] = [];
  for (const q of lista) {
    if (!q.g) {
      sueltas.push(q);
      continue;
    }
    const previa = vistos.get(q.g);
    if (!previa || q.y > previa.y) vistos.set(q.g, q);
  }
  return [...sueltas, ...vistos.values()];
}

export function barajar<T>(items: T[], azar: () => number = Math.random): T[] {
  const copia = [...items];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [copia[i], copia[j]] = [copia[j] as T, copia[i] as T];
  }
  return copia;
}

export function conteoPorArea(lista: Pregunta[] = PUNTUABLES): Record<AreaId, number> {
  const base = Object.fromEntries(AREAS.map((a) => [a.id, 0])) as Record<AreaId, number>;
  for (const q of lista) base[q.a]++;
  return base;
}

export function conteoPorAnio(area?: AreaId): Record<number, number> {
  const out: Record<number, number> = {};
  for (const y of ANIOS) out[y] = 0;
  for (const q of PUNTUABLES) if (!area || q.a === area) out[q.y] = (out[q.y] ?? 0) + 1;
  return out;
}

/** Ensayo mixto: mantiene el peso por eje de la prueba más reciente, sin repetidas. */
export function ensayoMixto(total = 60): Pregunta[] {
  const ultimo = ANIOS[ANIOS.length - 1] ?? 2024;
  const pesos = conteoPorArea(PUNTUABLES.filter((q) => q.y === ultimo));
  const suma = Object.values(pesos).reduce((a, b) => a + b, 0) || 1;
  const pool = sinRepetidas(PUNTUABLES);
  const elegidas: Pregunta[] = [];
  for (const area of AREAS) {
    const cupo = Math.round((pesos[area.id] / suma) * total);
    elegidas.push(...barajar(pool.filter((q) => q.a === area.id)).slice(0, cupo));
  }
  return barajar(elegidas);
}

const cargadores = import.meta.glob<{ default: Record<string, string> }>(
  "./ecep/explicaciones/*.json",
);
const cache = new Map<number, Promise<Record<string, string>>>();

/** Las explicaciones se cargan por año, solo cuando se necesitan. */
export function cargarExplicaciones(anio: number): Promise<Record<string, string>> {
  let p = cache.get(anio);
  if (!p) {
    const carga = cargadores[`./ecep/explicaciones/${anio}.json`];
    p = carga ? carga().then((m) => m.default) : Promise.resolve({});
    cache.set(anio, p);
  }
  return p;
}
