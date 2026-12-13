import { useSyncExternalStore } from "react";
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

/**
 * Número de WhatsApp (con código de país, sin «+», p. ej. 56912345678) al que se mandan los
 * reportes cuando no hay hoja de Google. Se define con VITE_REPORTES_WHATSAPP; sin él se usa el
 * menú de compartir del dispositivo (la persona elige a quién se lo manda).
 */
export const REPORTES_WHATSAPP: string = (import.meta.env["VITE_REPORTES_WHATSAPP"] ?? "").replace(
  /\D/g,
  "",
);

/** ¿Los reportes llegan solos al equipo (hoja de Google)? Si no, hay que mandarlos con un toque. */
export const REPORTES_AUTOMATICOS: boolean = Boolean(REGISTRO_URL);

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
  /** La persona ya lo mandó por WhatsApp o lo copió. */
  compartido?: boolean;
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

const EVENTO = "deprofe:reportes";

function escribir(lista: Reporte[]) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(lista.slice(-MAX_GUARDADOS)));
  } catch {
    // Sin almacenamiento: el reporte igual se intenta enviar.
  }
  window.dispatchEvent(new Event(EVENTO));
}

/** Los reportes guardados en este dispositivo; la pantalla se actualiza sola al cambiar. */
export function useReportes(): Reporte[] {
  const crudo = useSyncExternalStore(
    (avisar) => {
      window.addEventListener(EVENTO, avisar);
      window.addEventListener("storage", avisar);
      return () => {
        window.removeEventListener(EVENTO, avisar);
        window.removeEventListener("storage", avisar);
      };
    },
    () => localStorage.getItem(CLAVE) ?? "",
    () => "",
  );
  return crudo ? leer() : [];
}

export const reportesGuardados = leer;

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

/** Reportes que todavía no llegaron al equipo: ni enviados solos ni mandados por la persona. */
export const porMandar = () => leer().filter((r) => !r.enviado && !r.compartido);

/** El texto que se manda: legible para quien lo recibe, una línea por dato. */
export function textoDeReportes(lista: Reporte[]): string {
  const motivo = (id: MotivoId) => MOTIVOS.find((m) => m.id === id)?.texto ?? id;
  const bloques = lista.map((r, i) =>
    [
      `${i + 1}) Prueba ${r.anio}, pregunta ${r.numero} (${r.especialidad}) [${r.pregunta}]`,
      `   Problema: ${motivo(r.motivo)}`,
      r.marco ? `   Marqué: ${r.marco}` : "",
      r.comentario ? `   Detalle: ${r.comentario}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
  );
  return `Reportes de preguntas de DeProfe! (${lista.length})\n\n${bloques.join("\n\n")}`;
}

function marcarCompartidos(ids: string[]) {
  const set = new Set(ids);
  escribir(leer().map((r) => (set.has(r.pregunta) ? { ...r, compartido: true } : r)));
}

export type ResultadoEnvio = "mandado" | "copiado" | "cancelado" | "error";

/**
 * Manda los reportes: por WhatsApp al número configurado o, si no hay, con el menú de compartir del
 * dispositivo; en un computador sin ese menú los deja copiados para pegarlos donde se quiera.
 */
export async function mandarReportes(lista: Reporte[]): Promise<ResultadoEnvio> {
  if (!lista.length) return "cancelado";
  const texto = textoDeReportes(lista);
  const ids = lista.map((r) => r.pregunta);
  try {
    if (REPORTES_WHATSAPP) {
      window.open(
        `https://wa.me/${REPORTES_WHATSAPP}?text=${encodeURIComponent(texto)}`,
        "_blank",
        "noopener",
      );
      marcarCompartidos(ids);
      return "mandado";
    }
    if (typeof navigator.share === "function") {
      await navigator.share({ title: "Reportes de DeProfe!", text: texto });
      marcarCompartidos(ids);
      return "mandado";
    }
    await navigator.clipboard.writeText(texto);
    marcarCompartidos(ids);
    return "copiado";
  } catch (e) {
    return e instanceof DOMException && e.name === "AbortError" ? "cancelado" : "error";
  }
}

/** Copia el texto de los reportes al portapapeles (para pegarlo donde se quiera). */
export async function copiarReportes(lista: Reporte[]): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(textoDeReportes(lista));
    marcarCompartidos(lista.map((r) => r.pregunta));
    return true;
  } catch {
    return false;
  }
}

export async function reintentarReportes() {
  if (!REGISTRO_URL) return;
  for (const r of leer().filter((x) => !x.enviado)) {
    if (await enviarReporte(r)) {
      escribir(leer().map((x) => (x.pregunta === r.pregunta ? { ...r, enviado: true } : x)));
    }
  }
}
