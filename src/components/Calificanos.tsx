import { Check, Loader2, Send, Star, Trophy } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { LogoCompleto } from "@/components/Logo";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  CONFIG_ENCUESTA,
  ETIQUETAS_ESTRELLAS,
  calificacionValida,
  debeInvitar,
  invitacionMostrada,
  posponerEncuesta,
  responderEncuesta,
  useEstadoEncuesta,
} from "@/lib/calificacion";
import { useHayModalPrioritario, useRegistrarModal } from "@/lib/anuncios";
import { useContactoConocido } from "@/lib/reportes";

interface Props {
  /** Fechas de los ensayos terminados y guardados (de todas las especialidades). */
  fechas: number[];
  especialidad: string;
  /** Verdadero cuando se está mostrando el resultado de un ensayo recién terminado. */
  listo: boolean;
}

/**
 * Encuesta de satisfacción. Se abre solo en la pantalla de resultados de un ensayo nuevo, unos
 * segundos después de mostrarse, y solo si toca según CONFIG_ENCUESTA (ver lib/calificacion.ts).
 * Cerrarla, pulsar Escape o «Ahora no» cuentan como postergarla.
 */
export function Calificanos({ fechas, especialidad, listo }: Props) {
  const estado = useEstadoEncuesta();
  const [abierto, setAbierto] = useState(false);
  const respondida = useRef(false);
  const intentado = useRef(false);
  const otraVentana = useHayModalPrioritario();
  const toca = debeInvitar(fechas, estado, Date.now());

  // Si hay un mensaje o una encuesta abiertos, espera: no se apilan ventanas.
  useRegistrarModal(abierto);

  useEffect(() => {
    if (!listo || !toca || otraVentana || intentado.current) return;
    const t = window.setTimeout(() => {
      intentado.current = true;
      invitacionMostrada();
      setAbierto(true);
    }, CONFIG_ENCUESTA.esperaMs);
    return () => window.clearTimeout(t);
  }, [listo, toca, otraVentana]);

  function cerrar() {
    if (!respondida.current) posponerEncuesta();
    setAbierto(false);
  }

  return (
    <Dialog open={abierto} onOpenChange={(o) => !o && cerrar()}>
      <DialogContent
        onOpenAutoFocus={(e) => {
          // Que no arranque con la primera estrella enfocada: se vería como una nota ya elegida.
          e.preventDefault();
          (e.currentTarget as HTMLElement).focus();
        }}
        overlayClassName="bg-[#142344]/[0.47] backdrop-blur-[1px]"
        className="outline-none focus:outline-none focus-visible:outline-none max-h-[calc(100dvh-32px)] w-[92vw] max-w-[440px] gap-0 overflow-y-auto rounded-[20px] border-0 bg-card p-0 shadow-xl sm:max-w-[440px] sm:rounded-[20px]"
      >
        {abierto && (
          <Formulario
            ensayos={fechas.length}
            especialidad={especialidad}
            primera={estado.ultima === null}
            alResponder={() => {
              respondida.current = true;
            }}
            alCerrar={cerrar}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

function textoHito(ensayos: number, primera: boolean) {
  if (!primera) return "Gracias por seguir practicando";
  if (ensayos >= 30) return "30 o más ensayos completados";
  return `${ensayos} ${ensayos === 1 ? "ensayo completado" : "ensayos completados"}`;
}

function Formulario({
  ensayos,
  especialidad,
  primera,
  alResponder,
  alCerrar,
}: {
  ensayos: number;
  especialidad: string;
  primera: boolean;
  alResponder: () => void;
  alCerrar: () => void;
}) {
  const id = useId();
  const conocido = useContactoConocido();
  const [estrellas, setEstrellas] = useState(0);
  const [sobre, setSobre] = useState(0);
  const [comentario, setComentario] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(false);
  const [gracias, setGracias] = useState(false);
  const [trampa, setTrampa] = useState("");
  const botones = useRef<(HTMLButtonElement | null)[]>([]);
  const vista = sobre || estrellas;

  async function enviar() {
    if (!calificacionValida(estrellas) || enviando) return;
    setEnviando(true);
    setError(false);
    // Un robot que llena el campo escondido recibe el mismo agradecimiento, pero no se envía nada.
    const ok = trampa
      ? true
      : await responderEncuesta({
          estrellas,
          comentario,
          especialidad,
          ensayos,
          nombre: conocido?.nombre ?? "",
          contacto: conocido?.contacto ?? "",
        });
    setEnviando(false);
    if (ok) {
      alResponder();
      setGracias(true);
    } else {
      setError(true);
    }
  }

  function teclas(e: React.KeyboardEvent) {
    const paso =
      e.key === "ArrowRight" || e.key === "ArrowUp"
        ? 1
        : e.key === "ArrowLeft" || e.key === "ArrowDown"
          ? -1
          : 0;
    if (!paso) return;
    e.preventDefault();
    const n = Math.min(5, Math.max(1, (estrellas || (paso > 0 ? 0 : 6)) + paso));
    setEstrellas(n);
    botones.current[n - 1]?.focus();
  }

  if (gracias) {
    return (
      <div className="space-y-3.5 p-6 text-center">
        <div className="flex justify-center">
          <LogoCompleto alto={28} />
        </div>
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-mint-ink">
          <Check className="h-7 w-7" aria-hidden="true" />
        </span>
        <DialogTitle className="text-xl leading-tight sm:text-2xl">¡Gracias, profe!</DialogTitle>
        <DialogDescription className="text-sm leading-6 text-muted-foreground">
          Con tu opinión, seguimos mejorando DeProfe! para toda nuestra comunidad docente.
        </DialogDescription>
        <p className="rounded-xl bg-highlight-soft px-3.5 py-2.5 text-sm font-bold text-highlight">
          No olvides recomendar DeProfe! a tus colegas
        </p>
        <button
          type="button"
          onClick={alCerrar}
          className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-highlight px-5 text-[15px] font-bold text-highlight-foreground transition-colors hover:bg-highlight/90"
        >
          Seguir practicando
        </button>
      </div>
    );
  }

  return (
    <form
      className="space-y-3.5 p-5 sm:p-6"
      onSubmit={(e) => {
        e.preventDefault();
        void enviar();
      }}
    >
      <div className="flex justify-center pt-1">
        <LogoCompleto alto={28} />
      </div>

      <div className="flex items-center gap-3 rounded-xl bg-highlight-soft px-3 py-2.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-highlight">
          <Trophy className="h-5 w-5 text-ambar" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-highlight">¡Vas por buen camino!</p>
          <p className="text-[15px] font-extrabold leading-tight">{textoHito(ensayos, primera)}</p>
        </div>
        <Check className="h-5 w-5 shrink-0 text-highlight" aria-hidden="true" />
      </div>

      <div className="text-center">
        <DialogTitle className="text-xl leading-tight sm:text-2xl">
          ¿Cómo ha sido tu experiencia?
        </DialogTitle>
        <DialogDescription className="mt-1.5 text-[13px] leading-5 text-muted-foreground">
          Tu opinión nos ayuda a construir una mejor plataforma para todos los docentes.
        </DialogDescription>
      </div>

      <div>
        <div
          role="radiogroup"
          aria-label="Valoración de 1 a 5 estrellas"
          className="flex items-center justify-center gap-1"
          onMouseLeave={() => setSobre(0)}
          onKeyDown={teclas}
        >
          {ETIQUETAS_ESTRELLAS.map((etiqueta, i) => {
            const n = i + 1;
            return (
              <button
                key={n}
                ref={(el) => {
                  botones.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={estrellas === n}
                aria-label={`${n} ${n === 1 ? "estrella" : "estrellas"}: ${etiqueta}`}
                tabIndex={estrellas === n || (!estrellas && n === 1) ? 0 : -1}
                onClick={() => setEstrellas(n)}
                onMouseEnter={() => setSobre(n)}
                className="flex h-11 min-w-11 flex-1 items-center justify-center rounded-xl transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight sm:max-w-14"
              >
                <Star
                  className={`h-8 w-8 ${
                    n <= vista ? "fill-ambar text-ambar" : "text-muted-foreground/45"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
        <div className="mt-0.5 grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-[11px] text-muted-foreground">
          <span>Muy insatisfecho</span>
          <span aria-live="polite" className="min-h-6">
            {estrellas ? (
              <span className="rounded-full bg-highlight-soft px-3 py-1 text-xs font-bold text-highlight">
                {ETIQUETAS_ESTRELLAS[estrellas - 1]}
              </span>
            ) : null}
          </span>
          <span className="text-right">Muy satisfecho</span>
        </div>
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-3">
          <label className="text-sm font-bold" htmlFor={`${id}-comentario`}>
            Comentarios o sugerencias
          </label>
          <span className="text-xs text-muted-foreground">Opcional</span>
        </div>
        <textarea
          id={`${id}-comentario`}
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          maxLength={CONFIG_ENCUESTA.maxComentario}
          rows={2}
          placeholder={"¿Qué te ha gustado?\n¿Qué podríamos mejorar?"}
          className="mt-1.5 min-h-[64px] w-full resize-y rounded-xl border border-input bg-card px-3.5 py-3 text-sm outline-none focus-visible:border-highlight focus-visible:ring-2 focus-visible:ring-highlight/30"
        />
        <span className="mt-1 block text-right text-xs tabular-nums text-muted-foreground">
          {comentario.length}/{CONFIG_ENCUESTA.maxComentario}
        </span>
      </div>

      <input
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={trampa}
        onChange={(e) => setTrampa(e.target.value)}
        name="sitio"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-destructive/10 px-3.5 py-2.5 text-sm font-semibold text-destructive"
        >
          No pudimos guardar tu opinión. Inténtalo nuevamente.
        </p>
      )}

      <div className="space-y-1">
        <button
          type="submit"
          disabled={!calificacionValida(estrellas) || enviando}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-highlight px-5 text-[15px] font-bold text-highlight-foreground transition-colors hover:bg-highlight/90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {enviando ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Enviando…
            </>
          ) : (
            <>
              Enviar mi opinión <Send className="h-5 w-5" aria-hidden="true" />
            </>
          )}
        </button>
        <button
          type="button"
          onClick={alCerrar}
          disabled={enviando}
          className="block h-10 w-full text-[13px] font-semibold text-muted-foreground hover:text-foreground"
        >
          Ahora no, gracias
        </button>
      </div>
    </form>
  );
}
