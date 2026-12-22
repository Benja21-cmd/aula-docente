import { conBase } from "@/lib/base";
import { Bookmark, Check, ChevronDown, Info, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { areaAccent } from "@/data/ecep/areas";
import { areaDe } from "@/data/catalog";
import { LETRAS, type Pregunta } from "@/data/bank";
import { esNatural } from "@/lib/ordenAlternativas";
import { partirEnunciado } from "@/lib/enunciado";
import { ReportarPregunta } from "./ReportarPregunta";
import { useExplicacion } from "./useExplicacion";
import { Texto } from "./Texto";
import {
  htmlConFormulas,
  LINEA_ESPECIAL,
  textoPlano,
  tieneFormulas,
  useKatex,
} from "@/lib/matematica";

/** Transcripción del audio (texto aparte, junto al mp3). Solo se pide al abrirla y solo después de responder. */
function Transcripcion({ src }: { src: string }) {
  const [texto, setTexto] = useState<string | null>(null);
  const [fallo, setFallo] = useState(false);
  const cargar = () => {
    if (texto !== null) return;
    fetch(conBase(src.replace(/\.mp3$/, ".txt")))
      .then((r) => (r.ok && (r.headers.get("content-type") ?? "").startsWith("text/plain") ? r.text() : Promise.reject(new Error("sin transcripción"))))
      .then(setTexto)
      .catch(() => setFallo(true));
  };
  useEffect(() => {
    // Se comprueba al montar: si el texto no existe, no se muestra el botón.
    fetch(conBase(src.replace(/\.mp3$/, ".txt")), { method: "HEAD" })
      .then((r) => !(r.ok && (r.headers.get("content-type") ?? "").startsWith("text/plain")) && setFallo(true))
      .catch(() => setFallo(true));
  }, [src]);
  if (fallo) return null;
  return (
    <details onToggle={(e) => e.currentTarget.open && cargar()} className="rounded border border-border bg-background p-2 text-sm">
      <summary className="cursor-pointer font-medium">Ver transcripción del audio</summary>
      {texto === null ? (
        <p className="mt-2 text-muted-foreground">Cargando…</p>
      ) : (
        <div className="mt-2 space-y-2 leading-relaxed">
          {texto.split(/\n{2,}/).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}
    </details>
  );
}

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
      className="fixed inset-0 z-[60] flex flex-col bg-[#0a1226]/95"
      role="dialog"
      aria-modal="true"
      aria-label="Imagen ampliada"
    >
      <div className="flex items-center justify-between px-4 py-3 text-white">
        <span className="text-sm font-semibold">Desliza para recorrer la imagen</span>
        <button
          type="button"
          onClick={onCerrar}
          aria-label="Cerrar imagen"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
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

/**
 * Imagen de la pregunta: carga prioritaria, fondo con altura reservada mientras llega y botón de
 * reintento si la conexión falla, para que no parezca que la imagen no cargó.
 */
function ImagenPregunta({ src, alt }: { src: string; alt: string }) {
  const [estado, setEstado] = useState<"carga" | "lista" | "error">("carga");
  const [intento, setIntento] = useState(0);
  useEffect(() => {
    setEstado("carga");
    setIntento(0);
  }, [src]);
  return (
    <span className="relative block">
      {estado !== "lista" && (
        <span
          className={`flex min-h-48 w-full items-center justify-center rounded border border-border bg-muted/40 px-3 text-center text-sm text-muted-foreground ${estado === "carga" ? "animate-pulse" : ""}`}
        >
          {estado === "carga"
            ? "Cargando imagen…"
            : "No se pudo cargar la imagen. Revisa tu conexión y recarga la página."}
        </span>
      )}
      <img
        key={intento}
        src={intento ? `${src}?r=${intento}` : src}
        alt={alt}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        onLoad={() => setEstado("lista")}
        onError={() => {
          if (intento < 3) setTimeout(() => setIntento((n) => n + 1), 1500);
          else setEstado("error");
        }}
        className={
          estado === "lista"
            ? "mx-auto h-auto max-h-[70vh] w-full rounded border border-border bg-white object-contain lg:max-h-[60vh] lg:w-auto lg:max-w-full"
            : "absolute h-0 w-0 opacity-0"
        }
      />
    </span>
  );
}

/**
 * Texto de contexto del enunciado: párrafos en serif, más sobrios que la pregunta. Las líneas con
 * formato propio (fuentes, títulos, listas) se dibujan aparte; ver LINEA_ESPECIAL.
 */
function Parrafos({ texto }: { texto: string }) {
  const clases = "font-serif text-[0.9375rem] leading-[1.6] text-foreground/85 sm:text-base";
  const lineas = texto.split("\n");
  if (!lineas.some((l) => LINEA_ESPECIAL.test(l))) {
    return (
      <p className={`whitespace-pre-line ${clases}`}>
        <Texto>{texto}</Texto>
      </p>
    );
  }
  type Bloque = { tipo: "p" | "r" | "c" | "l" | "m" | "t"; texto: string; espacio: boolean };
  const bloques: Bloque[] = [];
  let hueco = false;
  for (const l of lineas) {
    const m = LINEA_ESPECIAL.exec(l);
    const ult = bloques[bloques.length - 1];
    if (m && m[1] === "t" && ult?.tipo === "t") {
      ult.texto += `\n${m[2] ?? ""}`;
    } else if (m) {
      const cierraP = ult?.tipo === "p" && /\n\s*$/.test(ult.texto);
      bloques.push({
        tipo: m[1] as "r" | "c" | "l" | "m" | "t",
        texto: m[2] ?? "",
        espacio: hueco || cierraP,
      });
      hueco = false;
    } else if (l.trim() === "" && (!ult || ult.tipo !== "p")) {
      hueco = true;
    } else if (ult?.tipo === "p") {
      ult.texto += `\n${l}`;
    } else {
      bloques.push({ tipo: "p", texto: l, espacio: hueco });
      hueco = false;
    }
  }
  return (
    <div className={`flex flex-col gap-2 ${clases}`}>
      {bloques
        .filter((b) => b.texto.trim() !== "")
        .map((b, k) => {
          const sep = k > 0 && b.espacio ? "mt-2 " : "";
          if (b.tipo === "t") {
            const filas = b.texto.split("\n").map((f) => f.split(" | "));
            // La fila de encabezado se marca con «#» al comienzo de su primera celda.
            const conCabecera = (filas[0]?.[0] ?? "").startsWith("#");
            const cab = conCabecera
              ? (filas[0] ?? []).map((c, j) => (j === 0 ? c.replace(/^#\s*/, "") : c))
              : null;
            const cuerpo = conCabecera ? filas.slice(1) : filas;
            return (
              <div key={k} className={`${sep}overflow-x-auto`}>
                <table className="w-full border-collapse text-sm leading-snug">
                  {cab && (
                    <thead>
                      <tr>
                        {cab.map((c, j) => (
                          <th
                            key={j}
                            className={`border border-border bg-muted px-2 py-1.5 font-semibold ${j === 0 ? "text-left" : "text-right"}`}
                          >
                            <Texto>{c}</Texto>
                          </th>
                        ))}
                      </tr>
                    </thead>
                  )}
                  <tbody>
                    {cuerpo.map((f, i) => (
                      <tr key={i}>
                        {f.map((c, j) => (
                          <td
                            key={j}
                            className={`border border-border px-2 py-1.5 ${j === 0 ? "text-left" : "text-right tabular-nums"}`}
                          >
                            <Texto>{c}</Texto>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }
          return b.tipo === "p" ? (
            <p key={k} className={`${sep}whitespace-pre-line`}>
              <Texto>{b.texto.replace(/^\n+|\n+$/g, "")}</Texto>
            </p>
          ) : b.tipo === "r" ? (
            <p
              key={k}
              className={`${sep}text-right text-[0.8125rem] leading-snug text-foreground/70 sm:text-sm`}
            >
              <Texto>{b.texto}</Texto>
            </p>
          ) : b.tipo === "m" ? (
            <p key={k} className={`${sep}text-center`}>
              <Texto>{b.texto}</Texto>
            </p>
          ) : b.tipo === "c" ? (
            <p key={k} className={`${sep}text-center font-bold`}>
              <Texto>{b.texto}</Texto>
            </p>
          ) : (
            <p key={k} className={`${sep}flex gap-2 pl-4`}>
              <span aria-hidden="true">–</span>
              <span className="min-w-0 flex-1">
                <Texto>{b.texto}</Texto>
              </span>
            </p>
          );
        })}
    </div>
  );
}

export function ChipEje({ q }: { q: Pick<Pregunta, "id" | "a"> }) {
  const a = areaDe(q);
  if (!a) return null;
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
  const [verExplicacion, setVerExplicacion] = useState(true);
  const [ampliada, setAmpliada] = useState<{ src: string; alt: string } | null>(null);
  const respondida = elegida !== null;
  const corregida = revelar && respondida;
  const tieneTranscripcion = !!q.au?.length && /^\/ecep\/eb-(ingles|frances)/.test(q.au[0] ?? "");
  const { html: htmlCrudo, cargando } = useExplicacion(q, corregida);
  const katex = useKatex(tieneFormulas(htmlCrudo ?? ""));
  const html = !htmlCrudo
    ? htmlCrudo
    : katex
      ? htmlConFormulas(htmlCrudo, katex)
      : textoPlano(htmlCrudo);
  const esImagen = q.m === "i";
  const esHibrido = q.m === "h";
  const acerto = corregida && elegida === q.c;
  const partido = partirEnunciado(q.s ?? "");
  const reordenada = !esImagen && !esNatural(orden);
  const lugar = (k: number) => (orden && !esImagen ? (orden[k] ?? k) : k);
  const posCorrecta = reordenada && orden ? orden.indexOf(q.c) : q.c;

  useEffect(() => {
    setVerExplicacion(true);
  }, [q.id]);

  const figura = (src: string) => {
    const alt = esImagen
      ? `Pregunta ${q.n} de la prueba ${q.y}`
      : `Figura o tabla de la pregunta ${q.n} de la prueba ${q.y}`;
    return (
      <button
        key={src}
        type="button"
        onClick={() => setAmpliada({ src: conBase(src), alt })}
        aria-label="Ampliar imagen de la pregunta"
        className="group block w-full cursor-zoom-in lg:mx-auto lg:w-fit lg:max-w-full"
      >
        <ImagenPregunta src={conBase(src)} alt={alt} />
        <span className="mt-1.5 flex items-center justify-end gap-1.5 text-xs font-semibold text-muted-foreground group-hover:text-foreground">
          <Search className="h-3.5 w-3.5" aria-hidden="true" /> Toca para ampliar
        </span>
      </button>
    );
  };

  return (
    <article className="bg-background sm:overflow-hidden sm:rounded-lg sm:border sm:border-border sm:bg-card">
      <header className="flex flex-col gap-2.5 pb-1 sm:flex-row sm:items-start sm:gap-2 sm:px-5 sm:pt-3">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1 pt-1.5 sm:gap-x-4">
          {numero !== undefined && total !== undefined && (
            <span className="text-sm font-extrabold tabular-nums">
              {numero} <span className="font-medium text-muted-foreground">de {total}</span>
            </span>
          )}
          <ChipEje q={q} />
          <span className="whitespace-nowrap text-base font-bold text-foreground underline decoration-highlight decoration-2 underline-offset-4">
            ECEP {q.y}, pregunta {q.n}
          </span>
          {q.x && (
            <span className="rounded border border-warning px-1.5 py-0.5 text-[11px] font-semibold">
              No puntúa
            </span>
          )}
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:-mr-2 sm:gap-0">
          <ReportarPregunta
            pregunta={q}
            marco={elegida !== null && elegida >= 0 ? (LETRAS[elegida] ?? "") : ""}
          />
          {onMarcar && (
            <button
              type="button"
              onClick={onMarcar}
              aria-pressed={marcada}
              aria-label={marcada ? "Quitar de guardadas" : "Guardar para repasar"}
              className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors ${
                marcada
                  ? "bg-highlight-soft text-highlight"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              <Bookmark
                className="h-4 w-4"
                fill={marcada ? "currentColor" : "none"}
                aria-hidden="true"
              />
              {marcada ? "Guardada" : "Guardar"}
            </button>
          )}
        </div>
      </header>

      <div className="space-y-4 pt-2 sm:p-5 sm:pt-2">
        {q.au && q.au.length > 0 && (
          <div className="space-y-2 rounded border border-border bg-muted/40 p-3">
            <p className="text-sm font-semibold">Escucha el audio antes de responder</p>
            {q.au.map((src) => (
              <audio key={src} controls preload="none" src={conBase(src)} className="w-full">
                Tu navegador no puede reproducir este audio.
              </audio>
            ))}
            {corregida && tieneTranscripcion && q.au.map((src) => <Transcripcion key={"t" + src} src={src} />)}
          </div>
        )}
        {esImagen ? (
          <div className="space-y-3">{q.img.map(figura)}</div>
        ) : (
          <div className="space-y-4">
            {esHibrido && q.pre && <Parrafos texto={q.pre} />}
            {esHibrido && q.ie && q.ie.length > 0 && (
              <div className="space-y-3">{q.ie.map(figura)}</div>
            )}
            {partido.contexto && <Parrafos texto={partido.contexto} />}
            <p className="whitespace-pre-line border-l-4 border-foreground pl-3 font-serif text-lg font-semibold leading-snug sm:text-xl">
              <Texto>{partido.pregunta}</Texto>
            </p>
            {partido.notas && <Parrafos texto={partido.notas} />}
          </div>
        )}

        <div
          role="radiogroup"
          aria-label="Alternativas"
          className={esImagen ? "grid grid-cols-2 gap-2 sm:grid-cols-4" : "grid gap-2"}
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
              ok: "border-success bg-mint",
              mal: "border-destructive/50 bg-rose anim-sacudir",
              sel: "border-highlight bg-highlight-soft",
              neutro: "border-border bg-card hover:border-highlight/60",
            }[estado];
            const burbuja = {
              ok: "border-success bg-success text-success-foreground anim-llenar",
              mal: "border-destructive bg-destructive text-destructive-foreground",
              sel: "border-highlight bg-highlight text-highlight-foreground",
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
                className={`flex min-h-12 items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm leading-5 transition-colors active:scale-[0.99] disabled:cursor-default ${clases} ${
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
                {!esImagen && (
                  <span className="min-w-0 flex-1 whitespace-pre-line">
                    <Texto>{q.o?.[i]}</Texto>
                  </span>
                )}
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
            className={`border-l-[3px] pl-4 ${acerto ? "border-success" : "border-destructive"}`}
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
