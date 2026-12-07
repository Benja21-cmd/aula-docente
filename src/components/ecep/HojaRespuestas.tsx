/** Estado de cada burbuja de la hoja: respondida bien, mal, en blanco o aún sin rendir. */
export type MarcaHoja = "ok" | "mal" | "blanco" | "vacia";

interface Props {
  marcas: readonly MarcaHoja[];
  /** Cuántas burbujas por fila. */
  columnas?: number;
  /** Columnas en pantallas angostas, si conviene menos que en el resto (burbujas más grandes). */
  columnasMovil?: number;
  /** Con esto cada burbuja es un botón (por ejemplo, para abrir la revisión). */
  alElegir?: (indice: number) => void;
  /** La burbuja destacada (la pregunta en curso). */
  actual?: number;
  animar?: boolean;
  /** Preguntas con un punto de aviso (por ejemplo, las marcadas para volver). */
  destacadas?: ReadonlySet<number>;
  /** Cómo se lee cada marca para lectores de pantalla, si no es una corrección. */
  textos?: Partial<Record<MarcaHoja, string>>;
  etiqueta: string;
  /** Burbujas con número más grande, para cuando la hoja es la pieza principal de la pantalla. */
  grande?: boolean;
  className?: string;
}

const TEXTO_BASE: Record<MarcaHoja, string> = {
  ok: "correcta",
  mal: "incorrecta",
  blanco: "en blanco",
  vacia: "sin rendir",
};

/**
 * La hoja de respuestas de la prueba, con una burbuja por pregunta. Las marcas se distinguen por
 * forma y no solo por color: llena es correcta, tachada es incorrecta y punteada es en blanco.
 */
export function HojaRespuestas({
  marcas,
  columnas = 10,
  columnasMovil,
  alElegir,
  actual,
  animar = false,
  destacadas,
  textos,
  etiqueta,
  grande = false,
  className = "",
}: Props) {
  const TEXTO = { ...TEXTO_BASE, ...textos };
  return (
    <ol
      aria-label={etiqueta}
      className={`grid gap-1.5 ${
        columnasMovil
          ? "grid-cols-[repeat(var(--cm),minmax(0,1fr))] sm:grid-cols-[repeat(var(--cd),minmax(0,1fr))]"
          : ""
      } ${className}`}
      style={
        columnasMovil
          ? ({ "--cm": columnasMovil, "--cd": columnas } as React.CSSProperties)
          : { gridTemplateColumns: `repeat(${columnas}, minmax(0, 1fr))` }
      }
    >
      {marcas.map((marca, i) => {
        const tamano = grande ? "text-xs sm:text-sm lg:text-base" : "text-[11px]";
        const base = `relative flex aspect-square w-full items-center justify-center rounded-full ${tamano} font-bold tabular-nums leading-none transition-transform`;
        const forma =
          marca === "ok"
            ? "bg-foreground text-background"
            : marca === "mal"
              ? "border-2 border-highlight bg-highlight-soft text-foreground"
              : marca === "blanco"
                ? "border-2 border-dashed border-input text-muted-foreground"
                : "border border-input text-muted-foreground";
        const anillo =
          actual === i ? "ring-2 ring-foreground ring-offset-2 ring-offset-background" : "";
        const cuerpo = (
          <>
            <span className={marca === "mal" ? "line-through decoration-[1.5px]" : ""}>
              {i + 1}
            </span>
            {destacadas?.has(i) ? (
              <span
                aria-hidden="true"
                className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-highlight"
              />
            ) : null}
          </>
        );
        const estilo = animar ? ({ "--i": i } as React.CSSProperties) : undefined;
        const clase = `${base} ${forma} ${anillo} ${animar ? "burbuja-anim" : ""}`;
        return (
          <li key={i} className="min-w-0">
            {alElegir ? (
              <button
                type="button"
                onClick={() => alElegir(i)}
                aria-label={`Pregunta ${i + 1}, ${TEXTO[marca]}`}
                className={`${clase} active:scale-90 hover:scale-110`}
                style={estilo}
              >
                {cuerpo}
              </button>
            ) : (
              <span
                className={clase}
                style={estilo}
                role="img"
                aria-label={`Pregunta ${i + 1}, ${TEXTO[marca]}`}
              >
                {cuerpo}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
