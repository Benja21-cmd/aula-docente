/** Abreviaturas que terminan en punto sin cerrar la oración. */
const ABREVIATURAS = /(?:\b(?:Art|Arts|N|Nº|Sr|Sra|Dr|Dra|Ud|Uds|Ley|Dto|DS|Nro|Inc|Ltda)|\d)\.$/;

export interface EnunciadoPartido {
  /** Lo que antecede a la pregunta: situación, datos. */
  contexto: string;
  /** La oración que se responde: es lo que se destaca. */
  pregunta: string;
  /** Indicaciones que vienen después de la pregunta (por ejemplo, «Considere factor 1,75»). */
  notas: string;
}

/**
 * Separa el enunciado en contexto, pregunta e indicaciones finales. La pregunta es la última
 * línea que trae signos de interrogación; si el enunciado es un solo párrafo, es la última oración
 * que los contiene. Las líneas en blanco del contexto se conservan (una sola) porque separan
 * estrofas o párrafos; en la pregunta y las notas se descartan.
 */
export function partirEnunciado(texto: string): EnunciadoPartido {
  const t = texto.trim();
  const lineas = t.split("\n");
  let idx = -1;
  for (let i = lineas.length - 1; i >= 0; i--) {
    if ((lineas[i] as string).trim() !== "" && /[¿?]/.test(lineas[i] as string)) {
      idx = i;
      break;
    }
  }
  if (idx === -1) return { contexto: "", pregunta: t, notas: "" };

  let antes = lineas
    .slice(0, idx)
    .map((l) => (l.trim() === "" ? "" : l))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");
  let pregunta = lineas[idx] as string;
  const notas = lineas
    .slice(idx + 1)
    .filter((l) => l.trim() !== "")
    .join("\n");

  // Párrafo único: separar la última oración que contiene la pregunta.
  const abre = pregunta.indexOf("¿");
  if (abre > 0) {
    // Se incluye el signo de apertura para que la oración anterior, que cierra justo antes de «¿», cuente como límite.
    const previo = pregunta.slice(0, abre + 1);
    let corte = -1;
    const re = /[.:;] (?=[A-ZÁÉÍÓÚÑ¿¡])/g;
    for (let m = re.exec(previo); m; m = re.exec(previo)) {
      if (!ABREVIATURAS.test(previo.slice(0, m.index + 1))) corte = m.index + 1;
    }
    if (corte > 0) {
      antes = [antes, previo.slice(0, corte)].filter(Boolean).join("\n");
      pregunta = pregunta.slice(corte).trim();
    }
  }
  return { contexto: antes.trim(), pregunta: pregunta.trim(), notas: notas.trim() };
}
