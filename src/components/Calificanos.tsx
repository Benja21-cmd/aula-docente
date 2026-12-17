import { Check, Star } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { boton, botonSuave, HOJA } from "@/components/estilosRegistro";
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
  "mt-2 w-full resize-y rounded-xl border border-input bg-card px-3.5 py-3 text-sm outline-none focus-visible:border-highlight focus-visible:ring-2 focus-visible:ring-highlight/30";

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
      <div className="space-y-4 p-5 sm:p-7">
        <DialogTitle className="sr-only">Gracias por calificarnos</DialogTitle>
        <DialogDescription className="sr-only">Tu opinión nos ayuda a mejorar.</DialogDescription>
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mint text-mint-ink">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="text-2xl leading-tight">¡Gracias por tu opinión!</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          {listo.enviado
            ? "La leeremos con atención: nos ayuda a mejorar DeProfe! para ti y para quienes preparan la ECEP."
            : "No pudimos enviarla ahora. Quedó guardada y la intentamos de nuevo solo cuando abras el sitio."}
        </p>
        <button type="button" className={boton} onClick={() => alCerrar(false)}>
          Seguir practicando
        </button>
      </div>
    );
  }

  return (
    <form
      className="space-y-5 p-5 sm:p-7"
      onSubmit={(e) => {
        e.preventDefault();
        void enviar();
      }}
    >
      <div>
        <DialogTitle className="text-2xl leading-tight">Califícanos</DialogTitle>
        <DialogDescription className="mt-1 text-sm leading-6 text-muted-foreground">
          Ya llevas {ensayos} ensayos con DeProfe!. Cuéntanos cómo te ha ido: nos toma un minuto y
          nos ayuda a mejorar.
        </DialogDescription>
      </div>

      <fieldset>
        <legend className="text-sm font-semibold">¿Qué nota le pones a DeProfe!?</legend>
        <div
          role="radiogroup"
          aria-label="Calificación de 1 a 5 estrellas"
          className="mt-2 flex items-center gap-1.5"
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
                className="rounded-lg p-1 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
              >
                <Star
                  className={`h-10 w-10 sm:h-11 sm:w-11 ${
                    activa ? "fill-highlight text-highlight" : "text-border"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
        <p className="mt-1 h-5 text-sm font-bold text-highlight" aria-live="polite">
          {vista ? ETIQUETAS_ESTRELLAS[vista - 1] : ""}
        </p>
      </fieldset>

      <div>
        <label className="block text-sm font-semibold" htmlFor={`${id}-comentario`}>
          Déjanos un comentario{" "}
          <span className="font-normal text-muted-foreground">(opcional)</span>
        </label>
        <textarea
          id={`${id}-comentario`}
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          maxLength={MAX_TEXTO}
          rows={3}
          placeholder="¿Qué te ha parecido la plataforma? ¿Qué te ha servido más?"
          className={AREA}
        />
      </div>

      <div>
        <label className="block text-sm font-semibold" htmlFor={`${id}-mejora`}>
          ¿Qué mejorarías de nuestra página?{" "}
          <span className="font-normal text-muted-foreground">(opcional)</span>
        </label>
        <textarea
          id={`${id}-mejora`}
          value={mejora}
          onChange={(e) => setMejora(e.target.value)}
          maxLength={MAX_TEXTO}
          rows={3}
          placeholder="Una función que te falte, algo que te cueste usar, una explicación poco clara…"
          className={AREA}
        />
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

      <div className="flex flex-col gap-2 sm:flex-row-reverse">
        <button
          type="submit"
          className={boton}
          disabled={!calificacionValida(estrellas) || enviando}
        >
          Enviar calificación
        </button>
        <button type="button" className={botonSuave} onClick={() => alCerrar(true)}>
          Ahora no
        </button>
      </div>
    </form>
  );
}
