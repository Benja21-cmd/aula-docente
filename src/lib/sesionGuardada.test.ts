import { beforeEach, describe, expect, it } from "vitest";
import {
  borrarSesion,
  guardarSesion,
  leerSesion,
  segundosRestantes,
  type EnsayoEnCurso,
  type RondaEnCurso,
} from "./sesionGuardada";

const AHORA = 1_800_000_000_000;

const ensayo: EnsayoEnCurso = {
  tipo: "ensayo",
  esp: "parvularia",
  origen: { tipo: "anio", anio: 2019 },
  ids: ["epp-2019-01", "epp-2019-02"],
  ordenes: {},
  fin: AHORA + 600_000,
  total: 300,
  i: 1,
  resp: { "epp-2019-01": 2 },
  marcas: ["epp-2019-02"],
  tiempos: { "epp-2019-01": 12 },
  guardada: AHORA,
};

const ronda: RondaEnCurso = {
  tipo: "ronda",
  esp: "parvularia",
  sesion: { modo: "rapida" },
  ids: ["a", "b", "c"],
  ordenes: {},
  i: 1,
  resultados: [{ id: "a", ok: true, xp: 10 }],
  guardada: AHORA,
};

describe("sesión guardada", () => {
  beforeEach(() => localStorage.clear());

  it("devuelve lo mismo que se guardó", () => {
    guardarSesion(ensayo);
    const leida = leerSesion("ensayo", "parvularia", AHORA)!;
    expect(leida.resp).toEqual({ "epp-2019-01": 2 });
    expect(leida.i).toBe(1);
    expect(leida.marcas).toEqual(["epp-2019-02"]);
    expect(leida.fin).toBe(ensayo.fin);
  });

  it("guarda un ensayo y una ronda a la vez, por especialidad", () => {
    guardarSesion(ensayo);
    guardarSesion(ronda);
    guardarSesion({ ...ronda, esp: "lenguaje" });
    expect(leerSesion("ensayo", "parvularia", AHORA)).not.toBeNull();
    expect(leerSesion("ronda", "parvularia")).not.toBeNull();
    expect(leerSesion("ronda", "lenguaje")).not.toBeNull();
    expect(leerSesion("ensayo", "lenguaje", AHORA)).toBeNull();
  });

  it("borrar quita solo esa sesión", () => {
    guardarSesion(ensayo);
    guardarSesion(ronda);
    borrarSesion("ensayo", "parvularia");
    expect(leerSesion("ensayo", "parvularia", AHORA)).toBeNull();
    expect(leerSesion("ronda", "parvularia")).not.toBeNull();
    borrarSesion("ronda", "parvularia");
    expect(localStorage.getItem("deprofe.sesion.v1")).toBeNull();
  });

  it("un ensayo con el tiempo vencido sigue disponible unos días; después se descarta", () => {
    guardarSesion(ensayo);
    const vencido = ensayo.fin + 60_000;
    expect(leerSesion("ensayo", "parvularia", vencido)).not.toBeNull();
    expect(segundosRestantes(ensayo, vencido)).toBe(0);
    expect(leerSesion("ensayo", "parvularia", ensayo.fin + 4 * 24 * 3600_000)).toBeNull();
    expect(leerSesion("ensayo", "parvularia", AHORA)).toBeNull();
  });

  it("una ronda se olvida a los 7 días", () => {
    guardarSesion(ronda);
    const g = leerSesion("ronda", "parvularia", Date.now())!;
    expect(leerSesion("ronda", "parvularia", g.guardada + 6 * 24 * 3600_000)).not.toBeNull();
    expect(leerSesion("ronda", "parvularia", g.guardada + 8 * 24 * 3600_000)).toBeNull();
  });

  it("ignora datos dañados", () => {
    localStorage.setItem("deprofe.sesion.v1", "{no es json");
    expect(leerSesion("ensayo", "parvularia", AHORA)).toBeNull();
    localStorage.setItem("deprofe.sesion.v1", JSON.stringify({ v: 2, sesiones: {} }));
    expect(leerSesion("ensayo", "parvularia", AHORA)).toBeNull();
    guardarSesion(ronda);
    expect(leerSesion("ronda", "parvularia", Date.now())).not.toBeNull();
  });
});
