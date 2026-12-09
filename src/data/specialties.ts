export interface Specialty {
  id: string;
  name: string;
  /** Nombre corto para el selector del encabezado. */
  short?: string;
  level: string;
  active: boolean;
  /** Resumen del banco para mostrarlo sin descargarlo (un test lo compara con el banco real). */
  resumen?: { preguntas: number; desde: number; hasta: number; ejes: number };
}

export const PILOT_ID = "logistica-tp";
export const RRHH_ID = "administracion-rrhh-tp";

export const SPECIALTIES: Specialty[] = [
  { id: PILOT_ID, name: "Logística", level: "Liceo Técnico Profesional", active: true },
  {
    id: RRHH_ID,
    name: "Administración, mención Recursos Humanos",
    short: "Adm. RR.HH.",
    level: "Liceo Técnico Profesional",
    active: true,
    resumen: { preguntas: 338, desde: 2018, hasta: 2024, ejes: 9 },
  },
  { id: "matematica-media", name: "Matemática", level: "Enseñanza Media", active: false },
  {
    id: "lenguaje-basica",
    name: "Lenguaje y Comunicación",
    level: "Enseñanza Básica",
    active: false,
  },
];
