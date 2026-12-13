import type { NivelId } from "./niveles";

export interface Specialty {
  id: string;
  name: string;
  /** Nombre corto para el selector del encabezado. */
  short?: string;
  level: string;
  /** Nivel de la ECEP al que pertenece; ordena el directorio de especialidades. */
  nivel: NivelId;
  active: boolean;
  /** Resumen del banco para mostrarlo sin descargarlo (un test lo compara con el banco real). */
  resumen?: { preguntas: number; desde: number; hasta: number; ejes: number };
}

export const PILOT_ID = "logistica-tp";
export const RRHH_ID = "administracion-rrhh-tp";
export const LL_ID = "lengua-literatura-media";
export const MAT_ID = "matematica-media";
export const EB_ID = "generalista-basica";

export const SPECIALTIES: Specialty[] = [
  {
    id: PILOT_ID,
    name: "Logística",
    level: "Liceo Técnico Profesional",
    nivel: "tp",
    active: true,
  },
  {
    id: RRHH_ID,
    name: "Administración, mención Recursos Humanos",
    short: "Adm. RR.HH.",
    level: "Liceo Técnico Profesional",
    nivel: "tp",
    active: true,
    resumen: { preguntas: 338, desde: 2018, hasta: 2024, ejes: 9 },
  },
  {
    id: LL_ID,
    name: "Lengua y Literatura",
    level: "Enseñanza Media",
    nivel: "media",
    active: true,
    resumen: { preguntas: 389, desde: 2017, hasta: 2024, ejes: 5 },
  },
  {
    id: MAT_ID,
    name: "Matemática",
    level: "Enseñanza Media",
    nivel: "media",
    active: true,
    resumen: { preguntas: 388, desde: 2017, hasta: 2024, ejes: 4 },
  },
  {
    id: EB_ID,
    name: "Generalista, primer ciclo",
    short: "Generalista",
    level: "Enseñanza Básica",
    nivel: "basica",
    active: true,
    resumen: { preguntas: 336, desde: 2017, hasta: 2024, ejes: 4 },
  },
  {
    id: "lenguaje-basica",
    name: "Lenguaje y Comunicación, segundo ciclo",
    short: "Lenguaje",
    level: "Enseñanza Básica",
    nivel: "basica",
    active: true,
    resumen: { preguntas: 389, desde: 2017, hasta: 2024, ejes: 3 },
  },
  {
    id: "matematica-basica",
    name: "Matemática, segundo ciclo",
    short: "Matemática",
    level: "Enseñanza Básica",
    nivel: "basica",
    active: true,
    resumen: { preguntas: 392, desde: 2017, hasta: 2024, ejes: 5 },
  },
  {
    id: "ciencias-basica",
    name: "Ciencias Naturales, segundo ciclo",
    short: "Ciencias Naturales",
    level: "Enseñanza Básica",
    nivel: "basica",
    active: true,
    resumen: { preguntas: 389, desde: 2017, hasta: 2024, ejes: 7 },
  },
  {
    id: "historia-basica",
    name: "Historia, Geografía y Cs. Sociales, segundo ciclo",
    short: "Historia",
    level: "Enseñanza Básica",
    nivel: "basica",
    active: true,
    resumen: { preguntas: 394, desde: 2017, hasta: 2024, ejes: 4 },
  },
  {
    id: "edfisica-basica",
    name: "Educación Física, segundo ciclo",
    short: "Ed. Física",
    level: "Enseñanza Básica",
    nivel: "basica",
    active: true,
    resumen: { preguntas: 395, desde: 2017, hasta: 2024, ejes: 3 },
  },
  {
    id: "artes-basica",
    name: "Artes Visuales, segundo ciclo",
    short: "Artes Visuales",
    level: "Enseñanza Básica",
    nivel: "basica",
    active: true,
    resumen: { preguntas: 414, desde: 2017, hasta: 2024, ejes: 3 },
  },
  {
    id: "ingles-basica",
    name: "Inglés, segundo ciclo",
    short: "Inglés",
    level: "Enseñanza Básica",
    nivel: "basica",
    active: true,
    resumen: { preguntas: 354, desde: 2017, hasta: 2024, ejes: 4 },
  },
  {
    id: "musica-basica",
    name: "Música, segundo ciclo",
    short: "Música",
    level: "Enseñanza Básica",
    nivel: "basica",
    active: true,
    resumen: { preguntas: 414, desde: 2017, hasta: 2024, ejes: 4 },
  },
  {
    id: "frances-basica",
    name: "Francés, segundo ciclo",
    short: "Francés",
    level: "Enseñanza Básica",
    nivel: "basica",
    active: true,
    resumen: { preguntas: 60, desde: 2024, hasta: 2024, ejes: 4 },
  },
  {
    id: "tecnologia-basica",
    name: "Tecnología, segundo ciclo",
    short: "Tecnología",
    level: "Enseñanza Básica",
    nivel: "basica",
    active: true,
    resumen: { preguntas: 294, desde: 2017, hasta: 2024, ejes: 4 },
  },
  {
    id: "religion-catolica-basica",
    name: "Religión Católica, segundo ciclo",
    short: "Religión Católica",
    level: "Enseñanza Básica",
    nivel: "basica",
    active: true,
    resumen: { preguntas: 414, desde: 2017, hasta: 2024, ejes: 4 },
  },
  {
    id: "religion-evangelica-basica",
    name: "Religión Evangélica, segundo ciclo",
    short: "Religión Evangélica",
    level: "Enseñanza Básica",
    nivel: "basica",
    active: true,
    resumen: { preguntas: 414, desde: 2017, hasta: 2024, ejes: 4 },
  },
  {
    id: "parvularia",
    name: "Educación Parvularia",
    short: "Parvularia",
    level: "Educación Parvularia",
    nivel: "parvularia",
    active: true,
    resumen: { preguntas: 394, desde: 2017, hasta: 2024, ejes: 5 },
  },
];
