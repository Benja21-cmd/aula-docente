import { evento } from "@/lib/analitica";
import { REGISTRO_URL } from "@/lib/registro";
import { useSyncExternalStore } from "react";

/**
 * Encuesta de satisfacción («¿Cómo ha sido tu experiencia?»): de 1 a 5 estrellas y un comentario
 * opcional. Se ofrece en la pantalla de resultados de un ensayo nuevo, nunca antes de que la persona
 * haya podido ver sus resultados. Las respuestas se envían a la hoja de Google (VITE_REGISTRO_URL,
 * pestaña «Calificaciones»); cuántas veces se mostró y se postergó queda en la analítica.
 * Toda la frecuencia se define aquí, en CONFIG_ENCUESTA.
 */
export const CONFIG_ENCUESTA = {
  /** Versión del texto y las preguntas, para comparar resultados si algún día cambian. */
  version: "1.1",
  /** Ensayos terminados que debe llevar la persona para recibir la primera invitación. */
  ensayosParaPrimera: 3,
  /** Si dijo «Ahora no» o cerró la ventana: cuántos ensayos nuevos deben pasar antes de volver a invitar. */
  ensayosTrasPostergar: 3,
  /** Si respondió: ensayos nuevos y días de silencio (deben cumplirse ambos). */
  ensayosTrasResponder: 3,
  diasTrasResponder: 30,
  maxComentario: 1500,
  /** Tiempo que se deja ver el resultado antes de abrir la ventana. */
  esperaMs: 7000,
} as const;

export const ETIQUETAS_ESTRELLAS = [
  "Muy insatisfecho",
  "Insatisfecho",
  "Neutral",
  "Satisfecho",
  "Muy satisfecho",
] as const;

/** Lo último que hizo la persona con la invitación. */
export interface Accion {
  tipo: "respondida" | "postergada";
  /** Momento (ms) en que lo hizo; los ensayos «nuevos» son los terminados después. */
  fecha: number;
}

interface Estado {
  ultima: Accion | null;
}

const CLAVE = "deprofe.encuesta.v2";
const VACIO: Estado = { ultima: null };
let estado: Estado = VACIO;
let cargado = false;
const oyentes = new Set<() => void>();

function leer(): Estado {
  try {
    const crudo = localStorage.getItem(CLAVE);
    if (!crudo) return VACIO;
    const u = (JSON.parse(crudo) as Partial<Estado>).ultima;
    if (u && (u.tipo === "respondida" || u.tipo === "postergada") && typeof u.fecha === "number") {
      return { ultima: { tipo: u.tipo, fecha: u.fecha } };
    }
    return VACIO;
  } catch {
    return VACIO;
  }
}

function asegurar() {
  if (cargado || typeof localStorage === "undefined") return;
  cargado = true;
  estado = leer();
  // Si la respondió o la pospuso en otra pestaña, esta se entera y no la vuelve a abrir.
  window.addEventListener("storage", (e) => {
    if (e.key !== CLAVE) return;
    estado = leer();
    oyentes.forEach((f) => f());
  });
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

export function useEstadoEncuesta(): Estado {
  return useSyncExternalStore(
    (f) => {
      asegurar();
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

const DIA_MS = 86_400_000;

/**
 * ¿Corresponde invitar? `fechas` son las de los ensayos terminados y guardados (uno por intento
 * válido: no cuentan los abandonados ni volver a mirar uno ya hecho).
 */
export function debeInvitar(fechas: number[], e: Estado, ahora: number): boolean {
  if (fechas.length < CONFIG_ENCUESTA.ensayosParaPrimera) return false;
  const u = e.ultima;
  if (!u) return true;
  const nuevos = fechas.filter((f) => f > u.fecha).length;
  if (u.tipo === "postergada") return nuevos >= CONFIG_ENCUESTA.ensayosTrasPostergar;
  return (
    nuevos >= CONFIG_ENCUESTA.ensayosTrasResponder &&
    ahora - u.fecha >= CONFIG_ENCUESTA.diasTrasResponder * DIA_MS
  );
}

export function posponerEncuesta(ahora = Date.now()) {
  asegurar();
  fijar({ ultima: { tipo: "postergada", fecha: ahora } });
  evento("encuesta_postergada", {});
}

export const calificacionValida = (estrellas: number) =>
  Number.isInteger(estrellas) && estrellas >= 1 && estrellas <= 5;

export interface Respuesta {
  estrellas: number;
  comentario: string;
  especialidad: string;
  /** Ensayos terminados al responder. */
  ensayos: number;
  nombre?: string;
  contacto?: string;
}

/**
 * Manda la respuesta a la hoja. Con `no-cors` el navegador no deja leer la respuesta de Google, así
 * que «enviada» significa que la petición salió; si no hay conexión o falla, devuelve false.
 */
export async function enviarRespuesta(r: Respuesta): Promise<boolean> {
  if (!REGISTRO_URL || !calificacionValida(r.estrellas)) return false;
  try {
    await fetch(REGISTRO_URL, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        accion: "calificacion",
        version: CONFIG_ENCUESTA.version,
        estrellas: r.estrellas,
        comentario: r.comentario.trim().slice(0, CONFIG_ENCUESTA.maxComentario),
        mejora: "",
        especialidad: r.especialidad,
        ensayos: r.ensayos,
        nombre: r.nombre ?? "",
        contacto: r.contacto ?? "",
        creado: new Date().toISOString(),
      }),
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * Envía la respuesta. Solo si salió bien se anota como respondida (y empieza el período de silencio);
 * si falla no se guarda nada, para que la persona pueda reintentar sin perder lo escrito.
 */
export async function responderEncuesta(r: Respuesta): Promise<boolean> {
  asegurar();
  const ok = await enviarRespuesta(r);
  if (ok) {
    fijar({ ultima: { tipo: "respondida", fecha: Date.now() } });
    evento("encuesta_respondida", { estrellas: r.estrellas });
  }
  return ok;
}

export function invitacionMostrada() {
  evento("encuesta_mostrada", {});
}
