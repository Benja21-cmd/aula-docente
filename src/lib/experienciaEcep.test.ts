import { beforeEach, describe, expect, it } from "vitest";
import { CAMPANA_EXPERIENCIA, CAMPANA_MENSAJE, campanaVigente, claveMensaje, fijarMarca } from "@/lib/anuncios";
import {
  RESPUESTAS_VACIAS,
  anotarExperiencia,
  armarEnvio,
  debeInvitarExperiencia,
  estadoExperiencia,
  hayRespuesta,
} from "@/lib/experienciaEcep";

describe("campañas", () => {
  it("respeta activa, desde y hasta", () => {
    const c = { id: "x", activa: true, desde: "2026-12-19T00:00:00-03:00", hasta: "2026-12-31T00:00:00-03:00" };
    expect(campanaVigente(c, Date.parse("2026-12-18T12:00:00-03:00"))).toBe(false);
    expect(campanaVigente(c, Date.parse("2026-12-20T12:00:00-03:00"))).toBe(true);
    expect(campanaVigente(c, Date.parse("2027-01-01T00:00:00-03:00"))).toBe(false);
    expect(campanaVigente({ ...c, activa: false }, Date.parse("2026-12-20T12:00:00-03:00"))).toBe(false);
  });
});

describe("encuesta de experiencia ECEP", () => {
  it("no envía una encuesta vacía", () => {
    expect(hayRespuesta(RESPUESTAS_VACIAS)).toBe(false);
    expect(armarEnvio(RESPUESTAS_VACIAS, "a")).toBeNull();
    expect(armarEnvio({ ...RESPUESTAS_VACIAS, q5: "   " }, "a")).toBeNull();
  });

  it("guarda escalas, alternativas excluyentes y omitidas por separado", () => {
    const e = armarEnvio(
      { q1: 4, q2: "sin_expectativa", q3: null, q4: ["nuevos_ejercicios", "otra"], q5: " Más casos " },
      "id1",
      new Date("2026-12-19T12:00:00Z"),
    );
    expect(e).toMatchObject({
      accion: "experiencia_ecep",
      campana: "experiencia_ecep_2026",
      version: "1.0",
      id: "id1",
      q1: 4,
      q2: "sin_expectativa",
      q3: null,
      q4: ["nuevos_ejercicios", "otra"],
      q5: "Más casos",
    });
  });

  it("rechaza valores fuera de escala, alternativas ajenas y refuerzos desconocidos", () => {
    expect(armarEnvio({ ...RESPUESTAS_VACIAS, q1: 6 }, "a")).toBeNull();
    expect(armarEnvio({ ...RESPUESTAS_VACIAS, q1: "sin_expectativa" }, "a")).toBeNull();
    expect(armarEnvio({ ...RESPUESTAS_VACIAS, q4: ["inventado"] }, "a")).toBeNull();
    expect(armarEnvio({ ...RESPUESTAS_VACIAS, q5: "x".repeat(1001) }, "a")).toBeNull();
  });

  it("espera al mensaje institucional y luego invita una única vez", () => {
    localStorage.clear();
    expect(CAMPANA_EXPERIENCIA.activa).toBe(true);
    expect(debeInvitarExperiencia()).toBe(false); // el mensaje aún no se ha visto: va primero
    fijarMarca(claveMensaje(CAMPANA_MENSAJE), "1");
    expect(debeInvitarExperiencia()).toBe(true); // ya lo vio: se ofrece la encuesta
    expect(estadoExperiencia()).toBeNull();
    anotarExperiencia("ahora_no");
    expect(estadoExperiencia()).toBe("ahora_no");
    expect(debeInvitarExperiencia()).toBe(false);
  });
});
