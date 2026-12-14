import { describe, expect, it } from "vitest";
import { partirEnunciado } from "./enunciado";

describe("partirEnunciado", () => {
  it("conserva una línea en blanco entre estrofas del contexto", () => {
    const r = partirEnunciado(
      "Lea el poema:\nVerso uno,\nverso dos.\n\n\nVerso tres.\n\n¿Qué figura hay?\n\nNota.",
    );
    expect(r.contexto).toBe("Lea el poema:\nVerso uno,\nverso dos.\n\nVerso tres.");
    expect(r.pregunta).toBe("¿Qué figura hay?");
    expect(r.notas).toBe("Nota.");
  });

  it("deja una pregunta sola como pregunta", () => {
    expect(partirEnunciado("¿Qué es un pallet?")).toEqual({
      contexto: "",
      pregunta: "¿Qué es un pallet?",
      notas: "",
    });
  });

  it("separa el contexto de la última línea con pregunta", () => {
    const r = partirEnunciado("Una empresa compra insumos.\nConsiderando eso, ¿cuánto paga?");
    expect(r.contexto).toBe("Una empresa compra insumos.");
    expect(r.pregunta).toBe("Considerando eso, ¿cuánto paga?");
  });

  it("separa la última oración de un párrafo único", () => {
    const r = partirEnunciado(
      "Una empresa compra insumos. Paga al contado. Si se atrasa, ¿qué ocurre?",
    );
    expect(r.contexto).toBe("Una empresa compra insumos. Paga al contado.");
    expect(r.pregunta).toBe("Si se atrasa, ¿qué ocurre?");
  });

  it("no corta en abreviaturas ni en decimales", () => {
    const r = partirEnunciado("Según el Art. 160 del Código, ¿qué corresponde? ");
    expect(r.contexto).toBe("");
    expect(r.pregunta).toBe("Según el Art. 160 del Código, ¿qué corresponde?");
  });

  it("separa la pregunta cuando viene justo después de una oración completa", () => {
    const r = partirEnunciado(
      "Una docente propone una tarea. Luego, los estudiantes reúnen fuentes. ¿Cuál actividad sería la más adecuada?",
    );
    expect(r.contexto).toBe(
      "Una docente propone una tarea. Luego, los estudiantes reúnen fuentes.",
    );
    expect(r.pregunta).toBe("¿Cuál actividad sería la más adecuada?");
  });

  it("deja las indicaciones finales como notas", () => {
    const r = partirEnunciado("Contexto.\n¿Cuánto es?\nConsidere factor 1,75.");
    expect(r.pregunta).toBe("¿Cuánto es?");
    expect(r.notas).toBe("Considere factor 1,75.");
  });

  it("sin signos de interrogación todo es pregunta", () => {
    expect(partirEnunciado("Calcule el total.").pregunta).toBe("Calcule el total.");
  });
});
