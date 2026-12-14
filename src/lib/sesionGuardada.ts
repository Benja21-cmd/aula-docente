/**
 * Un ensayo o una ronda de práctica en curso se guarda en este dispositivo a medida que avanza.
 * Si la pestaña se cierra, el celular recarga la página o se corta el internet, al volver se
 * puede continuar donde se quedó. Hay una sesión de cada tipo por especialidad.
 */

const CLAVE = "deprofe.sesion.v1";
/** Una ronda sin terminar se olvida a los 7 días; un ensayo se resuelve solo cuando se acaba su tiempo. */
const VIGENCIA_RONDA_MS = 7 * 24 * 60 * 60 * 1000;
/** Pasado este tiempo desde que venció, un ensayo ya no se ofrece (se descarta). */
const VIGENCIA_ENSAYO_VENCIDO_MS = 3 * 24 * 60 * 60 * 1000;

export type OrigenGuardado =
  | { tipo: "anio"; anio: number }
  | {
      tipo: "guiado";
      etapa: "diagnostico" | "guiado";
      falladas: number;
      nuevas: number;
      repaso: number;
    };

export interface EnsayoEnCurso {
  tipo: "ensayo";
  esp: string;
  origen: OrigenGuardado;
  ids: string[];
  ordenes: Record<string, number[]>;
  /** Momento (ms) en que se acaba el tiempo: corre aunque la página esté cerrada, como en la prueba real. */
  fin: number;
  /** Duración total en segundos. */
  total: number;
  /** Pregunta abierta (desde 0). */
  i: number;
  resp: Record<string, number>;
  marcas: string[];
  tiempos: Record<string, number>;
  guardada: number;
}

export interface RondaEnCurso {
  tipo: "ronda";
  esp: string;
  sesion: {
    modo: "rapida" | "errores" | "marcadas";
    eje?: string | undefined;
    anio?: number | undefined;
  };
  ids: string[];
  ordenes: Record<string, number[]>;
  /** Primera pregunta sin responder (desde 0). */
  i: number;
  resultados: { id: string; ok: boolean; xp: number }[];
  guardada: number;
}

export type SesionEnCurso = EnsayoEnCurso | RondaEnCurso;

type Almacen = Partial<Record<`${SesionEnCurso["tipo"]}:${string}`, SesionEnCurso>>;

function leerTodo(): Almacen {
  try {
    const crudo = localStorage.getItem(CLAVE);
    if (!crudo) return {};
    const datos = JSON.parse(crudo) as { v?: number; sesiones?: Almacen };
    return datos?.v === 1 && datos.sesiones && typeof datos.sesiones === "object"
      ? datos.sesiones
      : {};
  } catch {
    return {};
  }
}

function escribir(sesiones: Almacen) {
  try {
    if (Object.keys(sesiones).length === 0) localStorage.removeItem(CLAVE);
    else localStorage.setItem(CLAVE, JSON.stringify({ v: 1, sesiones }));
  } catch {
    /* sin almacenamiento disponible: la sesión vive solo mientras la página siga abierta */
  }
}

export function guardarSesion(s: SesionEnCurso) {
  const todo = leerTodo();
  todo[`${s.tipo}:${s.esp}`] = { ...s, guardada: Date.now() };
  escribir(todo);
}

export function borrarSesion(tipo: SesionEnCurso["tipo"], esp: string) {
  const todo = leerTodo();
  delete todo[`${tipo}:${esp}`];
  escribir(todo);
}

function vigente(s: SesionEnCurso, ahora: number): boolean {
  if (s.tipo === "ensayo") return ahora - s.fin <= VIGENCIA_ENSAYO_VENCIDO_MS;
  return ahora - s.guardada <= VIGENCIA_RONDA_MS;
}

export function leerSesion(tipo: "ensayo", esp: string, ahora?: number): EnsayoEnCurso | null;
export function leerSesion(tipo: "ronda", esp: string, ahora?: number): RondaEnCurso | null;
export function leerSesion(
  tipo: SesionEnCurso["tipo"],
  esp: string,
  ahora = Date.now(),
): SesionEnCurso | null {
  const s = leerTodo()[`${tipo}:${esp}`];
  if (!s || s.tipo !== tipo || !Array.isArray(s.ids) || s.ids.length === 0) return null;
  if (!vigente(s, ahora)) {
    borrarSesion(tipo, esp);
    return null;
  }
  return s;
}

/** Quedan este número de segundos al ensayo guardado (0 si ya venció). */
export function segundosRestantes(s: EnsayoEnCurso, ahora = Date.now()): number {
  return Math.max(0, Math.round((s.fin - ahora) / 1000));
}
