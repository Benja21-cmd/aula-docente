import { describe, expect, it } from "vitest";
import { buscar, construirDirectorio, normalizar, titulo } from "./establecimientos";

const dir = construirDirectorio({
  agno: 2026,
  regiones: { "15": "Arica y Parinacota", "8": "Biobío" },
  comunas: ["ARICA", "PENCO"],
  comunaReg: [15, 8],
  datos: [
    [1, "9", "LICEO POLITECNICO ARICA", 0, 5],
    [3, "5", "ESC. PEDRO VICENTE GUTIERREZ TORRES", 0, 5],
    [4820, "7", "LICEO INDUSTRIAL DE PENCO", 1, 1],
    [4821, "5", "LICEO TÉCNICO PROFESIONAL DE PENCO", 1, 2],
    [4890, "1", "COLEGIO DEL SUR", 1, 3],
  ],
});

describe("directorio de establecimientos", () => {
  it("normaliza tildes y mayúsculas", () => {
    expect(normalizar("Ñuñoa  TÉCNICO")).toBe("nunoa tecnico");
  });
  it("presenta los nombres legibles", () => {
    expect(titulo("ESC. PEDRO VICENTE GUTIERREZ")).toBe("Escuela Pedro Vicente Gutierrez");
    expect(titulo("LICEO TP DE PENCO")).toBe("Liceo TP de Penco");
  });
  it("encuentra por RBD exacto, con y sin dígito verificador", () => {
    expect(buscar(dir, "4821").resultados[0]?.nombre).toBe("Liceo Técnico Profesional de Penco");
    expect(buscar(dir, "4821-5").resultados).toHaveLength(1);
    expect(buscar(dir, "1-9").resultados[0]?.comuna).toBe("Arica");
  });
  it("avisa cuando el dígito verificador no calza", () => {
    const r = buscar(dir, "4821-0");
    expect(r.resultados).toHaveLength(0);
    expect(r.dvIncorrecto?.rbd).toBe(4821);
  });
  it("sugiere por prefijo mientras se escribe el RBD", () => {
    expect(buscar(dir, "48").resultados.map((e) => e.rbd)).toEqual([4820, 4821, 4890]);
  });
  it("busca por palabras del nombre y la comuna, sin tildes", () => {
    expect(buscar(dir, "liceo tecnico penco").resultados.map((e) => e.rbd)).toEqual([4821]);
    expect(buscar(dir, "penco").resultados).toHaveLength(3);
    expect(buscar(dir, "zzzz").resultados).toHaveLength(0);
  });
  it("no busca con una sola letra", () => {
    expect(buscar(dir, "l").resultados).toHaveLength(0);
  });
});
