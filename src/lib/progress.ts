import { evento } from "@/lib/analitica";
import { useSyncExternalStore } from "react";
import type { AreaId } from "@/data/ecep/areas";
import { PILOT_ID } from "@/data/specialties";

export interface Intento {
  /** Índice elegido en el último intento. */
  ultima: number;
  ok: boolean;
  /** Veces respondida y veces acertada. */
  n: number;
  aciertos: number;
  /** Acertó las dos últimas veces seguidas: se considera dominada. */
  racha: number;
  t: number;
}

export interface EnsayoGuardado {
  id: string;
  fecha: number;
  /** Especialidad del ensayo; los guardados antes de haber varias son de Logística. */
  esp?: string;
  anio: number | "mixto";
  /** Qué tipo de ensayo fue: el primero (diagnóstico), uno guiado, o una prueba de un año. */
  tipo?: "diagnostico" | "guiado" | "anio" | "mixto";
  /** Preguntas que salieron, en orden, y las que se fallaron o dejaron en blanco. */
  ids?: string[];
  erradas?: string[];
  /** De dónde salieron las preguntas de un ensayo guiado. */
  plan?: { falladas: number; nuevas: number; repaso: number };
  total: number;
  correctas: number;
  segundos: number;
  /** Segundos que se pasó en cada pregunta (id de la pregunta), si se midieron. */
  tiempos?: Record<string, number>;
  /** Alternativa elegida en cada pregunta (las que quedaron en blanco no aparecen), para volver a ver el ensayo. */
  resp?: Record<string, number>;
  /** Orden en que se mostraron las alternativas de las preguntas que volvieron por haberse fallado. */
  ordenes?: Record<string, number[]>;
  porArea: Partial<Record<AreaId, [number, number]>>;
}

export interface Estado {
  v: 1;
  respuestas: Record<string, Intento>;
  marcadas: string[];
  xp: number;
  /** Días con actividad (AAAA-MM-DD), los últimos 60. */
  dias: string[];
  ensayos: EnsayoGuardado[];
  fichasVistas: string[];
}

const CLAVE = "deprofe.progreso.v1";
const VACIO: Estado = {
  v: 1,
  respuestas: {},
  marcadas: [],
  xp: 0,
  dias: [],
  ensayos: [],
  fichasVistas: [],
};

let estado: Estado = VACIO;
let cargado = false;
const oyentes = new Set<() => void>();

function leer(): Estado {
  try {
    const crudo = localStorage.getItem(CLAVE);
    if (!crudo) return VACIO;
    const parsed = JSON.parse(crudo) as Estado;
    return parsed?.v === 1 ? { ...VACIO, ...parsed } : VACIO;
  } catch {
    return VACIO;
  }
}

function asegurar() {
  if (cargado || typeof window === "undefined") return;
  cargado = true;
  estado = leer();
  window.addEventListener("storage", (e) => {
    if (e.key === CLAVE) {
      estado = leer();
      oyentes.forEach((l) => l());
    }
  });
}

function guardar(siguiente: Estado) {
  estado = siguiente;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(estado));
  } catch {
    /* sin almacenamiento disponible: el progreso vive solo en esta sesión */
  }
  oyentes.forEach((l) => l());
}

export function hoy(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${dd}`;
}

function conDia(e: Estado): string[] {
  const h = hoy();
  return e.dias.includes(h) ? e.dias : [...e.dias, h].slice(-60);
}

export function useProgreso(): Estado {
  return useSyncExternalStore(
    (cb) => {
      asegurar();
      oyentes.add(cb);
      return () => oyentes.delete(cb);
    },
    () => {
      asegurar();
      return estado;
    },
    () => VACIO,
  );
}

export const XP_ACIERTO = 10;
export const XP_REPASO = 15;

/** Registra una respuesta y devuelve el XP ganado. */
export function registrarRespuesta(
  id: string,
  elegida: number,
  correcta: number,
  conXp = true,
): number {
  asegurar();
  const previo = estado.respuestas[id];
  const ok = elegida === correcta;
  const racha = ok ? (previo?.racha ?? 0) + 1 : 0;
  const ganado = !conXp ? 0 : ok ? (previo && !previo.ok ? XP_REPASO : XP_ACIERTO) : 2;
  guardar({
    ...estado,
    respuestas: {
      ...estado.respuestas,
      [id]: {
        ultima: elegida,
        ok,
        n: (previo?.n ?? 0) + 1,
        aciertos: (previo?.aciertos ?? 0) + (ok ? 1 : 0),
        racha,
        t: Date.now(),
      },
    },
    xp: estado.xp + ganado,
    dias: conDia(estado),
  });
  evento("pregunta_respondida", { id, ok, repaso: !!previo && !previo.ok });
  return ganado;
}

export function alternarMarca(id: string) {
  asegurar();
  const marcadas = estado.marcadas.includes(id)
    ? estado.marcadas.filter((m) => m !== id)
    : [...estado.marcadas, id];
  guardar({ ...estado, marcadas });
}

export function guardarEnsayo(e: Omit<EnsayoGuardado, "id" | "fecha">): number {
  asegurar();
  const xp = e.correctas * 2 + 20;
  guardar({
    ...estado,
    ensayos: [{ ...e, id: crypto.randomUUID(), fecha: Date.now() }, ...estado.ensayos].slice(0, 30),
    xp: estado.xp + xp,
    dias: conDia(estado),
  });
  evento("ensayo_terminado", {
    esp: e.esp ?? "logistica",
    tipo: e.tipo ?? "anio",
    anio: String(e.anio),
    total: e.total,
    correctas: e.correctas,
    pct: e.total ? Math.round((e.correctas / e.total) * 100) : 0,
    segundos: e.segundos,
  });
  return xp;
}

/** Vista del progreso con solo los ensayos de una especialidad; lo demás se comparte. */
export function delEspecialidad(e: Estado, esp: string): Estado {
  const propios = e.ensayos.filter((x) => (x.esp ?? PILOT_ID) === esp);
  return propios.length === e.ensayos.length ? e : { ...e, ensayos: propios };
}

export function marcarFicha(id: string) {
  asegurar();
  if (estado.fichasVistas.includes(id)) return;
  guardar({
    ...estado,
    fichasVistas: [...estado.fichasVistas, id],
    xp: estado.xp + 5,
    dias: conDia(estado),
  });
}

/* ---------- respaldo ---------- */

const FORMATO = "deprofe-respaldo";

function esIntento(x: unknown): x is Intento {
  const r = x as Intento;
  return (
    !!r &&
    typeof r.ultima === "number" &&
    typeof r.ok === "boolean" &&
    typeof r.n === "number" &&
    typeof r.aciertos === "number" &&
    typeof r.racha === "number" &&
    typeof r.t === "number"
  );
}

/** Valida un estado leído de un archivo; devuelve null si algo no cuadra. */
export function validarEstado(x: unknown): Estado | null {
  const e = x as Partial<Estado> | null;
  if (!e || e.v !== 1 || typeof e.respuestas !== "object" || e.respuestas === null) return null;
  for (const r of Object.values(e.respuestas)) if (!esIntento(r)) return null;
  const textos = (v: unknown) => Array.isArray(v) && v.every((t) => typeof t === "string");
  if (!textos(e.marcadas) || !textos(e.dias) || !textos(e.fichasVistas)) return null;
  if (typeof e.xp !== "number" || !Array.isArray(e.ensayos)) return null;
  return {
    v: 1,
    respuestas: e.respuestas,
    marcadas: e.marcadas as string[],
    xp: e.xp,
    dias: e.dias as string[],
    ensayos: e.ensayos as EnsayoGuardado[],
    fichasVistas: e.fichasVistas as string[],
  };
}

/** Texto JSON con todo el avance, para guardarlo en un archivo. */
export function exportarProgreso(e: Estado = estado): string {
  return JSON.stringify({ formato: FORMATO, version: 1, fecha: Date.now(), estado: e });
}

export function importarProgreso(texto: string): { ok: true } | { ok: false; motivo: string } {
  let datos: unknown;
  try {
    datos = JSON.parse(texto);
  } catch {
    return { ok: false, motivo: "El archivo no se puede leer. ¿Es un respaldo de DeProfe!?" };
  }
  const d = datos as { formato?: string; estado?: unknown };
  if (d?.formato !== FORMATO) {
    return { ok: false, motivo: "Este archivo no es un respaldo de DeProfe!." };
  }
  const valido = validarEstado(d.estado);
  if (!valido) return { ok: false, motivo: "El respaldo está incompleto o dañado." };
  asegurar();
  guardar(valido);
  return { ok: true };
}

export function reiniciarProgreso() {
  asegurar();
  guardar(VACIO);
}

/* ---------- derivados ---------- */

export function rachaDias(dias: string[], ref = new Date()): number {
  const set = new Set(dias);
  const d = new Date(ref);
  // Si hoy aún no hay actividad, la racha de ayer sigue viva.
  if (!set.has(hoy(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(hoy(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export interface Nivel {
  nivel: number;
  nombre: string;
  desde: number;
  hasta: number;
}

const NIVELES: [number, string][] = [
  [0, "Aprendiz"],
  [100, "Estudiante constante"],
  [300, "Practicante"],
  [600, "Candidato"],
  [1000, "Candidato avanzado"],
  [1600, "Bien preparado"],
  [2400, "Muy bien preparado"],
  [3500, "Docente certificado"],
];

export function nivelDe(xp: number): Nivel {
  let i = 0;
  for (let k = 0; k < NIVELES.length; k++) if (xp >= NIVELES[k]![0]) i = k;
  const sig = NIVELES[i + 1];
  return {
    nivel: i + 1,
    nombre: NIVELES[i]![1],
    desde: NIVELES[i]![0],
    hasta: sig ? sig[0] : NIVELES[i]![0],
  };
}

export function dominio(e: Estado, ids: string[]) {
  let respondidas = 0;
  let acertadas = 0;
  let dominadas = 0;
  for (const id of ids) {
    const r = e.respuestas[id];
    if (!r) continue;
    respondidas++;
    if (r.ok) acertadas++;
    if (r.racha >= 2) dominadas++;
  }
  return { respondidas, acertadas, dominadas, total: ids.length };
}
