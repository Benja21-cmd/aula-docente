import { Bookmark, Check, ChevronDown, Image as ImageIcon, Info, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AREA_POR_ID, areaAccent } from "@/data/ecep/areas";
import { LETRAS, type Pregunta } from "@/data/bank";
import { esNatural } from "@/lib/ordenAlternativas";
import { useExplicacion } from "./useExplicacion";

/** Visor a tamaño real: en el celular las imágenes de la prueba se reducen y el texto no se lee. */
function Visor({ src, alt, onCerrar }: { src: string; alt: string; onCerrar: () => void }) {
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && onCerrar();
    window.addEventListener("keydown", tecla);
    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", tecla);
      document.body.style.overflow = previo;
    };
  }, [onCerrar]);
  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col bg-foreground/90"
      role="dialog"
      aria-modal="true"
      aria-label="Imagen ampliada"
    >
      <div className="flex items-center justify-between px-4 py-3 text-background">
        <span className="text-sm font-semibold">Desliza para recorrer la imagen</span>
        <button
          type="button"
          onClick={onCerrar}
          aria-label="Cerrar imagen"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-background/15 hover:bg-background/25"
        >
          <X className="h-6 w-6" />
        </button>
      </div>
      <div className="flex-1 overflow-auto overscroll-contain px-2 pb-6" onClick={onCerrar}>
        <img
          src={src}
          alt={alt}
          onClick={(e) => e.stopPropagation()}
          className="mx-auto h-auto max-w-none rounded bg-white"
          style={{ minWidth: "min(100%, 760px)", width: "max(760px, 100%)" }}
        />
      </div>
    </div>
  );
}

export function ChipEje({ area }: { area: Pregunta["a"] }) {
  const a = AREA_POR_ID[area];
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
      <span
        aria-hidden="true"
        className="h-2 w-2 rounded-full"
        style={{ background: areaAccent(a.hue) }}
      />
      {a.corto}
    </span>
  );
}

interface Props {
  q: Pregunta;
  elegida: number | null;
  onElegir: (i: number) => void;
  /** En práctica se corrige al instante; en ensayo, no se revela nada. */
  revelar: boolean;
  marcada?: boolean;
  onMarcar?: () => void;
  numero?: number;
  total?: number;
  /** Puntos ganados con esta respuesta (solo práctica). */
  xp?: number | null;
  /**
   * Orden en que se muestran las alternativas: orden[k] es el índice original de la que va en la
   * posición k. Sin esto se muestran como en la prueba. `elegida` y `onElegir` siempre usan el
   * índice original, así la corrección no cambia.
   */
  orden?: readonly number[] | undefined;
}

export function PreguntaCard({
  q,
  elegida,
  onElegir,
  revelar,
  marcada,
  onMarcar,
  numero,
  total,
  xp,
  orden,
}: Props) {
  const [verOriginal, setVerOriginal] = useState(false);
  const [verExplicacion, setVerExplicacion] = useState(true);
  const [ampliada, setAmpliada] = useState<{ src: string; alt: string } | null>(null);
  const respondida = elegida !== null;
  const corregida = revelar && respondida;
  const { html, cargando } = useExplicacion(q, corregida);
  const esImagen = q.m === "i";
  const esHibrido = q.m === "h";
  const acerto = corregida && elegida === q.c;
  const reordenada = !esImagen && !esNatural(orden);
  const lugar = (k: number) => (orden && !esImagen ? (orden[k] ?? k) : k);
  const posCorrecta = reordenada && orden ? orden.indexOf(q.c) : q.c;

  useEffect(() => {
    setVerOriginal(false);
    setVerExplicacion(true);
  }, [q.id]);

  return (
    <article className="bg-background sm:overflow-hidden sm:rounded-lg sm:border sm:border-border sm:bg-card">
      <header className="flex items-start gap-2 pb-1 sm:px-5 sm:pt-3">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-1 pt-1.5">
          {numero !== undefined && total !== undefined && (
            <span className="text-sm font-extrabold tabular-nums">
              {numero} <span className="font-medium text-muted-foreground">de {total}</span>
            </span>
          )}
          <ChipEje area={q.a} />
          <span className="text-xs text-muted-foreground">
            ECEP {q.y}, pregunta {q.n}
          </span>
          {q.x && (
            <span className="rounded border border-warning px-1.5 py-0.5 text-[11px] font-semibold">
              No puntúa
            </span>
          )}
        </div>
        {onMarcar && (
          <button
            type="button"
            onClick={onMarcar}
            aria-pressed={marcada}
            aria-label={marcada ? "Quitar de marcadas" : "Marcar para repasar"}
            className={`-mr-2.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
              marcada ? "text-highlight" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Bookmark
              className={`h-5 w-5 transition-transform ${marcada ? "scale-110" : ""}`}
              fill={marcada ? "currentColor" : "none"}
            />
          </button>
        )}
      </header>

      <div className="grid gap-y-4 pt-2 sm:p-5 sm:pt-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-8">
        {esImagen || verOriginal || esHibrido ? (
          <div className="space-y-3 lg:col-start-1 lg:row-start-1">
            {(esHibrido && !verOriginal && q.ie ? q.ie : q.img).map((src) => {
              const alt = `Enunciado de la pregunta ${q.n} de la prueba ${q.y}`;
              return (
                <button
                  key={src}
                  type="button"
                  onClick={() => setAmpliada({ src, alt })}
                  aria-label="Ampliar imagen de la pregunta"
                  className="group relative block w-full cursor-zoom-in"
                >
                  <img
                    src={src}
                    alt={alt}
                    className="mx-auto h-auto max-h-[70vh] w-full rounded border border-border bg-white object-contain lg:max-h-[58vh]"
                  />
                  <span className="absolute bottom-2 right-2 flex items-center gap-1.5 rounded bg-foreground/85 px-2.5 py-1.5 text-xs font-semibold text-background">
                    <Search className="h-3.5 w-3.5" aria-hidden="true" /> Toca para ampliar
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="max-w-[62ch] whitespace-pre-line font-serif text-[0.9375rem] leading-[1.6] lg:col-start-1 lg:row-start-1 lg:text-base">
            {q.s}
          </p>
        )}

        {!esImagen && !reordenada && (
          <button
            type="button"
            onClick={() => setVerOriginal((v) => !v)}
            className="inline-flex items-center gap-1.5 justify-self-start self-start text-xs font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline lg:col-start-1 lg:row-start-2"
          >
            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {verOriginal
              ? esHibrido
                ? "Ver solo el enunciado"
                : "Ver como texto"
              : "Ver imagen original"}
          </button>
        )}

        <div
          role="radiogroup"
          aria-label="Alternativas"
          className={`lg:col-start-2 lg:row-span-2 lg:row-start-1 ${
            esImagen ? "grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2" : "grid gap-2"
          }`}
        >
          {LETRAS.map((letra, k) => {
            const i = lugar(k);
            const esElegida = elegida === i;
            const esCorrecta = q.c === i;
            const estado = corregida
              ? esCorrecta
                ? "ok"
                : esElegida
                  ? "mal"
                  : "neutro"
              : esElegida
                ? "sel"
                : "neutro";
            const clases = {
              ok: "border-success bg-success/[0.07]",
              mal: "border-destructive/60 bg-destructive/[0.06] anim-sacudir",
              sel: "border-foreground bg-surface",
              neutro: "border-border bg-background hover:border-foreground/50",
            }[estado];
            const burbuja = {
              ok: "border-success bg-success text-success-foreground anim-llenar",
              mal: "border-destructive bg-destructive text-destructive-foreground",
              sel: "border-foreground bg-foreground text-background",
              neutro: "border-foreground/40 text-foreground",
            }[estado];
            return (
              <button
                key={letra}
                type="button"
                role="radio"
                aria-checked={esElegida}
                disabled={corregida}
                onClick={() => onElegir(i)}
                className={`flex min-h-11 items-center gap-3 rounded-md border px-3 py-2 text-left text-sm leading-5 transition-colors active:scale-[0.99] disabled:cursor-default ${clases} ${
                  esImagen ? "justify-center" : ""
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] text-xs font-bold transition-colors ${burbuja}`}
                >
                  {corregida && esCorrecta ? (
                    <Check className="h-4 w-4" strokeWidth={3} aria-label="Correcta" />
                  ) : corregida && esElegida ? (
                    <X className="h-4 w-4" strokeWidth={3} aria-label="Incorrecta" />
                  ) : (
                    letra
                  )}
                </span>
                {!esImagen && <span className="min-w-0 flex-1">{q.o?.[i]}</span>}
                {corregida && reordenada && (
                  <span className="shrink-0 text-[11px] font-semibold text-muted-foreground">
                    En la prueba: {LETRAS[i]}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {corregida && (
          <section
            aria-live="polite"
            className={`border-l-[3px] pl-4 lg:col-span-2 ${acerto ? "border-success" : "border-destructive"}`}
          >
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem] font-bold">
              {acerto
                ? "¡Correcto!"
                : elegida === -1
                  ? `Sin responder. La respuesta es la ${LETRAS[posCorrecta]}.`
                  : `Incorrecto. La respuesta es la ${LETRAS[posCorrecta]}.`}
              {typeof xp === "number" && xp > 0 && (
                <span className="anim-xp text-sm font-extrabold text-highlight">+{xp} XP</span>
              )}
            </p>

            {reordenada && (
              <p className="mt-3 max-w-[60ch] text-xs leading-5 text-muted-foreground">
                Cambiamos el orden de las alternativas para que aprendas el contenido y no la letra.
                La explicación usa las letras de la prueba original: búscalas en la etiqueta «En la
                prueba» de cada alternativa.
              </p>
            )}

            {q.obs && (
              <p className="mt-3 flex gap-2 border-l-2 border-warning pl-3 text-sm leading-6">
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{q.obs}</span>
              </p>
            )}

            {q.rep && q.rep.length > 0 && (
              <p className="mt-3 text-xs text-muted-foreground">
                Esta pregunta también apareció en {q.rep.join(", ")}.
              </p>
            )}

            <button
              type="button"
              onClick={() => setVerExplicacion((v) => !v)}
              aria-expanded={verExplicacion}
              className="mt-3 flex w-full items-center justify-between border-t border-border pt-3 text-sm font-bold"
            >
              Explicación paso a paso
              <ChevronDown
                className={`h-4 w-4 transition-transform ${verExplicacion ? "rotate-180" : ""}`}
              />
            </button>
            {verExplicacion &&
              (cargando ? (
                <p className="mt-3 text-sm text-muted-foreground">Cargando explicación…</p>
              ) : html ? (
                <div
                  className="prose-ecep mt-3"
                  onClick={(e) => {
                    const t = e.target;
                    if (t instanceof HTMLImageElement)
                      setAmpliada({ src: t.src, alt: t.alt || "Imagen de la explicación" });
                  }}
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              ) : (
                <p className="mt-3 text-sm text-muted-foreground">
                  Esta pregunta aún no tiene explicación escrita. La respuesta oficial es la{" "}
                  {LETRAS[posCorrecta]}.
                </p>
              ))}
          </section>
        )}
      </div>
      {ampliada && (
        <Visor src={ampliada.src} alt={ampliada.alt} onCerrar={() => setAmpliada(null)} />
      )}
    </article>
  );
}
