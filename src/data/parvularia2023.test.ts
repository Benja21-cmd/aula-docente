import { describe, expect, it } from "vitest";
import banco from "@/data/ecep/ebs/parvularia/banco.json";

type Q = { id: string; y: number; n: number; c: number; x?: number; g?: string; rep?: number[] };
const q2023 = (banco as Q[]).filter((q) => q.y === 2023);

describe("Educación Parvularia 2023", () => {
  it("trae las 58 preguntas con la clave oficial de 2023, salvo la 11", () => {
    expect(q2023).toHaveLength(58);
    const clave = "DCDCAADCDAACBDBBAACDBDBDBCDCADCADDCBBBDCCBADBCCDCCAADBDAAA";
    for (const q of q2023.filter((x) => x.n !== 11)) expect("ABCD"[q.c]).toBe(clave[q.n - 1]);
  });

  it("la pregunta 11 usa B, igual que en 2022, y cuenta para el puntaje", () => {
    const q = q2023.find((x) => x.n === 11)!;
    expect("ABCD"[q.c]).toBe("B");
    expect(q.x).toBeUndefined();
  });

  it("todas las preguntas quedan agrupadas con su copia de 2022", () => {
    const g = q2023.filter((q) => q.g);
    expect(g).toHaveLength(58);
    for (const q of g) expect(q.rep).toContain(2023);
  });
});
