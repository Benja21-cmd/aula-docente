import { htmlConBase } from "@/lib/base";
import { AREAS, type Area, type AreaId } from "./ecep/areas";

export interface Pregunta {
  id: string;
  /** Año de la prueba. */
  y: number;
  /** Número de la pregunta en esa prueba. */
  n: number;
  /** Eje temático. */
  a: AreaId;
  /**
   * Modo de presentación:
   * t = enunciado y alternativas en texto;
   * h = texto del enunciado más una figura o tabla en imagen, y alternativas en texto;
   * i = todo en imagen (las alternativas son figuras o símbolos).
   */
  m: "t" | "h" | "i";
  /** Índice (0 a 3) de la alternativa correcta, según la planilla oficial. */
  c: number;
  /** Imagen completa de la pregunta, tal como salió en la prueba. */
  img: string[];
  /** Solo en modo h: la figura, tabla o liquidación del enunciado, recortada (sin el texto ni las alternativas). */
  ie?: string[];
  /** Solo en modo h: texto que presenta la situación y va antes de la figura. */
  pre?: string;
  /** Audios que hay que escuchar para responder (ruta pública, p. ej. /ecep/eb-frances/a/track1.mp3). */
  au?: string[];
  /** Estado de verificación contra la planilla oficial. */
  v: "ok" | "libro" | "corregida" | "discrepa" | "sin_libro" | "sin_letra";
  s?: string;
  o?: string[];
  obs?: string;
  /** Excluida del puntaje. */
  x?: 1;
  /** Comprensión auditiva sin el audio oficial: no se ofrece en práctica ni ensayos. */
  sa?: 1;
  /** Grupo de preguntas idénticas que se repiten entre años. */
  g?: string;
  rep?: number[];
}

/** Lo que necesitan las funciones de selección para trabajar con una especialidad. */
export interface BaseDeEspecialidad {
  areas: Area[];
  puntuables: Pregunta[];
  anios: number[];
}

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

export function conteoPorArea(lista: Pregunta[], areas: Area[]): Record<AreaId, number> {
  const base: Record<AreaId, number> = Object.fromEntries(areas.map((a) => [a.id, 0]));
  for (const q of lista) base[q.a] = (base[q.a] ?? 0) + 1;
  return base;
}

/** Cuántas preguntas de cada eje lleva un ensayo: mantiene el peso de la prueba más reciente. */
export function cuposPorArea(total: number, base: BaseDeEspecialidad): Record<AreaId, number> {
  const ultimo = base.anios[base.anios.length - 1] ?? 2024;
  const pesos = conteoPorArea(
    base.puntuables.filter((q) => q.y === ultimo),
    base.areas,
  );
  const suma = Object.values(pesos).reduce((a, b) => a + b, 0) || 1;
  const exactos = base.areas.map((a) => ({ id: a.id, x: ((pesos[a.id] ?? 0) / suma) * total }));
  const cupos: Record<AreaId, number> = Object.fromEntries(
    exactos.map((e) => [e.id, Math.floor(e.x)]),
  );
  let falta = total - Object.values(cupos).reduce((a, b) => a + b, 0);
  // Reparte lo que falta a los ejes con mayor parte decimal.
  for (const e of [...exactos].sort((a, b) => (b.x % 1) - (a.x % 1))) {
    if (falta <= 0) break;
    cupos[e.id] = (cupos[e.id] ?? 0) + 1;
    falta--;
  }
  return cupos;
}

/** Ensayo mixto: mantiene el peso por eje de la prueba más reciente, sin repetidas. */
export function ensayoMixto(total: number, base: BaseDeEspecialidad): Pregunta[] {
  const cupos = cuposPorArea(total, base);
  const pool = sinRepetidas(base.puntuables);
  const elegidas: Pregunta[] = [];
  for (const area of base.areas) {
    elegidas.push(...barajar(pool.filter((q) => q.a === area.id)).slice(0, cupos[area.id] ?? 0));
  }
  return barajar(elegidas);
}

const cargadores = import.meta.glob<{ default: Record<string, string> }>(
  "./ecep/explicaciones/*.json",
);
const cargadoresRh = import.meta.glob<{ default: Record<string, string> }>(
  "./ecep/rh/explicaciones/*.json",
);
const cargadoresLl = import.meta.glob<{ default: Record<string, string> }>(
  "./ecep/lyl/explicaciones/*.json",
);
const cargadoresMa = import.meta.glob<{ default: Record<string, string> }>(
  "./ecep/mat/explicaciones/*.json",
);
const cargadoresEb = import.meta.glob<{ default: Record<string, string> }>(
  "./ecep/eb/explicaciones/*.json",
);
const cargadoresEbs = import.meta.glob<{ default: Record<string, string> }>(
  "./ecep/ebs/*/explicaciones/*.json",
);
const cache = new Map<string, Promise<Record<string, string>>>();

/** Las explicaciones se cargan por año (y especialidad), solo cuando se necesitan. */
export function cargarExplicaciones(
  anio: number,
  especialidad: string = "logistica",
): Promise<Record<string, string>> {
  const clave = `${especialidad}/${anio}`;
  let p = cache.get(clave);
  if (!p) {
    const carga = especialidad.startsWith("ebs/")
      ? cargadoresEbs[`./ecep/ebs/${especialidad.slice(4)}/explicaciones/${anio}.json`]
      : especialidad === "rh"
        ? cargadoresRh[`./ecep/rh/explicaciones/${anio}.json`]
        : especialidad === "lyl"
          ? cargadoresLl[`./ecep/lyl/explicaciones/${anio}.json`]
          : especialidad === "mat"
            ? cargadoresMa[`./ecep/mat/explicaciones/${anio}.json`]
            : especialidad === "eb"
              ? cargadoresEb[`./ecep/eb/explicaciones/${anio}.json`]
              : cargadores[`./ecep/explicaciones/${anio}.json`];
    p = carga
      ? carga().then((m) =>
          Object.fromEntries(
            Object.entries(m.default).map(([id, html]) => [id, htmlConBase(html)]),
          ),
        )
      : Promise.resolve({});
    cache.set(clave, p);
  }
  return p;
}
