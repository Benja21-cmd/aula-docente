import { describe, expect, it } from "vitest";
import banco from "@/data/ecep/ebs/parvularia/banco.json";

type Q = { id: string; y: number; n: number; c: number; x?: number; g?: string; rep?: number[] };
const q2023 = (banco as Q[]).filter((q) => q.y === 2023);

describe("Educación Parvularia 2023", () => {
  it("trae las 58 preguntas con la clave oficial de 2023", () => {
    expect(q2023).toHaveLength(58);
    const clave = "DCDCAADCDAACBDBBAACDBDBDBCDCADCADDCBBBDCCBADBCCDCCAADBDAAA";
    for (const q of q2023) expect("ABCD"[q.c]).toBe(clave[q.n - 1]);
  });

  it("deja fuera del puntaje solo la pregunta 11, cuya clave cambió respecto de 2022", () => {
    expect(q2023.filter((q) => q.x).map((q) => q.n)).toEqual([11]);
  });

  it("las preguntas repetidas de 2022 quedan agrupadas con la misma respuesta", () => {
    const g = q2023.filter((q) => q.g);
    expect(g).toHaveLength(57);
    for (const q of g) expect(q.rep).toContain(2023);
  });
});
