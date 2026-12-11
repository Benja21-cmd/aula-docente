import { beforeEach, describe, expect, it } from "vitest";
import {
  alternarMarca,
  dominio,
  exportarProgreso,
  guardarEnsayo,
  hoy,
  importarProgreso,
  nivelDe,
  rachaDias,
  registrarRespuesta,
  reiniciarProgreso,
  marcarFicha,
  type Estado,
} from "./progress";

const vacio = (): Estado => ({
  v: 1,
  respuestas: {},
  marcadas: [],
  xp: 0,
  dias: [],
  ensayos: [],
  fichasVistas: [],
});

function estadoActual(): Estado {
  return JSON.parse(localStorage.getItem("deprofe.progreso.v1") ?? "null") as Estado;
}

describe("racha de días", () => {
  const ref = new Date(2026, 11, 5);
  const dia = (n: number) => hoy(new Date(2026, 11, 5 - n));

  it("cuenta días seguidos hasta hoy", () => {
    expect(rachaDias([dia(0), dia(1), dia(2)], ref)).toBe(3);
  });
  it("mantiene viva la racha de ayer si hoy aún no hay actividad", () => {
    expect(rachaDias([dia(1), dia(2)], ref)).toBe(2);
  });
  it("se corta si falta un día", () => {
    expect(rachaDias([dia(0), dia(2), dia(3)], ref)).toBe(1);
    expect(rachaDias([dia(2), dia(3)], ref)).toBe(0);
  });
  it("es cero sin actividad", () => {
    expect(rachaDias([], ref)).toBe(0);
  });
});

describe("niveles", () => {
  it("sube de nivel al cruzar el umbral de XP", () => {
    expect(nivelDe(0).nivel).toBe(1);
    expect(nivelDe(99).nivel).toBe(1);
    expect(nivelDe(100).nivel).toBe(2);
    expect(nivelDe(100000).nivel).toBe(8);
  });
});

describe("dominio", () => {
  it("cuenta vistas, acertadas y dominadas", () => {
    const e = vacio();
    const base = { ultima: 0, n: 1, aciertos: 1, t: 0 };
    e.respuestas = {
      a: { ...base, ok: true, racha: 2 },
      b: { ...base, ok: true, racha: 1 },
      c: { ...base, ok: false, racha: 0 },
    };
    expect(dominio(e, ["a", "b", "c", "d"])).toEqual({
      respondidas: 3,
      acertadas: 2,
      dominadas: 1,
      total: 4,
    });
  });
});

describe("almacén de progreso", () => {
  beforeEach(() => {
    localStorage.clear();
    reiniciarProgreso();
  });

  it("da 10 XP por acierto y 2 por intento fallido", () => {
    expect(registrarRespuesta("2024-01", 1, 1)).toBe(10);
    expect(registrarRespuesta("2024-02", 0, 3)).toBe(2);
    expect(estadoActual().xp).toBe(12);
  });

  it("da más XP al acertar algo que antes se falló", () => {
    registrarRespuesta("2024-03", 0, 2);
    expect(registrarRespuesta("2024-03", 2, 2)).toBe(15);
  });

  it("una pregunta se domina con dos aciertos seguidos y un fallo reinicia la racha", () => {
    registrarRespuesta("x", 1, 1);
    registrarRespuesta("x", 1, 1);
    expect(estadoActual().respuestas["x"]?.racha).toBe(2);
    registrarRespuesta("x", 0, 1);
    expect(estadoActual().respuestas["x"]?.racha).toBe(0);
    expect(estadoActual().respuestas["x"]?.ok).toBe(false);
  });

  it("no suma XP cuando el ensayo registra respuestas", () => {
    expect(registrarRespuesta("y", 1, 1, false)).toBe(0);
    expect(estadoActual().xp).toBe(0);
    expect(estadoActual().respuestas["y"]?.ok).toBe(true);
  });

  it("registra actividad del día y guarda ensayos", () => {
    registrarRespuesta("z", 1, 1);
    expect(estadoActual().dias).toContain(hoy());
    const xp = guardarEnsayo({ anio: 2024, total: 60, correctas: 40, segundos: 5000, porArea: {} });
    expect(xp).toBe(40 * 2 + 20);
    expect(estadoActual().ensayos).toHaveLength(1);
  });

  it("alterna marcas y cuenta cada ficha una sola vez", () => {
    alternarMarca("q1");
    expect(estadoActual().marcadas).toEqual(["q1"]);
    alternarMarca("q1");
    expect(estadoActual().marcadas).toEqual([]);
    marcarFicha("almacenamiento/racks");
    marcarFicha("almacenamiento/racks");
    expect(estadoActual().fichasVistas).toHaveLength(1);
    expect(estadoActual().xp).toBe(5);
  });
});

describe("respaldo del progreso", () => {
  beforeEach(() => {
    localStorage.clear();
    reiniciarProgreso();
  });

  it("exportar e importar devuelve el mismo avance", () => {
    registrarRespuesta("2024-01", 1, 1);
    registrarRespuesta("2024-02", 0, 3);
    alternarMarca("2024-02");
    const respaldo = exportarProgreso();
    const antes = estadoActual();
    reiniciarProgreso();
    expect(estadoActual().xp).toBe(0);
    expect(importarProgreso(respaldo)).toEqual({ ok: true });
    expect(estadoActual()).toEqual(antes);
  });

  it("rechaza archivos que no son un respaldo", () => {
    registrarRespuesta("2024-01", 1, 1);
    const antes = estadoActual();
    expect(importarProgreso("esto no es json").ok).toBe(false);
    expect(importarProgreso(JSON.stringify({ hola: 1 })).ok).toBe(false);
    expect(
      importarProgreso(JSON.stringify({ formato: "deprofe-respaldo", estado: { v: 1, xp: "x" } }))
        .ok,
    ).toBe(false);
    expect(estadoActual()).toEqual(antes);
  });
});
