import { Fragment } from "react";
import { partesConFormulas, partesConSubrayado, tieneFormulas, useKatex } from "@/lib/matematica";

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
          <Fragment key={i}>{p.valor}</Fragment>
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
