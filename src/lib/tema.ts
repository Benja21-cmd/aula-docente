import { useEffect, useState } from "react";

/** Modo claro u oscuro. Se guarda en este navegador; sin elección, la página es clara. */
export const CLAVE_TEMA = "deprofe.tema.v1";

/** Script del <head>: deja puesta la clase antes de pintar, para que no parpadee al recargar. */
export const SCRIPT_TEMA =
  'try{if(localStorage.getItem("deprofe.tema.v1")==="oscuro")document.documentElement.classList.add("dark")}catch(_){}';

export function useTema() {
  // Parte en claro (igual que el HTML estático) y se corrige al hidratar, sin desajustes.
  const [oscuro, setOscuro] = useState(false);
  useEffect(() => {
    setOscuro(document.documentElement.classList.contains("dark"));
  }, []);
  const alternar = () => {
    const raiz = document.documentElement;
    const siguiente = !raiz.classList.contains("dark");
    const aplicar = () => raiz.classList.toggle("dark", siguiente);
    const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conTransicion = (
      document as Document & { startViewTransition?: (cb: () => void) => unknown }
    ).startViewTransition;
    if (sinMovimiento) {
      aplicar();
    } else if (conTransicion) {
      // La página entera se funde de un modo al otro (incluido el logo).
      conTransicion.call(document, aplicar);
    } else {
      // Sin esa función, los colores se suavizan un instante.
      raiz.classList.add("tema-anim");
      aplicar();
      window.setTimeout(() => raiz.classList.remove("tema-anim"), 450);
    }
    setOscuro(siguiente);
    try {
      localStorage.setItem(CLAVE_TEMA, siguiente ? "oscuro" : "claro");
    } catch {
      /* sin almacenamiento: dura solo esta visita */
    }
  };
  return { oscuro, alternar };
}
