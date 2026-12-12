import { beforeEach, describe, expect, it } from "vitest";
import { bienvenidaVista, marcarBienvenidaVista } from "./bienvenida";

describe("bienvenida", () => {
  beforeEach(() => localStorage.clear());

  it("es nueva hasta que se marca como vista", () => {
    expect(bienvenidaVista()).toBe(false);
    marcarBienvenidaVista();
    expect(bienvenidaVista()).toBe(true);
  });
});
