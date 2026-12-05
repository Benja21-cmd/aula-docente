import { z } from "zod";
import { AREAS, type Area } from "./ecep/areas";
import { FICHAS, type Ficha } from "./ecep/study";
import { BANCO, type Pregunta } from "./bank";
import { PILOT_ID, SPECIALTIES } from "./specialties";

export const specialtySearch = z.object({ especialidad: z.string().optional() });

export function getSpecialty(id: string = PILOT_ID) {
  return SPECIALTIES.find((specialty) => specialty.id === id);
}

export interface AreaConFichas extends Area {
  fichas: Ficha[];
}

const AREAS_PILOTO: AreaConFichas[] = AREAS.map((a) => ({ ...a, fichas: FICHAS[a.id] }));

/**
 * Único punto de entrada al contenido. Una especialidad sin material publicado
 * devuelve colecciones vacías, para no mostrar contenido de otra especialidad.
 */
export function getStudyContent(id: string = PILOT_ID): {
  specialty: ReturnType<typeof getSpecialty>;
  areas: AreaConFichas[];
  questions: Pregunta[];
} {
  const specialty = getSpecialty(id);
  const hayContenido = specialty?.id === PILOT_ID;
  return {
    specialty,
    areas: hayContenido ? AREAS_PILOTO : [],
    questions: hayContenido ? BANCO : [],
  };
}

/** Normaliza el parámetro de búsqueda: solo especialidades que existen. */
export function especialidadValida(id: string | undefined): string {
  return id && getSpecialty(id) ? id : PILOT_ID;
}
