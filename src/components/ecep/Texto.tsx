import { Fragment } from "react";
import { partesConFormulas, tieneFormulas, useKatex } from "@/lib/matematica";

/** Texto de una pregunta; si trae fórmulas, las dibuja con KaTeX (cargado solo cuando hace falta). */
export function Texto({ children }: { children: string | undefined }) {
  const texto = children ?? "";
  const hay = tieneFormulas(texto);
  const katex = useKatex(hay);
  if (!hay) return <>{texto}</>;
  return (
    <>
      {partesConFormulas(texto, katex, true).map((p, i) =>
        p.tipo === "html" ? (
          <span key={i} dangerouslySetInnerHTML={{ __html: p.valor }} />
        ) : (
          <Fragment key={i}>{p.valor}</Fragment>
        ),
      )}
    </>
  );
}
