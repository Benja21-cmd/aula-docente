import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { cargarContenido, getStudyContent, especialidadValida } from "./catalog";
import { ensayoMixto, sinRepetidas } from "./bank";
import { ANIOS, BANCO, LOGISTICA, PUNTUABLES } from "@/test/logistica";
import { AREAS } from "./ecep/areas";
import { EBS } from "./ecep/ebs/registro";
import { FICHAS } from "./ecep/study";

describe("Specialty content", () => {
  it("serves the real ECEP bank for logistics", () => {
    const content = getStudyContent("logistica-tp");
    expect(content.areas).toHaveLength(AREAS.length);
    expect(content.questions).toHaveLength(BANCO.length);
    expect(content.areas.every((a) => a.fichas.length >= 4)).toBe(true);
    expect(content.specialty?.resumen).toEqual({
      preguntas: content.puntuables.length,
      desde: content.anios[0],
      hasta: content.anios[content.anios.length - 1],
      ejes: content.areas.length,
    });
  });
  it.each(["parvularia-pendiente"])(
    "does not present logistics content as the unknown specialty %s",
    (id) => {
      const content = getStudyContent(id);
      expect(content.areas).toEqual([]);
      expect(content.questions).toEqual([]);
    },
  );
  it.each(EBS.map((e) => [e.id, e.prefijo, e.explicaciones] as const))(
    "serves the segundo ciclo bank %s as its own specialty",
    async (id, prefijo, explicaciones) => {
      expect(getStudyContent(id).cargando).toBe(true);
      const c = await cargarContenido(id);
      expect(c.cargando).toBe(false);
      expect(c.specialty?.nivel).toBe(
        id === "parvularia"
          ? "parvularia"
          : prefijo.startsWith("ed")
            ? "especial"
            : id.endsWith("-media")
              ? "media"
              : id.endsWith("-tp")
                ? "tp"
                : "basica",
      );
      expect(c.specialty?.active).toBe(true);
      expect(c.hayExplicaciones).toBe(explicaciones);
      expect(c.anios[0]).toBe(
        ["ebf", "mfr", "mcc", "mec", "tpq"].includes(prefijo)
          ? 2024
          : prefijo === "edm"
            ? 2020
            : 2017,
      );
      // Tecnología de Media se rindió por última vez en 2023.
      // Mecánica de Aeronaves y Tripulante de Naves Mercantes solo cuentan con pruebas oficiales hasta el año 2021.
      expect(c.anios.at(-1)).toBe(
        prefijo === "mte"
          ? 2022
          : prefijo === "mae" || prefijo === "ttn"
            ? 2021
            : prefijo === "tte"
              ? 2018 // Telecomunicaciones: años restantes en carga progresiva.
              : prefijo === "tqi"
                ? 2023 // Química Industrial: años restantes en carga progresiva.
                : prefijo === "tsh"
                  ? 2023 // Servicios de Hotelería: años restantes en carga progresiva.
                  : prefijo === "tmo"
                    ? 2023 // Montaje Industrial solo cuenta con pruebas oficiales hasta el año 2023.
                    : prefijo === "tdt"
                      ? 2021 // Dibujo Técnico: años restantes en carga progresiva.
                      : prefijo === "tst"
                        ? 2017 // Servicios de Turismo: años restantes en carga progresiva.
                        : prefijo === "tpr"
                          ? 2017 // Programación: años restantes en carga progresiva.
                          : prefijo === "tvt"
                            ? 2017 // Vestuario y Confección Textil: años restantes en carga progresiva.
                            : prefijo === "agpe"
                              ? 2023 // Agropecuaria mención Pecuaria: no existe prueba 2024 (falta la planilla de claves).
                              : 2024,
      );
      expect(c.specialty?.resumen).toEqual({
        preguntas: c.puntuables.length,
        desde: c.anios[0],
        hasta: c.anios[c.anios.length - 1],
        ejes: c.areas.length,
      });
      expect(new Set(c.questions.map((q) => q.id)).size).toBe(c.questions.length);
      const ejes = new Set(c.areas.map((a) => a.id));
      const porGrupo = new Map<string, Set<number>>();
      for (const q of c.questions) {
        expect(q.id.startsWith(`${prefijo}-`), q.id).toBe(true);
        expect(ejes.has(q.a), `${q.id} eje ${q.a}`).toBe(true);
        expect(q.c).toBeGreaterThanOrEqual(0);
        expect(q.c).toBeLessThanOrEqual(3);
        expect(q.img.length, q.id).toBeGreaterThan(0);
        for (const f of [...q.img, ...(q.ie ?? []), ...(q.au ?? [])]) {
          expect(existsSync(path.join(process.cwd(), "public", f)), f).toBe(true);
        }
        if (q.g) porGrupo.set(q.g, (porGrupo.get(q.g) ?? new Set()).add(q.c));
        if (q.m === "i") continue;
        expect(q.o, q.id).toHaveLength(4);
        for (const o of q.o ?? []) expect(o.trim().length, q.id).toBeGreaterThan(0);
        expect(q.s?.length, q.id).toBeGreaterThan(5);
        if (q.m === "h") expect(q.ie?.length, q.id).toBeGreaterThan(0);
      }
      for (const [g, cs] of porGrupo) expect(cs.size, g).toBe(1);
    },
  );
  it("serves the Human Resources bank as its own specialty", async () => {
    expect(getStudyContent("administracion-rrhh-tp").cargando).toBe(true);
    const rh = await cargarContenido("administracion-rrhh-tp");
    expect(rh.cargando).toBe(false);
    expect(rh.specialty?.active).toBe(true);
    expect(rh.areas.length).toBeGreaterThanOrEqual(8);
    expect(rh.questions.length).toBeGreaterThan(300);
    expect(rh.anios).toEqual([2018, 2019, 2020, 2022, 2023, 2024]);
    expect(rh.hayFichas).toBe(true);
    for (const area of rh.areas) {
      expect(area.fichas.length, area.id).toBeGreaterThanOrEqual(3);
      for (const f of area.fichas) {
        expect(f.puntos.length, `${area.id}/${f.id}`).toBeGreaterThanOrEqual(3);
      }
    }
    expect(rh.specialty?.resumen).toEqual({
      preguntas: rh.puntuables.length,
      desde: rh.anios[0],
      hasta: rh.anios[rh.anios.length - 1],
      ejes: rh.areas.length,
    });
    const ids = new Set(rh.questions.map((q) => q.id));
    expect(ids.size).toBe(rh.questions.length);
    const logisticaIds = new Set(getStudyContent("logistica-tp").questions.map((q) => q.id));
    for (const id of ids) expect(logisticaIds.has(id)).toBe(false);
    const ejes = new Set(rh.areas.map((a) => a.id));
    for (const q of rh.questions) {
      expect(ejes.has(q.a)).toBe(true);
      expect(q.c).toBeGreaterThanOrEqual(0);
      expect(q.c).toBeLessThanOrEqual(3);
      if (q.m !== "i") expect(q.o).toHaveLength(4);
      if (q.m === "h") expect(q.ie?.length).toBeGreaterThan(0);
    }
  });
  it("serves the Lengua y Literatura bank as its own specialty", async () => {
    expect(getStudyContent("lengua-literatura-media").cargando).toBe(true);
    const ll = await cargarContenido("lengua-literatura-media");
    expect(ll.cargando).toBe(false);
    expect(ll.specialty?.nivel).toBe("media");
    expect(ll.areas.map((a) => a.id)).toEqual([
      "literarios",
      "noliterarios",
      "escritura",
      "ensenanza",
      "evaluacion",
    ]);
    expect(ll.anios).toEqual([2017, 2018, 2019, 2020, 2021, 2023, 2024]);
    expect(ll.specialty?.resumen).toEqual({
      preguntas: ll.puntuables.length,
      desde: ll.anios[0],
      hasta: ll.anios[ll.anios.length - 1],
      ejes: ll.areas.length,
    });
    const ids = new Set(ll.questions.map((q) => q.id));
    expect(ids.size).toBe(ll.questions.length);
    const ejes = new Set(ll.areas.map((a) => a.id));
    for (const area of ll.areas) {
      expect(ll.questions.filter((q) => q.a === area.id).length, area.id).toBeGreaterThanOrEqual(
        20,
      );
    }
    for (const q of ll.questions) {
      expect(q.id.startsWith("ll-")).toBe(true);
      expect(ejes.has(q.a)).toBe(true);
      expect(q.c).toBeGreaterThanOrEqual(0);
      expect(q.c).toBeLessThanOrEqual(3);
      if (q.m !== "i") {
        expect(q.o, q.id).toHaveLength(4);
        expect(q.s?.length, q.id).toBeGreaterThan(5);
      } else {
        expect(q.img.length, q.id).toBeGreaterThan(0);
      }
      if (q.m === "h") expect(q.ie?.length, q.id).toBeGreaterThan(0);
    }
    // Las repetidas comparten la letra correcta.
    const porGrupo = new Map<string, Set<number>>();
    for (const q of ll.questions) {
      if (q.g) porGrupo.set(q.g, (porGrupo.get(q.g) ?? new Set()).add(q.c));
    }
    for (const [g, cs] of porGrupo) expect(cs.size, g).toBe(1);
  });
  it("serves the Generalista bank as its own specialty", async () => {
    expect(getStudyContent("generalista-basica").cargando).toBe(true);
    const eb = await cargarContenido("generalista-basica");
    expect(eb.cargando).toBe(false);
    expect(eb.specialty?.nivel).toBe("basica");
    expect(eb.areas.map((a) => a.id)).toEqual(["lenguaje", "matematica", "historia", "ciencias"]);
    expect(eb.areas.every((a) => (a.temario?.length ?? 0) === 2)).toBe(true);
    expect(eb.anios).toEqual([2017, 2018, 2019, 2020, 2021, 2024]);
    expect(eb.specialty?.resumen).toEqual({
      preguntas: eb.puntuables.length,
      desde: eb.anios[0],
      hasta: eb.anios[eb.anios.length - 1],
      ejes: eb.areas.length,
    });
    expect(eb.hayExplicaciones).toBe(true);
    const ids = new Set(eb.questions.map((q) => q.id));
    expect(ids.size).toBe(eb.questions.length);
    const ejes = new Set(eb.areas.map((a) => a.id));
    for (const q of eb.questions) {
      expect(q.id.startsWith("eb-")).toBe(true);
      expect(ejes.has(q.a)).toBe(true);
      expect(q.c).toBeGreaterThanOrEqual(0);
      expect(q.c).toBeLessThanOrEqual(3);
      expect(q.img.length, q.id).toBeGreaterThan(0);
      for (const f of [...q.img, ...(q.ie ?? [])]) {
        expect(existsSync(path.join(process.cwd(), "public", f)), f).toBe(true);
      }
      if (q.m === "i") continue;
      expect(q.o, q.id).toHaveLength(4);
      expect(q.s?.length, q.id).toBeGreaterThan(5);
      if (q.m === "h") expect(q.ie?.length, q.id).toBeGreaterThan(0);
    }
    const porGrupo = new Map<string, Set<number>>();
    for (const q of eb.questions) {
      if (q.g) porGrupo.set(q.g, (porGrupo.get(q.g) ?? new Set()).add(q.c));
    }
    for (const [g, cs] of porGrupo) expect(cs.size, g).toBe(1);
  });
  it("serves the Matemática bank as its own specialty", async () => {
    expect(getStudyContent("matematica-media").cargando).toBe(true);
    const ma = await cargarContenido("matematica-media");
    expect(ma.cargando).toBe(false);
    expect(ma.specialty?.nivel).toBe("media");
    expect(ma.areas.map((a) => a.id)).toEqual(["numeros", "algebra", "geometria", "probabilidad"]);
    expect(ma.anios).toEqual([2017, 2018, 2019, 2020, 2021, 2022, 2024]);
    expect(ma.specialty?.resumen).toEqual({
      preguntas: ma.puntuables.length,
      desde: ma.anios[0],
      hasta: ma.anios[ma.anios.length - 1],
      ejes: ma.areas.length,
    });
    expect(ma.hayExplicaciones).toBe(true);
    const ids = new Set(ma.questions.map((q) => q.id));
    expect(ids.size).toBe(ma.questions.length);
    const ejes = new Set(ma.areas.map((a) => a.id));
    for (const area of ma.areas) {
      expect(ma.questions.filter((q) => q.a === area.id).length, area.id).toBeGreaterThanOrEqual(
        50,
      );
    }
    for (const q of ma.questions) {
      expect(q.id.startsWith("ma-")).toBe(true);
      expect(ejes.has(q.a)).toBe(true);
      expect(q.c).toBeGreaterThanOrEqual(0);
      expect(q.c).toBeLessThanOrEqual(3);
      expect(q.img.length, q.id).toBeGreaterThan(0);
      if (q.m === "i") continue;
      expect(q.o, q.id).toHaveLength(4);
      expect(q.s?.length, q.id).toBeGreaterThan(5);
      if (q.m === "h") expect(q.ie?.length, q.id).toBeGreaterThan(0);
      for (const f of q.img) {
        expect(existsSync(path.join(process.cwd(), "public", f)), f).toBe(true);
      }
    }
    // Las repetidas comparten la letra correcta.
    const porGrupo = new Map<string, Set<number>>();
    for (const q of ma.questions) {
      if (q.g) porGrupo.set(q.g, (porGrupo.get(q.g) ?? new Set()).add(q.c));
    }
    for (const [g, cs] of porGrupo) expect(cs.size, g).toBe(1);
  });
  it("does not fall back to logistics for an unknown specialty", () => {
    expect(getStudyContent("desconocida").specialty).toBeUndefined();
    expect(getStudyContent("desconocida").questions).toEqual([]);
    expect(especialidadValida("desconocida")).toBe("logistica-tp");
  });
});

describe("ECEP bank integrity", () => {
  it("covers 2017 to 2024 without 2022", () => {
    expect(ANIOS).toContain(2018);
    expect(ANIOS).toContain(2024);
    expect(ANIOS).not.toContain(2022);
  });
  it("has unique ids and a valid key and area for every question", () => {
    const ids = new Set(BANCO.map((q) => q.id));
    expect(ids.size).toBe(BANCO.length);
    const areaIds = new Set(AREAS.map((a) => a.id as string));
    for (const q of BANCO) {
      expect(areaIds.has(q.a)).toBe(true);
      expect(q.c).toBeGreaterThanOrEqual(0);
      expect(q.c).toBeLessThanOrEqual(3);
      expect(q.img.length).toBeGreaterThan(0);
      if (q.m === "t") expect(q.o).toHaveLength(4);
    }
  });
  it("excludes flagged questions from scoring", () => {
    expect(BANCO.length - PUNTUABLES.length).toBeGreaterThanOrEqual(1);
    expect(PUNTUABLES.every((q) => !q.x)).toBe(true);
  });
  it("keeps one question per repeated group", () => {
    const unicas = sinRepetidas(PUNTUABLES);
    const grupos = unicas.filter((q) => q.g).map((q) => q.g);
    expect(new Set(grupos).size).toBe(grupos.length);
  });
  it("builds a mixed exam without repeats and with every area represented", () => {
    const ensayo = ensayoMixto(60, LOGISTICA);
    expect(ensayo.length).toBeGreaterThan(40);
    expect(new Set(ensayo.map((q) => q.id)).size).toBe(ensayo.length);
    expect(new Set(ensayo.map((q) => q.a)).size).toBe(AREAS.length);
  });
  it("has study cards for every area", () => {
    for (const a of AREAS) expect(FICHAS[a.id]?.length ?? 0).toBeGreaterThan(0);
  });
});
