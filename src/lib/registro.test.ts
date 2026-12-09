import { beforeEach, describe, expect, it } from "vitest";
import {
  __reiniciar,
  borrarRegistro,
  celularValido,
  descartarInvitacion,
  diasHasta,
  digitosCelular,
  formatoCelular,
  guardarRegistro,
  hoyLocal,
  invitar,
  nombreValido,
  whatsappInternacional,
  type Registro,
} from "./registro";

const ejemplo: Registro = {
  v: 1,
  nombre: "Ana",
  whatsapp: "56912345678",
  rbd: 1,
  rbdDigito: "9",
  colegio: "Liceo Politécnico Arica",
  comuna: "Arica",
  region: "Arica y Parinacota",
  dependencia: "Servicio Local de Educación",
  fechaPrueba: "2027-03-10",
  especialidad: "logistica-tp",
  origen: "barra",
  creado: "2026-12-09T20:00:00.000Z",
  enviado: false,
};

describe("celular", () => {
  it("acepta los formatos comunes", () => {
    for (const t of ["912345678", "9 1234 5678", "+56 9 1234 5678", "56912345678"]) {
      expect(celularValido(t)).toBe(true);
      expect(whatsappInternacional(t)).toBe("56912345678");
    }
  });
  it("rechaza lo que no es celular chileno", () => {
    for (const t of ["", "12345678", "812345678", "9123", "abc"])
      expect(celularValido(t)).toBe(false);
  });
  it("da formato mientras se escribe", () => {
    expect(formatoCelular("9123")).toBe("9 123");
    expect(formatoCelular("+56912345678")).toBe("9 1234 5678");
    expect(digitosCelular("9 1234 5678 99")).toBe("912345678");
  });
});

describe("nombre", () => {
  it("pide al menos dos letras", () => {
    expect(nombreValido("Al")).toBe(true);
    expect(nombreValido("A")).toBe(false);
    expect(nombreValido("  ")).toBe(false);
    expect(nombreValido("12")).toBe(false);
  });
});

describe("fechas", () => {
  it("cuenta los días que faltan", () => {
    expect(diasHasta("2026-12-12", "2026-12-09")).toBe(3);
    expect(diasHasta("2026-12-09", "2026-12-09")).toBe(0);
    expect(diasHasta("2026-12-01", "2026-12-09")).toBeNull();
    expect(diasHasta("", "2026-12-09")).toBeNull();
  });
  it("usa la fecha local", () => {
    expect(hoyLocal(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05");
  });
});

describe("invitación", () => {
  beforeEach(() => {
    localStorage.clear();
    __reiniciar();
  });
  it("no insiste durante dos semanas tras un 'ahora no'", () => {
    expect(invitar({ registro: null, descartado: "" }, "2026-12-09")).toBe(true);
    expect(invitar({ registro: null, descartado: "2026-12-05" }, "2026-12-09")).toBe(false);
    expect(invitar({ registro: null, descartado: "2026-11-20" }, "2026-12-09")).toBe(true);
    expect(invitar({ registro: ejemplo, descartado: "" }, "2026-12-09")).toBe(false);
  });
  it("guarda y borra el registro en el dispositivo", () => {
    guardarRegistro(ejemplo);
    expect(JSON.parse(localStorage.getItem("krentia.registro.v1") ?? "null").registro.nombre).toBe(
      "Ana",
    );
    descartarInvitacion("2026-12-09");
    borrarRegistro();
    const guardado = JSON.parse(localStorage.getItem("krentia.registro.v1") ?? "null");
    expect(guardado.registro).toBeNull();
    expect(guardado.descartado).toBe("2026-12-09");
  });
});
