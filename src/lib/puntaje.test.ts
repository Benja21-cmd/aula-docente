import { describe, expect, it } from "vitest";
import { estimarPuntaje, TRAMOS } from "./puntaje";

describe("estimarPuntaje", () => {
  it("clasifica en las categorías según el porcentaje", () => {
    expect(estimarPuntaje(60, 60).categoria).toBe("A");
    expect(estimarPuntaje(47, 60).categoria).toBe("A"); // 78,3 %
    expect(estimarPuntaje(46, 60).categoria).toBe("B"); // 76,7 %
    expect(estimarPuntaje(33, 60).categoria).toBe("B"); // 55 %
    expect(estimarPuntaje(32, 60).categoria).toBe("C"); // 53,3 %
    expect(estimarPuntaje(24, 60).categoria).toBe("C"); // 40 %
    expect(estimarPuntaje(23, 60).categoria).toBe("D"); // 38,3 %
    expect(estimarPuntaje(0, 60).categoria).toBe("D");
  });

  it("40 % da el borde inferior de C, como en el ejemplo del cliente", () => {
    expect(estimarPuntaje(6, 15)).toEqual({ categoria: "C", puntaje: 1.88 });
  });

  it("va de 1,00 a 4,00 y nunca baja al subir las correctas", () => {
    expect(estimarPuntaje(0, 60).puntaje).toBe(1);
    expect(estimarPuntaje(60, 60).puntaje).toBe(4);
    let previo = 0;
    for (let c = 0; c <= 60; c++) {
      const p = estimarPuntaje(c, 60).puntaje;
      expect(p).toBeGreaterThanOrEqual(previo);
      previo = p;
    }
  });

  it("los tramos cubren de 0 a 100 sin huecos", () => {
    const orden = [...TRAMOS].sort((a, b) => a.desde - b.desde);
    expect(orden[0]!.desde).toBe(0);
    expect(orden.at(-1)!.hasta).toBe(100);
    for (let i = 1; i < orden.length; i++) expect(orden[i]!.desde).toBe(orden[i - 1]!.hasta + 1);
  });

  it("sin preguntas no falla", () => {
    expect(estimarPuntaje(0, 0)).toEqual({ categoria: "D", puntaje: 1 });
  });
});
