import type { Area } from "../areas";

/**
 * Ejes de la especialidad Matemática (Educación Media). Siguen los ejes del currículum de
 * Matemática: Números, Álgebra y funciones, Geometría, y Probabilidad y estadística; las
 * preguntas que plantean una situación de aula se clasifican según el contenido que tratan.
 */
export const AREAS_MAT: Area[] = [
  {
    id: "numeros",
    nombre: "Números",
    corto: "Números",
    descripcion:
      "Números racionales, irracionales, reales y complejos; potencias, raíces, porcentajes, razones y proporciones.",
    hue: 25,
    icono: "calculator",
  },
  {
    id: "algebra",
    nombre: "Álgebra y funciones",
    corto: "Álgebra y funciones",
    descripcion:
      "Ecuaciones, inecuaciones y sistemas; funciones lineal, cuadrática, exponencial, logarítmica e inversa; logaritmos.",
    hue: 250,
    icono: "sigma",
  },
  {
    id: "geometria",
    nombre: "Geometría",
    corto: "Geometría",
    descripcion:
      "Triángulos, circunferencia, semejanza y homotecia, cuerpos geométricos, vectores y rectas en el plano.",
    hue: 160,
    icono: "triangle",
  },
  {
    id: "probabilidad",
    nombre: "Probabilidad y estadística",
    corto: "Probabilidad y estadística",
    descripcion:
      "Probabilidades y probabilidad condicional, variable aleatoria, distribuciones binomial y normal, medidas de posición y dispersión.",
    hue: 300,
    icono: "chart",
  },
];
