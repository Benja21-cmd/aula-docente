export interface Specialty {
  id: string;
  name: string;
  level: string;
  active: boolean;
}

export const PILOT_ID = "logistica-tp";

export const SPECIALTIES: Specialty[] = [
  { id: PILOT_ID, name: "Logística", level: "Liceo Técnico Profesional", active: true },
  {
    id: "administracion-tp",
    name: "Administración",
    level: "Liceo Técnico Profesional",
    active: false,
  },
  { id: "matematica-media", name: "Matemática", level: "Enseñanza Media", active: false },
  {
    id: "lenguaje-basica",
    name: "Lenguaje y Comunicación",
    level: "Enseñanza Básica",
    active: false,
  },
];
