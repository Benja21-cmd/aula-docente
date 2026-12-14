import { Fragment } from "react";
import {
  CURSIVA,
  NEGRITA,
  partesConFormulas,
  partesConSubrayado,
  tieneFormulas,
  useKatex,
} from "@/lib/matematica";

/** Un tramo de texto con las palabras que la prueba original pone en negrita, si las hay. */
function ConNegrita({ texto }: { texto: string }) {
  const partes: React.ReactNode[] = [];
  let ultimo = 0;
  for (const m of texto.matchAll(NEGRITA)) {
    const i = m.index ?? 0;
    if (i > ultimo) partes.push(texto.slice(ultimo, i));
    partes.push(<strong key={i}>{m[1]}</strong>);
    ultimo = i + m[0].length;
  }
  if (ultimo === 0) return <>{texto}</>;
  if (ultimo < texto.length) partes.push(texto.slice(ultimo));
  return (
    <>{partes.map((x, k) => (typeof x === "string" ? <Fragment key={k}>{x}</Fragment> : x))}</>
  );
}

/** Un tramo de texto con las palabras que la prueba original pone en cursiva, si las hay. */
function ConCursiva({ texto }: { texto: string }) {
  const partes: React.ReactNode[] = [];
  let ultimo = 0;
  for (const m of texto.matchAll(CURSIVA)) {
    const i = m.index ?? 0;
    if (i > ultimo) partes.push(texto.slice(ultimo, i));
    partes.push(<em key={i}>{m[1]}</em>);
    ultimo = i + m[0].length;
  }
  if (ultimo === 0) return <ConNegrita texto={texto} />;
  if (ultimo < texto.length) partes.push(texto.slice(ultimo));
  return (
    <>{partes.map((x, k) => (typeof x === "string" ? <ConNegrita key={k} texto={x} /> : x))}</>
  );
}

/** Un tramo de texto con las palabras que la prueba original subraya, si las hay. */
function ConSubrayado({ texto }: { texto: string }) {
  return (
    <>
      {partesConSubrayado(texto).map((p, i) =>
        p.subrayado ? (
          <u key={i} className="decoration-2 underline-offset-4">
            {p.valor}
          </u>
        ) : (
          <ConCursiva key={i} texto={p.valor} />
        ),
      )}
    </>
  );
}

/**
 * Texto de una pregunta; si trae fórmulas, las dibuja con KaTeX (cargado solo cuando hace falta).
 * Las palabras que la prueba original subraya vienen entre «<u>» y «</u>».
 */
export function Texto({ children }: { children: string | undefined }) {
  const texto = children ?? "";
  const hay = tieneFormulas(texto);
  const katex = useKatex(hay);
  if (!hay) return <ConSubrayado texto={texto} />;
  return (
    <>
      {partesConFormulas(texto, katex, true).map((p, i) =>
        p.tipo === "html" ? (
          <span key={i} dangerouslySetInnerHTML={{ __html: p.valor }} />
        ) : (
          <ConSubrayado key={i} texto={p.valor} />
        ),
      )}
    </>
  );
}
