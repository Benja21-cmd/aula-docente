import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouterState } from "@tanstack/react-router";
import { cargarContenido, getStudyContent, getSpecialty, type Contenido } from "@/data/catalog";
import { useHidratado } from "@/hooks/use-hidratado";
import { PILOT_ID } from "@/data/specialties";

const CLAVE = "krentia.especialidad.v1";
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

/** Contenido de la especialidad activa; `cargando` es verdadero mientras se descarga su banco. */
export function useContenido(): Contenido {
  const id = useEspecialidadActiva();
  const [, avisar] = useState(0);
  const c = getStudyContent(id);
  const pendiente = c.cargando;
  useEffect(() => {
    if (!pendiente) return;
    let vivo = true;
    void cargarContenido(id).then(() => vivo && avisar((n) => n + 1));
    return () => {
      vivo = false;
    };
  }, [id, pendiente]);
  return c;
}
