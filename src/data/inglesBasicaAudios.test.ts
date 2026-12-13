import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import banco from "@/data/ecep/ebs/ingles/banco.json";

type Q = { id: string; y: number; n: number; au?: string[]; sa?: 1 };
const preguntas = banco as Q[];

/** Hasta qué pregunta llega la parte de audio de cada prueba (el resto es lectura). */
const ULTIMA_CON_AUDIO: Record<number, number> = { 2017: 17, 2018: 17, 2019: 16 };

describe("Inglés segundo ciclo: audios de 2017 a 2019", () => {
  it("todas las preguntas de la parte de audio tienen su audio y ninguna queda sin él", () => {
    for (const [anio, ultima] of Object.entries(ULTIMA_CON_AUDIO)) {
      const sin = preguntas
        .filter((q) => q.y === Number(anio) && q.n <= ultima && !q.au?.length)
        .map((q) => q.n);
      expect(sin, `prueba ${anio}`).toEqual([]);
    }
    expect(preguntas.filter((q) => q.sa)).toEqual([]);
  });

  it("cada audio nombrado existe en public y es del mismo año que la pregunta", () => {
    for (const q of preguntas.filter((x) => x.au)) {
      for (const ruta of q.au!) {
        expect(ruta.startsWith(`/ecep/eb-ingles/a/${q.y}-`), q.id).toBe(true);
        expect(existsSync(join(process.cwd(), "public", ruta)), ruta).toBe(true);
      }
    }
  });

  it("las preguntas de un mismo texto comparten audio, como dicen las pruebas", () => {
    const audioDe = (anio: number, n: number) =>
      preguntas.find((q) => q.y === anio && q.n === n)?.au?.[0];
    // 2017: «Listen to text N° 4, Alice in Wonderland. Then answer questions 8 to 10».
    expect(audioDe(2017, 8)).toBe("/ecep/eb-ingles/a/2017-t4.mp3");
    expect(audioDe(2017, 10)).toBe(audioDe(2017, 8));
    // 2018: texto 5, preguntas 16 y 17.
    expect(audioDe(2018, 16)).toBe("/ecep/eb-ingles/a/2018-t5.mp3");
    expect(audioDe(2018, 17)).toBe(audioDe(2018, 16));
    // 2019: «Listen to text N° 2, Dark Matter. Then answer questions 6 to 9».
    expect(audioDe(2019, 6)).toBe("/ecep/eb-ingles/a/2019-t2.mp3");
    expect(audioDe(2019, 9)).toBe(audioDe(2019, 6));
    expect(audioDe(2019, 5)).toBe("/ecep/eb-ingles/a/2019-t1.mp3");
  });
});
