import type { Area } from "../areas";

/**
 * Ejes de la especialidad Lengua y Literatura (Educación Media). Siguen los dominios del
 * temario oficial del CPEIP: lectura de textos literarios y no literarios, escritura y
 * comunicación oral, y enseñanza-aprendizaje (con la evaluación aparte).
 */
export const AREAS_LL: Area[] = [
  {
    id: "literarios",
    nombre: "Lectura de textos literarios",
    corto: "Textos literarios",
    descripcion:
      "Figuras literarias, hablante lírico, narrador y mundos posibles, género dramático, literatura contemporánea y teorías literarias.",
    hue: 25,
    icono: "book",
  },
  {
    id: "noliterarios",
    nombre: "Lectura de textos no literarios",
    corto: "No literarios",
    descripcion:
      "Situación de enunciación, tesis y argumentos, discurso público, medios de comunicación y estrategias de persuasión.",
    hue: 250,
    icono: "newspaper",
  },
  {
    id: "escritura",
    nombre: "Escritura y comunicación oral",
    corto: "Escritura y oralidad",
    descripcion:
      "Cohesión y coherencia, conectores, oraciones, modalización, ortografía y puntuación, y argumentación oral.",
    hue: 160,
    icono: "pen",
  },
  {
    id: "ensenanza",
    nombre: "Enseñar y aprender Lengua y Literatura",
    corto: "Enseñanza",
    descripcion:
      "Estrategias de comprensión lectora, actividades de aula, conocimientos previos y errores comunes de los estudiantes.",
    hue: 300,
    icono: "graduation",
  },
  {
    id: "evaluacion",
    nombre: "Evaluación y retroalimentación",
    corto: "Evaluación",
    descripcion:
      "Indicadores e instrumentos de evaluación, criterios de logro y retroalimentación formativa de lo escrito por los estudiantes.",
    hue: 60,
    icono: "clipboard",
  },
];
