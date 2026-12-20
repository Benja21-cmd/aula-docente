import { evento } from "@/lib/analitica";
import {
  CAMPANA_EXPERIENCIA,
  CAMPANA_MENSAJE,
  campanaVigente,
  claveExperiencia,
  claveMensaje,
  claveMensajeSesion,
  fijarMarca,
  leerMarca,
} from "@/lib/anuncios";
import { REGISTRO_URL } from "@/lib/registro";

/**
 * Encuesta breve «Tu experiencia en la ECEP 2026».
 *
 * Reúne en UNA pantalla lo mismo que el cuestionario de tres pasos (conformidad, parecido con lo
 * esperado, utilidad de DeProfe!, qué reforzar y un comentario), para que responderla tome menos de
 * un minuto. Es voluntaria, todas las preguntas se pueden omitir y no pide datos personales ni el
 * resultado oficial. Va aparte de «Califícanos» (tras tres ensayos) y del mensaje institucional.
 *
 * Las respuestas se envían a la hoja de Google (VITE_REGISTRO_URL) con la acción «experiencia_ecep».
 * Si el script de la hoja aún no la conoce, quedan guardadas tal cual en la pestaña «Sin procesar».
 */
export const CONFIG_EXPERIENCIA = {
  /** Versión del texto y de las preguntas, para comparar resultados si algún día cambian. */
  version: "1.0",
  maxComentario: 1000,
} as const;

export type Especial = "incierto" | "sin_expectativa" | "no_utilizo_deprofe";
export type Valor = number | Especial | null;

export interface Pregunta {
  id: "q1" | "q2" | "q3";
  texto: string;
  /** Las cinco etiquetas, de 1 a 5. */
  etiquetas: readonly [string, string, string, string, string];
  /** Alternativa excluyente, fuera de la escala. */
  especial: { valor: Especial; texto: string };
}

export const PREGUNTAS: readonly Pregunta[] = [
  {
    id: "q1",
    texto: "¿Qué tan conforme quedaste con tu desempeño al finalizar la prueba?",
    etiquetas: [
      "Muy disconforme",
      "Disconforme",
      "Ni conforme ni disconforme",
      "Conforme",
      "Muy conforme",
    ],
    especial: { valor: "incierto", texto: "Aún no lo tengo claro" },
  },
  {
    id: "q2",
    texto: "¿Qué tan similares fueron las preguntas a las que esperabas encontrar?",
    etiquetas: [
      "Nada similares",
      "Poco similares",
      "Moderadamente similares",
      "Bastante similares",
      "Muy similares",
    ],
    especial: { valor: "sin_expectativa", texto: "No tenía una expectativa clara" },
  },
  {
    id: "q3",
    texto: "¿Qué tan útil te resultó DeProfe! para prepararte?",
    etiquetas: ["Nada útil", "Poco útil", "Moderadamente útil", "Bastante útil", "Muy útil"],
    especial: { valor: "no_utilizo_deprofe", texto: "No utilicé DeProfe! para prepararme" },
  },
] as const;

/** Códigos estables de «¿Qué te gustaría que reforzáramos?»; las etiquetas pueden cambiar. */
export const REFUERZOS = [
  { codigo: "nuevos_ejercicios", texto: "Nuevos ejercicios y casos de aplicación" },
  { codigo: "comprension_disciplinar", texto: "Comprensión disciplinar" },
  { codigo: "razonamiento_pedagogico", texto: "Razonamiento pedagógico" },
  { codigo: "explicacion_retroalimentacion", texto: "Explicación y retroalimentación de respuestas" },
  { codigo: "ensayos_tiempo", texto: "Ensayos y gestión del tiempo" },
  { codigo: "otra", texto: "Otra sugerencia" },
] as const;

const CODIGOS_REFUERZO: ReadonlySet<string> = new Set(REFUERZOS.map((r) => r.codigo));

export interface Respuestas {
  q1: Valor;
  q2: Valor;
  q3: Valor;
  q4: string[];
  q5: string;
}

export const RESPUESTAS_VACIAS: Respuestas = { q1: null, q2: null, q3: null, q4: [], q5: "" };

/** Valor permitido para una pregunta: un entero de 1 a 5, su alternativa excluyente, o nada. */
export function valorValido(p: Pregunta, v: Valor): boolean {
  if (v === null) return true;
  if (typeof v === "number") return Number.isInteger(v) && v >= 1 && v <= 5;
  return v === p.especial.valor;
}

/** ¿Hay algo que enviar? Una encuesta totalmente vacía no se registra como respondida. */
export function hayRespuesta(r: Respuestas): boolean {
  return r.q1 !== null || r.q2 !== null || r.q3 !== null || r.q4.length > 0 || r.q5.trim() !== "";
}

/** Valida y arma lo que se envía. Devuelve null si no hay nada que enviar o algo no es válido. */
export function armarEnvio(r: Respuestas, id: string, ahora = new Date()) {
  if (!hayRespuesta(r)) return null;
  for (const p of PREGUNTAS) if (!valorValido(p, r[p.id])) return null;
  if (new Set(r.q4).size !== r.q4.length || !r.q4.every((c) => CODIGOS_REFUERZO.has(c))) return null;
  const comentario = r.q5.trim();
  if (comentario.length > CONFIG_EXPERIENCIA.maxComentario) return null;
  return {
    accion: "experiencia_ecep",
    campana: CAMPANA_EXPERIENCIA.id,
    version: CONFIG_EXPERIENCIA.version,
    id,
    q1: r.q1,
    q2: r.q2,
    q3: r.q3,
    // Sin selección es «no contestó», no «ninguna».
    q4: r.q4.length ? r.q4 : null,
    q5: comentario || null,
    creado: ahora.toISOString(),
  };
}

/** Manda las respuestas a la hoja. «Enviada» significa que la petición salió (no-cors no deja leer la respuesta). */
export async function enviarExperiencia(r: Respuestas, id: string): Promise<boolean> {
  const cuerpo = armarEnvio(r, id);
  if (!REGISTRO_URL || !cuerpo) return false;
  try {
    await fetch(REGISTRO_URL, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(cuerpo),
    });
    return true;
  } catch {
    return false;
  }
}

export type EstadoExperiencia = "respondida" | "ahora_no" | "no_rindio";

export function estadoExperiencia(): EstadoExperiencia | null {
  const crudo = leerMarca(claveExperiencia());
  if (!crudo) return null;
  try {
    const e = (JSON.parse(crudo) as { estado?: string }).estado;
    return e === "respondida" || e === "ahora_no" || e === "no_rindio" ? e : null;
  } catch {
    return null;
  }
}

/** Anota lo que decidió la persona; con eso la invitación no vuelve a abrirse sola. */
export function anotarExperiencia(estado: EstadoExperiencia) {
  fijarMarca(claveExperiencia(), JSON.stringify({ estado, fecha: Date.now() }));
  evento(`experiencia_ecep_${estado}`, {});
}

/**
 * ¿Corresponde invitar ahora? Solo a quien ya vio el mensaje institucional en una visita anterior
 * (nunca en la misma, para no apilar ventanas ni presionar), mientras la campaña esté vigente y
 * mientras no haya respondido ni descartado la invitación.
 */
export function debeInvitarExperiencia(ahora = Date.now()): boolean {
  if (!campanaVigente(CAMPANA_EXPERIENCIA, ahora)) return false;
  if (estadoExperiencia() !== null) return false;
  if (leerMarca(claveMensaje(CAMPANA_MENSAJE)) === null) return false;
  if (leerMarca(claveMensajeSesion(CAMPANA_MENSAJE), "sesion") !== null) return false;
  return true;
}
