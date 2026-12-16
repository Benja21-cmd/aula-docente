import { evento } from "@/lib/analitica";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouterState } from "@tanstack/react-router";
import {
  cargarContenido,
  contenidoEnEspera,
  getStudyContent,
  getSpecialty,
  type Contenido,
} from "@/data/catalog";
import { useHidratado } from "@/hooks/use-hidratado";
import { PILOT_ID } from "@/data/specialties";

const CLAVE = "deprofe.especialidad.v1";
const oyentes = new Set<() => void>();

function guardada(): string | null {
  try {
    return localStorage.getItem(CLAVE);
  } catch {
    return null;
  }
}

function suscribir(f: () => void) {
  oyentes.add(f);
  return () => {
    oyentes.delete(f);
  };
}

/** Recuerda la especialidad elegida en este dispositivo. */
export function elegirEspecialidad(id: string) {
  if (!getSpecialty(id)) return;
  try {
    localStorage.setItem(CLAVE, id);
  } catch {
    // Sin almacenamiento disponible: la elección vale solo mientras el enlace la lleve.
  }
  oyentes.forEach((f) => f());
  evento("especialidad_elegida", { esp: id });
}

const valida = (id: string | null | undefined) => (id && getSpecialty(id) ? id : undefined);

/**
 * Especialidad que se está estudiando: la del enlace (?especialidad=…) si viene, si no la última
 * elegida en el dispositivo y, por defecto, Logística. El HTML estático se genera con Logística;
 * se cambia recién al hidratar, por eso en el servidor siempre devuelve la de partida.
 */
export function useEspecialidadActiva(): string {
  const enUrl = useRouterState({
    select: (s) => (s.location.search as { especialidad?: unknown }).especialidad,
  });
  const recordada = useSyncExternalStore(suscribir, guardada, () => null);
  const hidratado = useHidratado();
  const delEnlace = hidratado ? valida(typeof enUrl === "string" ? enUrl : undefined) : undefined;
  useEffect(() => {
    if (delEnlace && delEnlace !== guardada()) elegirEspecialidad(delEnlace);
  }, [delEnlace]);
  return delEnlace ?? valida(recordada) ?? PILOT_ID;
}

/**
 * Lo que la persona eligió: la del enlace (?especialidad=…) o la recordada en este dispositivo.
 * `listo` es falso hasta hidratar (el HTML estático no sabe qué eligió); `id` es null si aún no
 * eligió ninguna. No hay especialidad por defecto: quien no eligió no está estudiando ninguna.
 */
function useEleccion(): { listo: boolean; id: string | null } {
  const enUrl = useRouterState({
    select: (s) => (s.location.search as { especialidad?: unknown }).especialidad,
  });
  const recordada = useSyncExternalStore(suscribir, guardada, () => "pendiente");
  const hidratado = useHidratado();
  const listo = hidratado && recordada !== "pendiente";
  const id = listo
    ? (valida(typeof enUrl === "string" ? enUrl : undefined) ?? valida(recordada) ?? null)
    : null;
  return { listo, id };
}

/** Verdadero cuando ya se hidrató y la persona aún no eligió especialidad. */
export function useSinEleccion(): boolean {
  const { listo, id } = useEleccion();
  return listo && id === null;
}

/** La especialidad elegida, o null si todavía no eligió (o aún no se hidrata). */
export function useEspecialidadElegida(): string | null {
  return useEleccion().id;
}

/**
 * Contenido de una especialidad; `cargando` es verdadero mientras se descarga su banco.
 * Al hidratar siempre devuelve el contenido en espera (lo mismo que trae el HTML estático),
 * aunque el banco ya esté en memoria, para no provocar errores de hidratación.
 */
export function useContenidoDe(id: string): Contenido {
  const hidratado = useHidratado();
  const [, avisar] = useState(0);
  const c = hidratado ? getStudyContent(id) : contenidoEnEspera(id);
  const pendiente = c.cargando;
  useEffect(() => {
    if (!hidratado || !pendiente) return;
    let vivo = true;
    void cargarContenido(id).then(() => vivo && avisar((n) => n + 1));
    return () => {
      vivo = false;
    };
  }, [id, hidratado, pendiente]);
  return c;
}

/** Contenido de la especialidad activa. */
export function useContenido(): Contenido {
  return useContenidoDe(useEspecialidadActiva());
}
