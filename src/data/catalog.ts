import { z } from "zod";
import { SPECIALTIES, SYLLABUS_AREAS, SAMPLE_QUESTIONS } from "./logistics-pilot";

export const specialtySearch = z.object({ especialidad: z.string().optional() });
export function getSpecialty(id = "logistica-tp") {
  return SPECIALTIES.find((specialty) => specialty.id === id);
}
export function getStudyContent(id = "logistica-tp") {
  const specialty = getSpecialty(id);
  return {
    specialty,
    areas: specialty?.id === "logistica-tp" ? SYLLABUS_AREAS : [],
    questions: specialty?.id === "logistica-tp" ? SAMPLE_QUESTIONS : [],
  };
}
