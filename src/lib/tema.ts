import { evento } from "@/lib/analitica";
import { useEffect, useState } from "react";

/** Modo claro u oscuro. Se guarda en este navegador; sin elección, la página es clara. */
export const CLAVE_TEMA = "deprofe.tema.v1";

/** Script del <head>: deja puesta la clase antes de pintar, para que no parpadee al recargar. */
export const SCRIPT_TEMA =
  'try{if(localStorage.getItem("deprofe.tema.v1")==="oscuro")document.documentElement.classList.add("dark")}catch(_){}';

let temporizador = 0;

export function useTema() {
  // Parte en claro (igual que el HTML estático) y se corrige al hidratar, sin desajustes.
  const [oscuro, setOscuro] = useState(false);
  useEffect(() => {
    setOscuro(document.documentElement.classList.contains("dark"));
  }, []);
  const alternar = () => {
    const raiz = document.documentElement;
    const siguiente = !raiz.classList.contains("dark");
    // Cambio instantáneo: sin transiciones durante el cambio, que en celulares se sienten pegadas.
    raiz.classList.add("tema-ya");
    raiz.classList.toggle("dark", siguiente);
    window.clearTimeout(temporizador);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        temporizador = window.setTimeout(() => raiz.classList.remove("tema-ya"), 50);
      }),
    );
    setOscuro(siguiente);
    evento("tema_cambiado", { oscuro: siguiente });
    try {
      localStorage.setItem(CLAVE_TEMA, siguiente ? "oscuro" : "claro");
    } catch {
      /* sin almacenamiento: dura solo esta visita */
    }
  };
  return { oscuro, alternar };
}
