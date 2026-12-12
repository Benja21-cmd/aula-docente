import { beforeEach, describe, expect, it } from "vitest";
import { SCRIPT_REINICIO, VERSION_DATOS } from "./reinicioDatos";

const correr = () => new Function(SCRIPT_REINICIO)();

describe("reinicio de datos", () => {
  beforeEach(() => localStorage.clear());

  it("borra lo guardado por la app una sola vez y deja la versión anotada", () => {
    localStorage.setItem("deprofe.especialidad.v1", "logistica-tp");
    localStorage.setItem("deprofe.progreso.v1", "{}");
    localStorage.setItem("deprofe.bienvenida.v1", "1");
    localStorage.setItem("otra.app", "intacta");

    correr();
    expect(localStorage.getItem("deprofe.especialidad.v1")).toBeNull();
    expect(localStorage.getItem("deprofe.progreso.v1")).toBeNull();
    expect(localStorage.getItem("deprofe.bienvenida.v1")).toBeNull();
    expect(localStorage.getItem("otra.app")).toBe("intacta");
    expect(localStorage.getItem("deprofe.datos")).toBe(VERSION_DATOS);

    // Lo que se guarde después ya no se borra.
    localStorage.setItem("deprofe.especialidad.v1", "matematica-media");
    correr();
    expect(localStorage.getItem("deprofe.especialidad.v1")).toBe("matematica-media");
  });
});
