import { useEffect, useSyncExternalStore } from "react";

/**
 * Campañas de comunicación con la comunidad docente tras la ECEP 2026.
 *
 * Para activar o retirar una campaña basta con cambiar `activa` (o fijar `hasta`) aquí y publicar.
 * Nada de lo que se guarda en este archivo sale del dispositivo: solo se recuerda, en el propio
 * navegador, si la persona ya vio el anuncio, para no mostrárselo otra vez.
 */
export interface Campana {
  /** Identificador estable: cambiarlo reinicia la campaña para todos; corregir textos no lo requiere. */
  id: string;
  activa: boolean;
  /** Fecha de publicación (ISO). Antes de ella no se muestra. */
  desde: string;
  /** Fecha de retiro (ISO), opcional. La decide quien administra: no hay vencimiento por defecto. */
  hasta: string | null;
}

/** Mensaje institucional «Una prueba no define el valor de un docente». */
export const CAMPANA_MENSAJE: Campana = {
  id: "post_ecep_2026",
  activa: true,
  desde: "2026-12-19T00:00:00-03:00",
  hasta: null,
};

/** Encuesta breve «Tu experiencia en la ECEP 2026» (se ofrece en una visita posterior al mensaje). */
export const CAMPANA_EXPERIENCIA: Campana = {
  id: "experiencia_ecep_2026",
  activa: true,
  desde: "2026-12-19T00:00:00-03:00",
  hasta: null,
};

export function campanaVigente(c: Campana, ahora = Date.now()): boolean {
  if (!c.activa) return false;
  if (ahora < Date.parse(c.desde)) return false;
  if (c.hasta && ahora >= Date.parse(c.hasta)) return false;
  return true;
}

/* ---------------------------------------------------------------------------------------------
 * Memoria local: una clave en localStorage (permanente) o sessionStorage (solo esta visita), con
 * un respaldo en memoria por si el navegador no deja guardar: así nada se repite mientras la
 * pestaña siga abierta, aunque falle el almacenamiento.
 * ------------------------------------------------------------------------------------------- */

type Medio = "local" | "sesion";

const enMemoria = new Map<string, string>();
const oyentes = new Set<() => void>();

function almacen(medio: Medio): Storage | null {
  try {
    return medio === "local" ? localStorage : sessionStorage;
  } catch {
    return null;
  }
}

export function leerMarca(clave: string, medio: Medio = "local"): string | null {
  const dato = enMemoria.get(`${medio}:${clave}`);
  if (dato !== undefined) return dato;
  try {
    return almacen(medio)?.getItem(clave) ?? null;
  } catch {
    return null;
  }
}

export function fijarMarca(clave: string, valor: string, medio: Medio = "local") {
  enMemoria.set(`${medio}:${clave}`, valor);
  try {
    almacen(medio)?.setItem(clave, valor);
  } catch {
    // Sin almacenamiento: queda solo en memoria, mientras la pestaña siga abierta.
  }
  oyentes.forEach((f) => f());
}

function suscribir(f: () => void) {
  oyentes.add(f);
  const alCambiar = (e: StorageEvent) => {
    // Si el anuncio se cerró en otra pestaña, esta se entera y no lo abre.
    if (e.storageArea === null || e.key === null || e.key.startsWith("deprofe.")) f();
  };
  window.addEventListener("storage", alCambiar);
  return () => {
    oyentes.delete(f);
    window.removeEventListener("storage", alCambiar);
  };
}

/** Lee una marca y se actualiza cuando cambia. En el servidor siempre es `null`. */
export function useMarca(clave: string, medio: Medio = "local"): string | null {
  return useSyncExternalStore(
    suscribir,
    () => leerMarca(clave, medio),
    () => null,
  );
}

export const claveMensaje = (c: Campana = CAMPANA_MENSAJE) => `deprofe.anuncio.${c.id}`;
export const claveExperiencia = (c: Campana = CAMPANA_EXPERIENCIA) => `deprofe.encuesta.${c.id}`;

/* ---------------------------------------------------------------------------------------------
 * Una ventana a la vez: quien abre un anuncio o una encuesta se anota aquí, y los demás esperan.
 * ------------------------------------------------------------------------------------------- */

let abiertos = 0;
const oyentesModal = new Set<() => void>();

function avisarModal() {
  oyentesModal.forEach((f) => f());
}

/** ¿Hay ahora una ventana prioritaria abierta? (para comprobarlo justo antes de abrir otra) */
export function hayModalAbierto(): boolean {
  return abiertos > 0;
}

/** Anota que este componente tiene una ventana prioritaria abierta mientras `abierto` sea verdadero. */
export function useRegistrarModal(abierto: boolean) {
  useEffect(() => {
    if (!abierto) return;
    abiertos += 1;
    avisarModal();
    return () => {
      abiertos -= 1;
      avisarModal();
    };
  }, [abierto]);
}

/** Verdadero si hay una ventana prioritaria abierta (el mensaje, la encuesta o «Califícanos»). */
export function useHayModalPrioritario(): boolean {
  return useSyncExternalStore(
    (f) => {
      oyentesModal.add(f);
      return () => {
        oyentesModal.delete(f);
      };
    },
    () => abiertos > 0,
    () => false,
  );
}
