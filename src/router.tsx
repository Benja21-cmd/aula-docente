import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { BASE_ROUTER } from "@/lib/base";

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    basepath: BASE_ROUTER,
    scrollRestoration: true,
    // Descarga el código de cada página en cuanto su enlace se ve, para que tocar sea instantáneo.
    defaultPreload: "viewport",
    defaultPreloadStaleTime: 0,
  });

  return router;
};
