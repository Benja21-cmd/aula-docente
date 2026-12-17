import { evento } from "@/lib/analitica";
import { REGISTRO_URL } from "@/lib/registro";
import { useSyncExternalStore } from "react";

/**
 * Calificación del sitio («Califícanos»): de 1 a 5 estrellas, un comentario y qué mejorarían.
 * Se pide al terminar de ver los resultados de un ensayo, una vez que la persona ya hizo al menos
 * ENSAYOS_PARA_CALIFICAR. Igual que los reportes, se guarda en el dispositivo y se envía a la misma
 * hoja de Google (VITE_REGISTRO_URL), en la pestaña «Calificaciones».
 */
export const ENSAYOS_PARA_CALIFICAR = 3;
export const MAX_TEXTO = 600;
/** Si dice «ahora no», se vuelve a preguntar pasados estos días, hasta MAX_PREGUNTAS veces en total. */
const DIAS_SIN_INSISTIR = 7;
const MAX_PREGUNTAS = 3;

export const ETIQUETAS_ESTRELLAS = [
  "Muy insatisfecho",
  "Insatisfecho",
  "Regular",
  "Satisfecho",
  "Muy satisfecho",
] as const;

export interface Calificacion {
  v: 1;
  estrellas: number;
  comentario: string;
  mejora: string;
  especialidad: string;
  /** Cuántos ensayos llevaba al calificar. */
  ensayos: number;
  nombre?: string;
  contacto?: string;
  creado: string;
  enviado: boolean;
}

interface Estado {
  calificacion: Calificacion | null;
  /** Último día en que dijo «ahora no» (AAAA-MM-DD) y cuántas veces se le preguntó. */
  descartado: string;
  preguntas: number;
}

const CLAVE = "deprofe.calificacion.v1";
const VACIO: Estado = { calificacion: null, descartado: "", preguntas: 0 };
let estado: Estado = VACIO;
let cargado = false;
const oyentes = new Set<() => void>();

function leer(): Estado {
  try {
    const crudo = localStorage.getItem(CLAVE);
    if (!crudo) return VACIO;
    const d = JSON.parse(crudo) as Partial<Estado>;
    return {
      calificacion: d.calificacion && d.calificacion.v === 1 ? d.calificacion : null,
      descartado: typeof d.descartado === "string" ? d.descartado : "",
      preguntas: typeof d.preguntas === "number" ? d.preguntas : 0,
    };
  } catch {
    return VACIO;
  }
}

function asegurar() {
  if (cargado || typeof localStorage === "undefined") return;
  cargado = true;
  estado = leer();
}

function fijar(nuevo: Estado) {
  estado = nuevo;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(nuevo));
  } catch {
    // Sin almacenamiento: vale solo mientras la pestaña siga abierta.
  }
  oyentes.forEach((f) => f());
}

export function useCalificacion(): Estado {
  return useSyncExternalStore(
    (f) => {
      oyentes.add(f);
      return () => {
        oyentes.delete(f);
      };
    },
    () => {
      asegurar();
      return estado;
    },
    () => VACIO,
  );
}

/** ¿Hay que pedirle que califique? Solo con 3 ensayos o más, si no calificó y no insistimos de más. */
export function debeCalificar(ensayos: number, e: Estado, hoy: string): boolean {
  if (ensayos < ENSAYOS_PARA_CALIFICAR) return false;
  if (e.calificacion) return false;
  if (!e.descartado) return true;
  if (e.preguntas >= MAX_PREGUNTAS) return false;
  const dias = (Date.parse(hoy) - Date.parse(e.descartado)) / 86_400_000;
  return Number.isNaN(dias) || dias >= DIAS_SIN_INSISTIR;
}

/** Cuenta que se le preguntó y dijo «ahora no». */
export function posponerCalificacion(hoy: string) {
  asegurar();
  fijar({ ...estado, descartado: hoy, preguntas: estado.preguntas + 1 });
}

export const calificacionValida = (estrellas: number) =>
  Number.isInteger(estrellas) && estrellas >= 1 && estrellas <= 5;

export async function enviarCalificacion(c: Calificacion): Promise<boolean> {
  if (!REGISTRO_URL) return false;
  try {
    await fetch(REGISTRO_URL, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        accion: "calificacion",
        estrellas: c.estrellas,
        comentario: c.comentario,
        mejora: c.mejora,
        especialidad: c.especialidad,
        ensayos: c.ensayos,
        nombre: c.nombre ?? "",
        contacto: c.contacto ?? "",
        creado: c.creado,
      }),
    });
    return true;
  } catch {
    return false;
  }
}

/** Guarda la calificación y la envía; si falla la red queda pendiente y se reintenta al abrir el sitio. */
export async function calificar(
  datos: Omit<Calificacion, "v" | "enviado" | "creado">,
): Promise<Calificacion> {
  asegurar();
  const pendiente: Calificacion = {
    ...datos,
    v: 1,
    comentario: datos.comentario.trim().slice(0, MAX_TEXTO),
    mejora: datos.mejora.trim().slice(0, MAX_TEXTO),
    creado: new Date().toISOString(),
    enviado: false,
  };
  fijar({ ...estado, calificacion: pendiente });
  const ok = await enviarCalificacion(pendiente);
  evento("sitio_calificado", { estrellas: pendiente.estrellas, enviado: ok });
  if (ok) {
    const final = { ...pendiente, enviado: true };
    fijar({ ...estado, calificacion: final });
    return final;
  }
  return pendiente;
}

export async function reintentarCalificacion() {
  asegurar();
  const c = estado.calificacion;
  if (!c || c.enviado || !REGISTRO_URL) return;
  if (await enviarCalificacion(c)) fijar({ ...estado, calificacion: { ...c, enviado: true } });
}
