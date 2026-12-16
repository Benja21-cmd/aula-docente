import { describe, expect, it } from "vitest";
import { partirEnunciado } from "./enunciado";
import { partesConSubrayado, textoPlano } from "./matematica";

describe("subrayado de la prueba original", () => {
  it("separa los tramos subrayados del resto, en orden", () => {
    expect(partesConSubrayado("¿Qué estrategia sería <u>más adecuada</u> para el grupo?")).toEqual([
      { subrayado: false, valor: "¿Qué estrategia sería " },
      { subrayado: true, valor: "más adecuada" },
      { subrayado: false, valor: " para el grupo?" },
    ]);
  });

  it("un texto sin marcas queda como un solo tramo", () => {
    expect(partesConSubrayado("Sin marcas.")).toEqual([{ subrayado: false, valor: "Sin marcas." }]);
  });

  it("admite varias palabras subrayadas en el mismo enunciado", () => {
    const partes = partesConSubrayado("<u>directamente</u> y <u>principalmente</u>");
    expect(partes.filter((p) => p.subrayado).map((p) => p.valor)).toEqual([
      "directamente",
      "principalmente",
    ]);
  });

  it("en las vistas previas se muestra sin las marcas", () => {
    expect(textoPlano("Cuál es <u>la más adecuada</u>?")).toBe("Cuál es la más adecuada?");
    expect(textoPlano("<t># Año | Flujo</t>")).toBe("Año · Flujo");
  });

  it("la pregunta destacada conserva el subrayado dentro de su línea", () => {
    const p = partirEnunciado("Situación.\n¿Cuál es la estrategia <u>más adecuada</u>?");
    expect(p.pregunta).toBe("¿Cuál es la estrategia <u>más adecuada</u>?");
    expect(p.contexto).toBe("Situación.");
  });
});
