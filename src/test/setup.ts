import "@testing-library/jest-dom/vitest";

Object.defineProperty(window, "scrollTo", {
  writable: true,
  value: () => {},
});

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

// Logística ya no viaja dentro del código: se deja cargada para las pruebas que la usan.
import { cargarContenido } from "@/data/catalog";
import { PILOT_ID } from "@/data/specialties";
await cargarContenido(PILOT_ID);
