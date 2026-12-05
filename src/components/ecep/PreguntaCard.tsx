import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  Image as ImageIcon,
  Info,
  Search,
  X,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { AREA_POR_ID, areaAccent, areaSoft } from "@/data/ecep/areas";
import { LETRAS, type Pregunta } from "@/data/bank";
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
          className="mx-auto h-auto max-w-none rounded-lg bg-white"
          style={{ minWidth: "min(100%, 760px)", width: "max(760px, 100%)" }}
        />
      </div>
    </div>
  );
}

export function ChipEje({ area }: { area: Pregunta["a"] }) {
  const a = AREA_POR_ID[area];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold"
      style={{ background: areaSoft(a.hue), color: areaAccent(a.hue) }}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full"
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
}: Props) {
  const [verOriginal, setVerOriginal] = useState(false);
  const [verExplicacion, setVerExplicacion] = useState(true);
  const [ampliada, setAmpliada] = useState<{ src: string; alt: string } | null>(null);
  const respondida = elegida !== null;
  const corregida = revelar && respondida;
  const { html, cargando } = useExplicacion(q, corregida);
  const esImagen = q.m === "i";
  const acerto = corregida && elegida === q.c;

  useEffect(() => {
    setVerOriginal(false);
    setVerExplicacion(true);
  }, [q.id]);

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <header className="flex flex-wrap items-center gap-2 border-b border-border bg-surface px-4 py-3">
        {numero !== undefined && total !== undefined && (
          <span className="text-xs font-bold text-muted-foreground">
            {numero} / {total}
          </span>
        )}
        <ChipEje area={q.a} />
        <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
          ECEP {q.y} · P{q.n}
        </span>
        {q.x && (
          <span className="rounded-full bg-warning/20 px-2.5 py-1 text-[11px] font-bold text-warning-foreground">
            No puntúa
          </span>
        )}
        {onMarcar && (
          <button
            type="button"
            onClick={onMarcar}
            aria-pressed={marcada}
            aria-label={marcada ? "Quitar de marcadas" : "Marcar para repasar"}
            className={`ml-auto flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              marcada ? "bg-highlight-soft text-highlight" : "text-muted-foreground hover:bg-muted"
            }`}
          >
            <Bookmark className="h-5 w-5" fill={marcada ? "currentColor" : "none"} />
          </button>
        )}
      </header>

      <div className="space-y-5 p-4 sm:p-6">
        {esImagen || verOriginal ? (
          <div className="space-y-3">
            {q.img.map((src) => {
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
                    className="mx-auto h-auto max-h-[70vh] w-full rounded-lg border border-border bg-white object-contain"
                  />
                  <span className="absolute bottom-2 right-2 flex items-center gap-1.5 rounded-full bg-foreground/80 px-3 py-1.5 text-xs font-semibold text-background">
                    <Search className="h-3.5 w-3.5" aria-hidden="true" /> Toca para ampliar
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="whitespace-pre-line text-base leading-7 sm:text-[1.05rem]">{q.s}</p>
        )}

        {!esImagen && (
          <button
            type="button"
            onClick={() => setVerOriginal((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary"
          >
            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {verOriginal ? "Ver como texto" : "Ver imagen original"}
          </button>
        )}

        <div
          role="radiogroup"
          aria-label="Alternativas"
          className={esImagen ? "grid grid-cols-2 gap-3 sm:grid-cols-4" : "grid gap-3"}
        >
          {LETRAS.map((letra, i) => {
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
              ok: "border-success bg-success/10 text-foreground",
              mal: "border-destructive bg-destructive/10 text-foreground",
              sel: "border-primary bg-primary-soft text-foreground",
              neutro:
                "border-border bg-background hover:border-primary/60 hover:bg-primary-soft/50",
            }[estado];
            const insignia = {
              ok: "bg-success text-success-foreground",
              mal: "bg-destructive text-destructive-foreground",
              sel: "bg-primary text-primary-foreground",
              neutro: "bg-muted text-foreground",
            }[estado];
            return (
              <button
                key={letra}
                type="button"
                role="radio"
                aria-checked={esElegida}
                disabled={corregida}
                onClick={() => onElegir(i)}
                className={`flex min-h-14 items-center gap-3 rounded-xl border-2 p-3 text-left text-[15px] leading-6 transition-all active:scale-[0.99] disabled:cursor-default ${clases} ${
                  esImagen ? "justify-center" : ""
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${insignia}`}
                >
                  {corregida && esCorrecta ? (
                    <CheckCircle2 className="h-5 w-5" aria-label="Correcta" />
                  ) : corregida && esElegida ? (
                    <XCircle className="h-5 w-5" aria-label="Incorrecta" />
                  ) : (
                    letra
                  )}
                </span>
                {!esImagen && <span className="min-w-0 flex-1">{q.o?.[i]}</span>}
              </button>
            );
          })}
        </div>

        {corregida && (
          <section
            aria-live="polite"
            className={`rounded-xl border-2 p-4 ${
              acerto ? "border-success/40 bg-success/5" : "border-destructive/30 bg-destructive/5"
            }`}
          >
            <p className="flex flex-wrap items-center gap-2 font-semibold">
              {acerto ? (
                <CheckCircle2 className="h-5 w-5 text-success" aria-hidden="true" />
              ) : (
                <XCircle className="h-5 w-5 text-destructive" aria-hidden="true" />
              )}
              {acerto
                ? "¡Correcto!"
                : elegida === -1
                  ? `Sin responder. La respuesta es la ${LETRAS[q.c]}.`
                  : `Incorrecto. La respuesta es la ${LETRAS[q.c]}.`}
              {typeof xp === "number" && xp > 0 && (
                <span className="rounded-full bg-primary-soft px-2 py-0.5 text-xs font-bold text-primary">
                  +{xp} XP
                </span>
              )}
            </p>

            {q.obs && (
              <p className="mt-3 flex gap-2 rounded-lg bg-warning/15 p-3 text-sm leading-6">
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
              className="mt-3 flex w-full items-center justify-between text-sm font-bold text-primary"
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
                  {LETRAS[q.c]}.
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
