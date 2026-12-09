import { useEffect } from "react";
import type { Pregunta } from "@/data/bank";
import { conBase } from "@/lib/base";

/** Descarga por adelantado las imágenes de las próximas preguntas para que no haya espera al avanzar. */
export function usePrecargarImagenes(preguntas: Pregunta[], actual: number, cuantas = 3) {
  useEffect(() => {
    for (const q of preguntas.slice(actual + 1, actual + 1 + cuantas)) {
      if (q.m === "t") continue;
      for (const src of q.m === "h" ? (q.ie ?? []) : q.img) {
        const im = new Image();
        im.decoding = "async";
        im.src = conBase(src);
      }
    }
  }, [preguntas, actual, cuantas]);
}
