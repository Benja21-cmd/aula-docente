import { useRouterState } from "@tanstack/react-router";
import { Check, ChevronDown, Loader2, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { LogoCompleto } from "@/components/Logo";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useHidratado } from "@/hooks/use-hidratado";
import {
  CAMPANA_EXPERIENCIA,
  CAMPANA_MENSAJE,
  claveExperiencia,
  claveMensaje,
  hayModalAbierto,
  useHayModalPrioritario,
  useMarca,
  useRegistrarModal,
} from "@/lib/anuncios";
import { useSinEleccion } from "@/lib/especialidad";
import {
  CONFIG_EXPERIENCIA,
  PREGUNTAS,
  RESPUESTAS_VACIAS,
  REFUERZOS,
  anotarExperiencia,
  debeInvitarExperiencia,
  enviarExperiencia,
  hayRespuesta,
  type Pregunta,
  type Respuestas,
  type Valor,
} from "@/lib/experienciaEcep";
import { useEnExamen } from "@/lib/modoExamen";
import { useRegistroAbierto } from "@/lib/registro";
import { evento } from "@/lib/analitica";

type Fase = "invita" | "preguntas" | "gracias";

const BOTON_PRIMARIO =
  "inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#0033A0] px-6 text-base font-bold text-white transition-colors hover:bg-[#002a85] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight disabled:cursor-not-allowed disabled:opacity-40 sm:h-11 sm:text-sm";
const BOTON_SECUNDARIO =
  "inline-flex h-12 items-center justify-center rounded-xl border border-border bg-card px-5 text-base font-semibold text-foreground transition-colors hover:border-foreground/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight sm:h-11 sm:text-sm";

/**
 * Invitación y encuesta breve «Tu experiencia en la ECEP 2026». Se ofrece apenas la persona cierra el
 * mensaje institucional (nunca encima de él), nunca durante un ensayo o una práctica ni encima de otra
 * ventana, y como máximo una vez: «Ahora no», «No la rendí», la X o Escape la cierran para siempre en este navegador.
 * Todo lo que se pregunta es opcional. Se activa y se retira desde `CAMPANA_EXPERIENCIA`.
 */
export function EncuestaEcep() {
  const hidratado = useHidratado();
  const sinEleccion = useSinEleccion();
  const enExamen = useEnExamen();
  const registroAbierto = useRegistroAbierto();
  const otraVentana = useHayModalPrioritario();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Se leen para que el componente se entere cuando cambian (p. ej. se respondió en otra pestaña).
  useMarca(claveExperiencia(CAMPANA_EXPERIENCIA));
  useMarca(claveMensaje(CAMPANA_MENSAJE));

  const [abierta, setAbierta] = useState(false);
  const [fase, setFase] = useState<Fase>("invita");
  const yaSalio = useRef(false);

  const seguro =
    hidratado &&
    !sinEleccion &&
    !enExamen &&
    !registroAbierto &&
    !otraVentana &&
    !pathname.startsWith("/practicar") &&
    !pathname.startsWith("/ensayo");
  const toca = seguro && debeInvitarExperiencia();

  useEffect(() => {
    if (!toca || yaSalio.current) return;
    // Corta pausa tras cerrar el mensaje institucional: se siente como un paso siguiente, no apilado.
    const t = window.setTimeout(() => {
      if (hayModalAbierto()) return;
      yaSalio.current = true;
      evento("experiencia_ecep_mostrada", {});
      setAbierta(true);
    }, 700);
    return () => window.clearTimeout(t);
  }, [toca]);

  useRegistrarModal(abierta);

  function cerrar(descartar: boolean) {
    // Cerrar de cualquier forma antes de enviar vale como «ahora no»: no se vuelve a abrir sola.
    if (descartar && fase !== "gracias") anotarExperiencia("ahora_no");
    setAbierta(false);
  }

  return (
    <Dialog open={abierta} onOpenChange={(o) => !o && cerrar(true)}>
      <DialogContent
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          (e.currentTarget as HTMLElement).focus({ preventScroll: true });
        }}
        overlayClassName="bg-[#142344]/[0.55]"
        className="flex max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] max-w-[26rem] flex-col gap-0 overflow-hidden rounded-[22px] border-0 bg-card p-0 shadow-2xl outline-none focus:outline-none sm:w-full sm:max-w-[40rem] sm:rounded-[24px] [&>button.absolute]:hidden"
      >
        <header className="relative flex shrink-0 items-center justify-center bg-card pb-3 pt-4">
          <LogoCompleto alto={30} />
          <DialogClose
            aria-label="Cerrar encuesta"
            className="absolute right-2.5 top-2.5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-muted text-foreground/70 transition-colors hover:bg-muted/70 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight sm:h-10 sm:w-10"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </DialogClose>
        </header>

        {fase === "gracias" ? (
          <Gracias alContinuar={() => cerrar(false)} />
        ) : (
          <>
            <div className="relative shrink-0 bg-gradient-to-br from-[#142344] to-[#0033A0] px-5 pb-4 pt-5 text-center sm:px-8">
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-3 h-1 w-12 -translate-x-1/2 rounded-full bg-[#F2A900]"
              />
              <DialogTitle className="text-balance font-sans text-2xl font-extrabold leading-tight tracking-[-0.01em] text-white sm:text-[1.75rem]">
                Tu experiencia en la <span className="text-[#F2A900]">ECEP 2026</span>
              </DialogTitle>
              <DialogDescription className="mt-1.5 text-sm text-white/85">
                Queremos escucharte para seguir mejorando.
              </DialogDescription>
              <p className="mt-1 text-xs text-white/70">
                Participación voluntaria · Menos de un minuto
              </p>
            </div>
            {fase === "invita" ? (
              <Invitacion
                alParticipar={() => setFase("preguntas")}
                alNoRindio={() => {
                  anotarExperiencia("no_rindio");
                  setAbierta(false);
                }}
                alAhoraNo={() => cerrar(true)}
              />
            ) : (
              <Preguntas
                alEnviada={() => {
                  anotarExperiencia("respondida");
                  setFase("gracias");
                }}
                alAhoraNo={() => cerrar(true)}
              />
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Invitacion({
  alParticipar,
  alNoRindio,
  alAhoraNo,
}: {
  alParticipar: () => void;
  alNoRindio: () => void;
  alAhoraNo: () => void;
}) {
  return (
    <div className="px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 sm:px-8 sm:pb-7">
      <p className="text-center text-xl font-extrabold leading-snug text-foreground">
        ¿Rendiste la ECEP 2026?
      </p>
      <div className="mt-5 flex flex-col gap-2.5">
        <button type="button" onClick={alParticipar} className={BOTON_PRIMARIO}>
          Sí, participar
        </button>
        <button type="button" onClick={alNoRindio} className={BOTON_SECUNDARIO}>
          No la rendí
        </button>
        <button
          type="button"
          onClick={alAhoraNo}
          className="inline-flex h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold text-foreground/75 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
        >
          Ahora no
        </button>
      </div>
    </div>
  );
}

function Preguntas({ alEnviada, alAhoraNo }: { alEnviada: () => void; alAhoraNo: () => void }) {
  const idComentario = useId();
  const idEnvio = useRef(
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`,
  );
  const [r, setR] = useState<Respuestas>(RESPUESTAS_VACIAS);
  const [mas, setMas] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(false);
  const [trampa, setTrampa] = useState("");
  const enCurso = useRef(false);

  const poner = (id: Pregunta["id"], v: Valor) => setR((a) => ({ ...a, [id]: v }));
  const alternar = (codigo: string) =>
    setR((a) => ({
      ...a,
      q4: a.q4.includes(codigo) ? a.q4.filter((c) => c !== codigo) : [...a.q4, codigo],
    }));

  async function enviar() {
    // Doble clic y reintentos no crean envíos repetidos: hay uno a la vez y el mismo identificador.
    if (enCurso.current || !hayRespuesta(r)) return;
    enCurso.current = true;
    setEnviando(true);
    setError(false);
    // Un robot que llena el campo escondido recibe el mismo agradecimiento, pero no se envía nada.
    const ok = trampa ? true : await enviarExperiencia(r, idEnvio.current);
    enCurso.current = false;
    setEnviando(false);
    if (ok) alEnviada();
    else setError(true);
  }

  return (
    <form
      className="flex min-h-0 flex-1 flex-col"
      onSubmit={(e) => {
        e.preventDefault();
        void enviar();
      }}
    >
      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-4 sm:px-8 sm:py-5">
        <p className="text-sm leading-6 text-muted-foreground">
          Nos interesa tu percepción, no tu resultado oficial. Puedes omitir cualquier pregunta.
        </p>

        {PREGUNTAS.map((p) => (
          <Escala key={p.id} pregunta={p} valor={r[p.id]} alElegir={(v) => poner(p.id, v)} />
        ))}

        <div>
          <button
            type="button"
            aria-expanded={mas}
            onClick={() => setMas((m) => !m)}
            className="inline-flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 text-left text-sm font-semibold hover:border-foreground/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
          >
            <span>
              Cuéntanos qué reforzar o déjanos un comentario{" "}
              <span className="font-normal text-muted-foreground">(opcional)</span>
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 transition-transform ${mas ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>

          {mas && (
            <div className="mt-4 space-y-5">
              <fieldset>
                <legend className="text-sm font-bold">
                  ¿Qué te gustaría que reforzáramos en la plataforma?
                </legend>
                <p className="mt-0.5 text-xs text-muted-foreground">Puedes elegir varias opciones.</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {REFUERZOS.map((o) => {
                    const on = r.q4.includes(o.codigo);
                    return (
                      <button
                        key={o.codigo}
                        type="button"
                        role="checkbox"
                        aria-checked={on}
                        onClick={() => alternar(o.codigo)}
                        className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl border px-3.5 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight ${
                          on
                            ? "border-[#0033A0] bg-[#0033A0] text-white"
                            : "border-border bg-card text-foreground hover:border-foreground/40"
                        }`}
                      >
                        {on && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                        {o.texto}
                      </button>
                    );
                  })}
                </div>
                {r.q4.includes("otra") && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    Puedes detallar tu sugerencia en el comentario de más abajo.
                  </p>
                )}
              </fieldset>

              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <label className="text-sm font-bold" htmlFor={idComentario}>
                    ¿Qué más te gustaría contarnos o qué podríamos mejorar?
                  </label>
                </div>
                <textarea
                  id={idComentario}
                  rows={3}
                  maxLength={CONFIG_EXPERIENCIA.maxComentario}
                  value={r.q5}
                  onChange={(e) => setR((a) => ({ ...a, q5: e.target.value }))}
                  placeholder="Escribe aquí tu comentario o sugerencia…"
                  className="mt-2 w-full resize-y rounded-xl border border-input bg-card px-3.5 py-2.5 text-base text-foreground outline-hidden placeholder:text-muted-foreground focus-visible:border-highlight focus-visible:ring-2 focus-visible:ring-highlight/30"
                />
                <div className="mt-1 flex items-start justify-between gap-3 text-xs text-muted-foreground">
                  <span>
                    No incluyas datos personales ni información que permita identificarte o a otras
                    personas.
                  </span>
                  <span className="shrink-0 tabular-nums">
                    {r.q5.length}/{CONFIG_EXPERIENCIA.maxComentario}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Campo escondido para robots: una persona nunca lo ve ni lo llena. */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={trampa}
          onChange={(e) => setTrampa(e.target.value)}
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />

        {error && (
          <p role="alert" className="rounded-xl bg-destructive/10 px-3.5 py-2.5 text-sm font-semibold text-destructive">
            No pudimos enviar tus respuestas. Revisa tu conexión y vuelve a intentarlo; no
            perdiste lo que marcaste.
          </p>
        )}
      </div>

      <div className="flex shrink-0 flex-col-reverse gap-2.5 border-t border-border bg-card px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:flex-row sm:justify-end sm:px-8 sm:pb-5">
        <button type="button" onClick={alAhoraNo} className={BOTON_SECUNDARIO}>
          Ahora no
        </button>
        <button type="submit" disabled={enviando || !hayRespuesta(r)} className={BOTON_PRIMARIO}>
          {enviando && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          Enviar respuestas
        </button>
      </div>
    </form>
  );
}

function Escala({
  pregunta,
  valor,
  alElegir,
}: {
  pregunta: Pregunta;
  valor: Valor;
  alElegir: (v: Valor) => void;
}) {
  const id = useId();
  const botones = useRef<(HTMLButtonElement | null)[]>([]);
  const numero = typeof valor === "number" ? valor : null;
  const especial = valor === pregunta.especial.valor;
  // Volver a pulsar lo elegido lo quita: omitir sigue siendo posible.
  const elegir = (v: Valor) => alElegir(valor === v ? null : v);

  function teclas(e: React.KeyboardEvent) {
    const paso =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? -1
          : 0;
    if (!paso) return;
    e.preventDefault();
    const n = Math.min(5, Math.max(1, (numero ?? (paso > 0 ? 0 : 6)) + paso));
    alElegir(n);
    botones.current[n - 1]?.focus();
  }

  return (
    <div role="radiogroup" aria-labelledby={id} onKeyDown={teclas}>
      <p id={id} className="text-[0.9375rem] font-bold leading-snug sm:text-base">
        {pregunta.texto}
      </p>
      <div className="mt-2.5 grid grid-cols-5 gap-1.5 sm:gap-2">
        {pregunta.etiquetas.map((etiqueta, i) => {
          const n = i + 1;
          const on = numero === n;
          return (
            <button
              key={n}
              ref={(el) => {
                botones.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={on}
              aria-label={`${n}: ${etiqueta}`}
              tabIndex={on || (numero === null && n === 1) ? 0 : -1}
              onClick={() => elegir(n)}
              className={`h-11 rounded-xl border text-base font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight ${
                on
                  ? "border-[#0033A0] bg-[#0033A0] text-white"
                  : "border-border bg-card text-foreground hover:border-foreground/40"
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-1.5 min-h-5 text-xs leading-5 text-muted-foreground">
        {numero !== null ? (
          <strong className="font-bold text-foreground">
            {numero} · {pregunta.etiquetas[numero - 1]}
          </strong>
        ) : especial ? (
          <strong className="font-bold text-foreground">{pregunta.especial.texto}</strong>
        ) : (
          <>
            1 = {pregunta.etiquetas[0]} · 5 = {pregunta.etiquetas[4]}
          </>
        )}
      </p>
      <button
        type="button"
        role="radio"
        aria-checked={especial}
        onClick={() => elegir(pregunta.especial.valor)}
        className={`mt-1 inline-flex min-h-11 items-center rounded-xl border px-3.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight ${
          especial
            ? "border-[#0033A0] bg-[#0033A0] text-white"
            : "border-dashed border-border bg-card text-foreground/80 hover:border-foreground/40"
        }`}
      >
        {pregunta.especial.texto}
      </button>
    </div>
  );
}

function Gracias({ alContinuar }: { alContinuar: () => void }) {
  return (
    <div className="px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 text-center sm:px-8 sm:pb-7">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-mint-ink">
        <Check className="h-7 w-7" aria-hidden="true" />
      </span>
      <DialogTitle className="mt-4 text-xl font-extrabold leading-tight sm:text-2xl">
        Gracias por compartir tu experiencia.
      </DialogTitle>
      <DialogDescription className="mt-2 text-sm leading-6 text-muted-foreground">
        Tu opinión nos ayuda a orientar las mejoras de DeProfe!
      </DialogDescription>
      <button type="button" onClick={alContinuar} className={`${BOTON_PRIMARIO} mt-6 w-full`}>
        Continuar
      </button>
    </div>
  );
}
