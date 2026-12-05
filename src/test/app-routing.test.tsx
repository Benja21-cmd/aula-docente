import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  it.each([
    "/",
    "/practicar",
    "/ensayo",
    "/biblioteca",
    "/temario",
    "/progreso",
    "/especialidades",
    "/especialidades/logistica-tp",
  ])("matches a page for %s instead of falling back to not found", (path) => {
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("falls back to not found for unknown paths", () => {
    expect(router.matchRoutes("/no-existe").at(-1)?.routeId).toBe(rootRouteId);
  });

  it("keeps valid search params and drops invalid ones instead of crashing", () => {
    const ok = router.matchRoutes("/practicar", {
      eje: "almacenamiento",
      modo: "errores",
      anio: 2024,
    });
    expect(ok.at(-1)?.routeId).toBe("/practicar");
    expect(ok.at(-1)?.search).toMatchObject({ eje: "almacenamiento", modo: "errores", anio: 2024 });

    const malo = router.matchRoutes("/practicar", { eje: "inventado", modo: "otro", anio: "abc" });
    expect(malo.at(-1)?.routeId).toBe("/practicar");
    expect(malo.at(-1)?.search).not.toHaveProperty("eje", "inventado");
    expect(malo.at(-1)?.search).not.toHaveProperty("modo", "otro");
  });
});
