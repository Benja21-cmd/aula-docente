import { REGISTRO_URL } from "@/lib/registro";

/**
 * Reportes de preguntas con errores. Igual que el registro, no hay base de datos: el reporte se
 * guarda en este dispositivo y se envía a la misma hoja de Google (VITE_REGISTRO_URL), en la
 * pestaña "Reportes". No lleva nombre ni contacto: solo la pregunta y lo que la persona escribe.
 */
export const MOTIVOS = [
  { id: "ortografia", texto: "Tiene faltas de ortografía o está mal redactada" },
  { id: "respuesta", texto: "La respuesta correcta no es la que dice" },
  { id: "imagen", texto: "Falta una imagen o no se ve bien" },
  { id: "explicacion", texto: "La explicación tiene un error" },
  { id: "otro", texto: "Otra cosa" },
] as const;

export type MotivoId = (typeof MOTIVOS)[number]["id"];

export const MAX_COMENTARIO = 600;
const MIN_COMENTARIO_OTRO = 10;

export interface Reporte {
  v: 1;
  /** Identificador de la pregunta, por ejemplo "2023-28". */
  pregunta: string;
  anio: number;
  numero: number;
  motivo: MotivoId;
  comentario: string;
  /** Letra de la alternativa que marcó la persona, o vacío. */
  marco: string;
  especialidad: string;
  creado: string;
  enviado: boolean;
}

const CLAVE = "deprofe.reportes.v1";
const MAX_GUARDADOS = 100;

function leer(): Reporte[] {
  try {
    const crudo = localStorage.getItem(CLAVE);
    if (!crudo) return [];
    const lista: unknown = JSON.parse(crudo);
    return Array.isArray(lista) ? (lista as Reporte[]).filter((r) => r?.v === 1) : [];
  } catch {
    return [];
  }
}

function escribir(lista: Reporte[]) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(lista.slice(-MAX_GUARDADOS)));
  } catch {
    // Sin almacenamiento: el reporte igual se intenta enviar.
  }
}

/** ¿Esta persona ya avisó de esta pregunta desde este dispositivo? */
export const yaReporto = (pregunta: string) => leer().some((r) => r.pregunta === pregunta);

/** Un motivo cualquiera basta; "Otra cosa" necesita que cuente qué pasó. */
export function reporteValido(motivo: MotivoId | null, comentario: string): boolean {
  if (!motivo) return false;
  const largo = comentario.trim().length;
  if (largo > MAX_COMENTARIO) return false;
  return motivo !== "otro" || largo >= MIN_COMENTARIO_OTRO;
}

export async function enviarReporte(r: Reporte): Promise<boolean> {
  if (!REGISTRO_URL) return false;
  try {
    await fetch(REGISTRO_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        accion: "reporte",
        pregunta: r.pregunta,
        anio: r.anio,
        numero: r.numero,
        motivo: r.motivo,
        comentario: r.comentario,
        marco: r.marco,
        especialidad: r.especialidad,
        creado: r.creado,
      }),
    });
    return true;
  } catch {
    return false;
  }
}

/** Guarda el reporte y lo envía; si falla la red queda pendiente y se reintenta al abrir el sitio. */
export async function reportar(
  datos: Omit<Reporte, "v" | "enviado" | "creado" | "comentario"> & { comentario: string },
): Promise<Reporte> {
  const pendiente: Reporte = {
    ...datos,
    v: 1,
    comentario: datos.comentario.trim().slice(0, MAX_COMENTARIO),
    creado: new Date().toISOString(),
    enviado: false,
  };
  escribir([...leer().filter((r) => r.pregunta !== pendiente.pregunta), pendiente]);
  const ok = await enviarReporte(pendiente);
  if (ok) {
    const final = { ...pendiente, enviado: true };
    escribir(leer().map((r) => (r.pregunta === final.pregunta ? final : r)));
    return final;
  }
  return pendiente;
}

export async function reintentarReportes() {
  if (!REGISTRO_URL) return;
  for (const r of leer().filter((x) => !x.enviado)) {
    if (await enviarReporte(r)) {
      escribir(leer().map((x) => (x.pregunta === r.pregunta ? { ...r, enviado: true } : x)));
    }
  }
}
