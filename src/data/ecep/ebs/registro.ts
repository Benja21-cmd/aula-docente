import type { Area } from "../areas";
import { AREAS_EBS } from "./areas";

/** Especialidades de Educación Básica de segundo ciclo (y Parvularia, que usa el mismo formato): todas comparten la misma estructura de datos. */
export interface EbsInfo {
  /** Identificador de la especialidad (el que se guarda en la URL y en el almacenamiento). */
  id: string;
  /** Carpeta de datos (src/data/ecep/ebs/<slug>) y de imágenes (public/ecep/eb-<slug>). */
  slug: string;
  /** Prefijo de los identificadores de sus preguntas (<prefijo>-<año>-<n>). */
  prefijo: string;
  /** Ya trae explicaciones paso a paso redactadas. */
  explicaciones: boolean;
}

export const EBS: EbsInfo[] = [
  { id: "lenguaje-basica", slug: "lenguaje", prefijo: "ebl", explicaciones: false },
  { id: "matematica-basica", slug: "matematica", prefijo: "ebm", explicaciones: false },
  { id: "ciencias-basica", slug: "ciencias", prefijo: "ebc", explicaciones: false },
  { id: "historia-basica", slug: "historia", prefijo: "ebh", explicaciones: false },
  { id: "edfisica-basica", slug: "edfisica", prefijo: "ebe", explicaciones: false },
  { id: "artes-basica", slug: "artes", prefijo: "eba", explicaciones: false },
  { id: "ingles-basica", slug: "ingles", prefijo: "ebi", explicaciones: false },
  { id: "musica-basica", slug: "musica", prefijo: "ebu", explicaciones: false },
  { id: "frances-basica", slug: "frances", prefijo: "ebf", explicaciones: false },
  { id: "tecnologia-basica", slug: "tecnologia", prefijo: "ebt", explicaciones: false },
  {
    id: "religion-catolica-basica",
    slug: "religion-catolica",
    prefijo: "ebk",
    explicaciones: false,
  },
  {
    id: "religion-evangelica-basica",
    slug: "religion-evangelica",
    prefijo: "ebv",
    explicaciones: false,
  },
  { id: "parvularia", slug: "parvularia", prefijo: "epp", explicaciones: false },
  {
    id: "artes-visuales-media",
    slug: "artes-visuales-media",
    prefijo: "mav",
    explicaciones: false,
  },
  { id: "biologia-media", slug: "biologia-media", prefijo: "mbi", explicaciones: false },
  {
    id: "ciencia-ciudadania-media",
    slug: "ciencia-ciudadania-media",
    prefijo: "mcc",
    explicaciones: false,
  },
  { id: "filosofia-media", slug: "filosofia-media", prefijo: "mfl", explicaciones: false },
  { id: "fisica-media", slug: "fisica-media", prefijo: "mfs", explicaciones: false },
  { id: "frances-media", slug: "frances-media", prefijo: "mfr", explicaciones: false },
  { id: "historia-media", slug: "historia-media", prefijo: "mhi", explicaciones: false },
  { id: "ingles-media", slug: "ingles-media", prefijo: "min", explicaciones: false },
  { id: "musica-media", slug: "musica-media", prefijo: "mmu", explicaciones: false },
  { id: "quimica-media", slug: "quimica-media", prefijo: "mqu", explicaciones: false },
  {
    id: "religion-catolica-media",
    slug: "religion-catolica-media",
    prefijo: "mrc",
    explicaciones: false,
  },
  {
    id: "religion-evangelica-media",
    slug: "religion-evangelica-media",
    prefijo: "mre",
    explicaciones: false,
  },
  { id: "tecnologia-media", slug: "tecnologia-media", prefijo: "mte", explicaciones: false },
  { id: "edfisica-media", slug: "edfisica-media", prefijo: "mef", explicaciones: false },
  {
    id: "educacion-ciudadana-media",
    slug: "educacion-ciudadana-media",
    prefijo: "mec",
    explicaciones: false,
  },
  {
    id: "dea-especial",
    slug: "dea-especial",
    prefijo: "edd",
    explicaciones: false,
  },
  {
    id: "discapacidad-intelectual",
    slug: "discapacidad-intelectual",
    prefijo: "edi",
    explicaciones: false,
  },
  {
    id: "discapacidad-auditiva",
    slug: "discapacidad-auditiva",
    prefijo: "eda",
    explicaciones: false,
  },
  {
    id: "discapacidad-visual",
    slug: "discapacidad-visual",
    prefijo: "edv",
    explicaciones: false,
  },
  {
    id: "discapacidad-multiple",
    slug: "discapacidad-multiple",
    prefijo: "edm",
    explicaciones: false,
  },
  {
    id: "tel-especial",
    slug: "tel-especial",
    prefijo: "edt",
    explicaciones: false,
  },
  {
    id: "tea-especial",
    slug: "tea-especial",
    prefijo: "eds",
    explicaciones: false,
  },
];

export const ebsPorId = (id: string): EbsInfo | undefined => EBS.find((e) => e.id === id);

/** Especialidad de segundo ciclo a la que pertenece una pregunta, según el prefijo de su id. */
export const ebsDePregunta = (id: string): EbsInfo | undefined =>
  EBS.find((e) => id.startsWith(`${e.prefijo}-`));

export const areasEbs = (info: EbsInfo): Area[] => AREAS_EBS[info.slug] ?? [];
