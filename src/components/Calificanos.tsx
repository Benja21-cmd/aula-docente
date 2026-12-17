import { Check, Send, Star, Trophy } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { LogoCompleto } from "@/components/Logo";
import { boton, HOJA } from "@/components/estilosRegistro";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  ETIQUETAS_ESTRELLAS,
  MAX_TEXTO,
  calificacionValida,
  calificar,
  debeCalificar,
  posponerCalificacion,
  useCalificacion,
  type Calificacion,
} from "@/lib/calificacion";
import { hoyLocal } from "@/lib/registro";
import { useContactoConocido } from "@/lib/reportes";

const AREA =
  "mt-2 w-full resize-none rounded-xl border border-input bg-card px-3.5 py-3 text-sm outline-none focus-visible:border-highlight focus-visible:ring-2 focus-visible:ring-highlight/30";

interface Props {
  /** Ensayos que lleva la persona (de todas las especialidades). */
  ensayos: number;
  especialidad: string;
  /** Se abre solo cuando ya puede verse (por ejemplo, al terminar de mostrar los resultados). */
  listo: boolean;
}

/** «Califícanos»: se abre una vez por persona después de su tercer ensayo, en la pantalla de resultados. */
export function Calificanos({ ensayos, especialidad, listo }: Props) {
  const estado = useCalificacion();
  const [abierto, setAbierto] = useState(false);
  const intentado = useRef(false);
  const toca = debeCalificar(ensayos, estado, hoyLocal());

  useEffect(() => {
    if (!listo || !toca || intentado.current) return;
    intentado.current = true;
    const t = window.setTimeout(() => setAbierto(true), 1500);
    return () => window.clearTimeout(t);
  }, [listo, toca]);

  function cerrar(posponer: boolean) {
    if (posponer) posponerCalificacion(hoyLocal());
    setAbierto(false);
  }

  return (
    <Dialog open={abierto} onOpenChange={(o) => !o && cerrar(!estado.calificacion)}>
      <DialogContent className={HOJA}>
        {abierto && <Formulario ensayos={ensayos} especialidad={especialidad} alCerrar={cerrar} />}
      </DialogContent>
    </Dialog>
  );
}

function Contador({ n }: { n: number }) {
  return (
    <span className="mt-1 block text-right text-xs tabular-nums text-muted-foreground">
      {n}/{MAX_TEXTO}
    </span>
  );
}

function Formulario({
  ensayos,
  especialidad,
  alCerrar,
}: {
  ensayos: number;
  especialidad: string;
  alCerrar: (posponer: boolean) => void;
}) {
  const id = useId();
  const conocido = useContactoConocido();
  const [estrellas, setEstrellas] = useState(0);
  const [sobre, setSobre] = useState(0);
  const [comentario, setComentario] = useState("");
  const [mejora, setMejora] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [listo, setListo] = useState<Calificacion | null>(null);
  const [trampa, setTrampa] = useState("");
  const vista = sobre || estrellas;

  async function enviar() {
    if (!calificacionValida(estrellas)) return;
    setEnviando(true);
    if (!trampa) {
      setListo(
        await calificar({
          estrellas,
          comentario,
          mejora,
          especialidad,
          ensayos,
          nombre: conocido?.nombre ?? "",
          contacto: conocido?.contacto ?? "",
        }),
      );
    }
    setEnviando(false);
  }

  if (listo) {
    return (
      <div className="space-y-4 p-6 text-center sm:p-8">
        <DialogTitle className="sr-only">Gracias por calificarnos</DialogTitle>
        <DialogDescription className="sr-only">Tu opinión nos ayuda a mejorar.</DialogDescription>
        <LogoCompleto alto={36} className="mx-auto" />
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-mint-ink">
          <Check className="h-7 w-7" aria-hidden="true" />
        </span>
        <h2 className="text-2xl leading-tight">¡Gracias por tu opinión!</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          {listo.enviado
            ? "La leeremos con atención: nos ayuda a mejorar DeProfe! para ti y para quienes preparan la ECEP."
            : "No pudimos enviarla ahora. Quedó guardada y la intentamos de nuevo solo cuando abras el sitio."}
        </p>
        <button type="button" className={`${boton} w-full`} onClick={() => alCerrar(false)}>
          Seguir practicando
        </button>
      </div>
    );
  }

  return (
    <form
      className="space-y-5 p-5 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        void enviar();
      }}
    >
      <LogoCompleto alto={36} className="mx-auto flex justify-center" />

      <div className="flex items-center gap-3.5 rounded-2xl bg-highlight-soft p-3.5">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-highlight text-highlight-foreground">
          <Trophy className="h-6 w-6" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-highlight">¡Vas por buen camino!</p>
          <p className="text-lg font-extrabold leading-tight">{ensayos} ensayos completados</p>
        </div>
        <Check className="h-5 w-5 shrink-0 text-highlight" aria-hidden="true" />
      </div>

      <div className="text-center">
        <DialogTitle className="text-2xl leading-tight sm:text-3xl">
          ¿Cómo ha sido tu experiencia?
        </DialogTitle>
        <DialogDescription className="mt-2 text-sm leading-6 text-muted-foreground">
          Tu opinión nos ayuda a construir una mejor plataforma para todos los docentes.
        </DialogDescription>
      </div>

      <fieldset>
        <legend className="sr-only">Calificación de 1 a 5 estrellas</legend>
        <div
          role="radiogroup"
          aria-label="Calificación de 1 a 5 estrellas"
          className="flex items-center justify-center gap-2"
          onMouseLeave={() => setSobre(0)}
        >
          {ETIQUETAS_ESTRELLAS.map((etiqueta, i) => {
            const n = i + 1;
            const activa = n <= vista;
            return (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={estrellas === n}
                aria-label={`${n} ${n === 1 ? "estrella" : "estrellas"}: ${etiqueta}`}
                onClick={() => setEstrellas(n)}
                onMouseEnter={() => setSobre(n)}
                onFocus={() => setSobre(n)}
                onBlur={() => setSobre(0)}
                className="rounded-lg p-0.5 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
              >
                <Star
                  className={`h-11 w-11 sm:h-12 sm:w-12 ${
                    activa ? "fill-ambar text-ambar" : "text-border"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
        <div className="mt-2 flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>Muy insatisfecho</span>
          <span>Muy satisfecho</span>
        </div>
        <p className="mt-2 flex h-9 justify-center" aria-live="polite">
          {vista ? (
            <span className="rounded-full bg-highlight-soft px-4 py-1.5 text-sm font-bold text-highlight">
              {ETIQUETAS_ESTRELLAS[vista - 1]}
            </span>
          ) : null}
        </p>
      </fieldset>

      <div className="border-t border-border pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <label className="text-base font-bold" htmlFor={`${id}-comentario`}>
            ¿Qué te ha gustado?
          </label>
          <span className="text-sm text-muted-foreground">Opcional</span>
        </div>
        <textarea
          id={`${id}-comentario`}
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          maxLength={MAX_TEXTO}
          rows={2}
          placeholder="Cuéntanos qué te ha servido más de DeProfe!"
          className={AREA}
        />
        <Contador n={comentario.length} />
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-3">
          <label className="text-base font-bold" htmlFor={`${id}-mejora`}>
            ¿Qué podríamos mejorar?
          </label>
          <span className="text-sm text-muted-foreground">Opcional</span>
        </div>
        <textarea
          id={`${id}-mejora`}
          value={mejora}
          onChange={(e) => setMejora(e.target.value)}
          maxLength={MAX_TEXTO}
          rows={2}
          placeholder="Una función que te falte, algo que te cueste usar, una explicación poco clara…"
          className={AREA}
        />
        <Contador n={mejora.length} />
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

      <div className="space-y-2">
        <button
          type="submit"
          className={`${boton} h-14 w-full rounded-2xl text-base`}
          disabled={!calificacionValida(estrellas) || enviando}
        >
          Enviar mi opinión <Send className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => alCerrar(true)}
          className="block h-11 w-full text-base font-bold text-muted-foreground hover:text-foreground"
        >
          Ahora no, gracias
        </button>
      </div>
    </form>
  );
}
