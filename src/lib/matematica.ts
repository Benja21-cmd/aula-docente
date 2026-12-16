import { useEffect, useState } from "react";

type Katex = typeof import("katex").default;

let carga: Promise<Katex> | null = null;
let listo: Katex | null = null;

/** KaTeX (y sus fuentes) se descarga solo cuando aparece una fórmula: el resto de la app no lo paga. */
function cargarKatex(): Promise<Katex> {
  carga ??= Promise.all([import("katex"), import("katex/dist/katex.min.css")]).then(([m]) => {
    listo = m.default;
    return m.default;
  });
  return carga;
}

/** Las fórmulas viajan entre \( … \) (en línea) o \[ … \] (centradas). */
const FORMULA = /\\\((.+?)\\\)|\\\[(.+?)\\\]/gs;

export function tieneFormulas(texto: string | undefined): boolean {
  return !!texto && (texto.includes("\\(") || texto.includes("\\["));
}

/** El mismo texto sin delimitadores, para lugares donde no se dibujan fórmulas (vistas previas). */
export function textoPlano(texto: string): string {
  return texto
    .replace(FORMULA, (_, a: string | undefined, b: string | undefined) => a ?? b ?? "")
    .replace(SUBRAYADO, "$1")
    .replace(CURSIVA, "$1")
    .replace(NEGRITA, "$1")
    .replace(/<t>#\s*/g, "<t>")
    .replace(/<\/?[rclmt]>/g, "")
    .replace(/ \| /g, " · ");
}

/** Palabras en cursiva dentro del enunciado se escriben entre «<i>» y «</i>». */
export const CURSIVA = /<i>([^<]+)<\/i>/g;

/** Palabras en negrita dentro del enunciado se escriben entre «<b>» y «</b>». */
export const NEGRITA = /<b>([^<]+)<\/b>/g;

/**
 * Líneas con formato propio en el enunciado (una por línea, entre sus etiquetas):
 * «<r>…</r>» es una referencia o fuente (a la derecha, letra más chica), «<c>…</c>» un título
 * centrado en negrita, «<l>…</l>» un ítem de lista con guion y sangría y «<t>a | b | c</t>» una fila
 * de tabla (las filas seguidas forman una tabla; si la primera celda empieza con «#», esa fila es el encabezado).
 */
export const LINEA_ESPECIAL = /^<([rclmt])>(.*)<\/\1>$/;

/** Palabras que la prueba original subraya se escriben entre «<u>» y «</u>». */
export const SUBRAYADO = /<u>([^<]+)<\/u>/g;

/** Parte un texto en tramos normales y tramos subrayados, en orden. */
export function partesConSubrayado(texto: string): { subrayado: boolean; valor: string }[] {
  const partes: { subrayado: boolean; valor: string }[] = [];
  let ultimo = 0;
  for (const m of texto.matchAll(SUBRAYADO)) {
    const i = m.index ?? 0;
    if (i > ultimo) partes.push({ subrayado: false, valor: texto.slice(ultimo, i) });
    partes.push({ subrayado: true, valor: m[1] ?? "" });
    ultimo = i + m[0].length;
  }
  if (ultimo < texto.length) partes.push({ subrayado: false, valor: texto.slice(ultimo) });
  return partes;
}

/** Devuelve KaTeX cuando está disponible; si el texto no tiene fórmulas no lo pide. */
export function useKatex(necesario: boolean): Katex | null {
  const [k, setK] = useState<Katex | null>(listo);
  useEffect(() => {
    if (!necesario || k) return;
    let vivo = true;
    void cargarKatex().then((m) => vivo && setK(m));
    return () => {
      vivo = false;
    };
  }, [necesario, k]);
  return necesario ? k : null;
}

function dibujar(katex: Katex, tex: string, centrada: boolean): string {
  return katex.renderToString(tex, {
    throwOnError: false,
    displayMode: centrada,
    strict: "ignore",
  });
}

function escapar(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Reemplaza las fórmulas de un HTML ya armado (las explicaciones) por su versión dibujada. */
export function htmlConFormulas(html: string, katex: Katex): string {
  return html.replace(FORMULA, (_, a: string | undefined, b: string | undefined) =>
    dibujar(katex, desescapar(a ?? b ?? ""), b !== undefined),
  );
}

function desescapar(s: string): string {
  return s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

/** Texto con fórmulas: mientras KaTeX carga se ve la fórmula sin dibujar, nunca vacío. */
export function partesConFormulas(
  texto: string,
  katex: Katex | null,
  grande = false,
): { tipo: "texto" | "html"; valor: string }[] {
  const partes: { tipo: "texto" | "html"; valor: string }[] = [];
  let ultimo = 0;
  for (const m of texto.matchAll(FORMULA)) {
    const i = m.index ?? 0;
    if (i > ultimo) partes.push({ tipo: "texto", valor: texto.slice(ultimo, i) });
    const tex = m[1] ?? m[2] ?? "";
    partes.push(
      katex
        ? {
            tipo: "html",
            valor: dibujar(katex, grande ? `\\displaystyle ${tex}` : tex, m[2] !== undefined),
          }
        : { tipo: "texto", valor: tex },
    );
    ultimo = i + m[0].length;
  }
  if (ultimo < texto.length) partes.push({ tipo: "texto", valor: texto.slice(ultimo) });
  return partes;
}

export { escapar };
