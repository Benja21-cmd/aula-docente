/**
 * Niveles de la Evaluación de Conocimientos Específicos y Pedagógicos. Cada especialidad
 * pertenece a un nivel; el directorio de especialidades se recorre nivel por nivel.
 */
export type NivelId = "parvularia" | "basica" | "media" | "especial" | "tp" | "epja" | "indigena";

export interface Nivel {
  id: NivelId;
  nombre: string;
  /** Una línea que dice a quién sirve este nivel. */
  detalle: string;
  /** Color pastel de la tarjeta: siempre una de las clases bg-* del sistema de diseño. */
  tono: string;
  /** Tinta que acompaña al tono (texto secundario sobre la tarjeta). */
  tinta: string;
  /** Foto opcional (ruta bajo /public); si falta se usa la ilustración propia del nivel. */
  foto?: string;
  /** Qué parte de la foto debe quedar a la vista al recortarla (CSS object-position). */
  fotoEnfoque?: string;
}

export const NIVELES: Nivel[] = [
  {
    id: "parvularia",
    nombre: "Educación Parvularia",
    detalle: "Educadoras y educadores de párvulos, de sala cuna a kínder.",
    tono: "bg-sun",
    tinta: "text-sun-ink",
    foto: "/img/nivel-parvularia.webp",
    fotoEnfoque: "50% 40%",
  },
  {
    id: "basica",
    nombre: "Educación Básica",
    detalle: "Docentes de 1° a 8° básico: generalistas y de cada asignatura.",
    tono: "bg-sky",
    tinta: "text-sky-ink",
    foto: "/img/nivel-basica.webp",
    fotoEnfoque: "30% 30%",
  },
  {
    id: "media",
    nombre: "Educación Media",
    detalle: "Docentes de 1° a 4° medio, por asignatura.",
    tono: "bg-mint",
    tinta: "text-mint-ink",
    foto: "/img/nivel-media.webp",
    fotoEnfoque: "50% 45%",
  },
  {
    id: "especial",
    nombre: "Educación Especial",
    detalle: "Educación diferencial, por tipo de discapacidad o trastorno.",
    tono: "bg-lilac",
    tinta: "text-lilac-ink",
    foto: "/img/nivel-especial.webp",
    fotoEnfoque: "60% 35%",
  },
  {
    id: "tp",
    nombre: "Técnico-Profesional",
    detalle: "Liceos técnico-profesionales, por especialidad y mención.",
    tono: "bg-highlight-soft",
    tinta: "text-highlight",
    foto: "/img/nivel-tp.webp",
    fotoEnfoque: "55% 45%",
  },
  {
    id: "epja",
    nombre: "Jóvenes y Adultos",
    detalle: "Educación de personas jóvenes y adultas (EPJA).",
    tono: "bg-rose",
    tinta: "text-rose-ink",
    foto: "/img/nivel-epja.webp",
    fotoEnfoque: "20% 70%",
  },
  {
    id: "indigena",
    nombre: "Lengua Indígena",
    detalle: "Docentes de lengua y cultura de los pueblos originarios.",
    tono: "bg-mint",
    tinta: "text-mint-ink",
    foto: "/img/nivel-indigena.webp",
    fotoEnfoque: "55% 60%",
  },
];

export const nivelPorId = (id: NivelId) => NIVELES.find((n) => n.id === id);

/**
 * Asignaturas del nivel que todavía no tienen banco de preguntas en DeProfe!. Solo se muestran
 * como "próximamente": no se pueden elegir. Las que ya existen como especialidad (aunque aún
 * no estén activas) viven en `SPECIALTIES` y no se repiten aquí.
 * Referencia del listado: ProfeIA (profeia.cl/asignaturas), a cotejar con el oficial del CPEIP.
 */
export const PROXIMAMENTE: Record<NivelId, string[]> = {
  parvularia: ["Educación Parvularia"],
  basica: [
    "Generalista (1° a 6°)",
    "Matemática",
    "Educación Física",
    "Artes Visuales",
    "Ciencias Naturales",
    "Francés",
    "Historia, Geografía y Cs. Sociales",
    "Inglés",
    "Música",
    "Religión (Católica)",
    "Religión (Evangélica)",
    "Tecnología",
  ],
  media: [
    "Lengua y Literatura",
    "Artes Visuales",
    "Biología",
    "Ciencias para la Ciudadanía",
    "Educación Ciudadana",
    "Educación Física y Salud",
    "Filosofía",
    "Física",
    "Francés",
    "Historia, Geografía y Cs. Sociales",
    "Inglés",
    "Música",
    "Química",
    "Religión (Católica)",
    "Religión (Evangélica)",
    "Tecnología",
  ],
  especial: [
    "Dificultades Específicas del Aprendizaje",
    "Trastornos Específicos del Lenguaje",
    "Discapacidad Auditiva",
    "Discapacidad Intelectual",
    "Discapacidad Múltiple",
    "Discapacidad Visual",
    "Trastorno del Espectro Autista",
  ],
  tp: [
    "Acuicultura",
    "Agropecuaria (Agricultura)",
    "Agropecuaria (Pecuaria)",
    "Agropecuaria (Vitivinícola)",
    "Asistencia en Geología",
    "Atención de Enfermería",
    "Atención de Párvulos",
    "Conectividad y Redes",
    "Construcción",
    "Construcciones Metálicas",
    "Contabilidad",
    "Dibujo Técnico",
    "Elaboración Industrial de Alimentos",
    "Electricidad",
    "Electrónica",
    "Explotación Minera",
    "Forestal",
    "Gastronomía",
    "Gráfica",
    "Instalaciones Sanitarias",
    "Mecánica Automotriz",
    "Mecánica de Aeronaves",
    "Mecánica Industrial",
    "Metalurgia Extractiva",
    "Montaje Industrial",
    "Muebles y Terminaciones en Madera",
    "Operaciones Portuarias",
    "Pesquería",
    "Programación",
    "Química Industrial",
    "Refrigeración y Climatización",
    "Servicios de Hotelería",
    "Servicios de Turismo",
    "Telecomunicaciones",
    "Tripulante de Naves Mercantes",
    "Vestuario y Confección Textil",
  ],
  epja: [
    "Historia, Geografía y Cs. Sociales (Ed. Básica)",
    "Historia, Geografía y Cs. Sociales (Ed. Media)",
    "Ciencias Naturales (Ed. Básica)",
    "Ciencias Naturales: Biología (Ed. Media)",
    "Ciencias Naturales: Física (Ed. Media)",
    "Ciencias Naturales: Química (Ed. Media)",
    "Inglés (Ed. Media)",
    "Lengua y Literatura (Ed. Media)",
    "Lenguaje y Comunicación (Ed. Básica)",
    "Matemática (Ed. Básica)",
    "Matemática (Ed. Media)",
  ],
  indigena: [
    "Lengua Indígena Mapuzungun",
    "Lengua Indígena Aymara",
    "Lengua Indígena Quechua",
    "Lengua Indígena Rapa Nui",
  ],
};
