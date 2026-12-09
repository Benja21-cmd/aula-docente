import { Check, Flag } from "lucide-react";
import { useId, useState } from "react";
import { boton, botonSuave } from "@/components/estilosRegistro";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useEspecialidadActiva } from "@/lib/especialidad";
import { REGISTRO_URL } from "@/lib/registro";
import {
  MAX_COMENTARIO,
  MOTIVOS,
  reporteValido,
  reportar,
  yaReporto,
  type MotivoId,
} from "@/lib/reportes";

interface Props {
  pregunta: { id: string; y: number; n: number };
  /** Letra de la alternativa que marcó la persona (A a D), si ya respondió. */
  marco?: string;
}

/** Botón y ventana para avisarnos de una pregunta con errores. */
export function ReportarPregunta({ pregunta, marco = "" }: Props) {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        aria-label="Reportar pregunta"
        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
      >
        <Flag className="h-4 w-4" aria-hidden="true" />
        Reportar
      </button>
      <Dialog open={abierto} onOpenChange={setAbierto}>
        <DialogContent className="max-h-[92dvh] gap-0 overflow-y-auto border-0 bg-card p-0 shadow-none max-sm:bottom-0 max-sm:left-0 max-sm:top-auto max-sm:max-w-none max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-t-3xl sm:rounded-3xl">
          {abierto && (
            <Formulario pregunta={pregunta} marco={marco} alCerrar={() => setAbierto(false)} />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function Formulario({ pregunta, marco, alCerrar }: Props & { alCerrar: () => void }) {
  const especialidad = useEspecialidadActiva();
  const id = useId();
  const [motivo, setMotivo] = useState<MotivoId | null>(null);
  const [comentario, setComentario] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [listo, setListo] = useState<null | boolean>(null);
  const [trampa, setTrampa] = useState("");
  const previo = yaReporto(pregunta.id);
  const valido = reporteValido(motivo, comentario);

  async function enviar() {
    if (!motivo || !valido) return;
    setEnviando(true);
    if (!trampa) {
      const r = await reportar({
        pregunta: pregunta.id,
        anio: pregunta.y,
        numero: pregunta.n,
        motivo,
        comentario,
        marco: marco ?? "",
        especialidad,
      });
      setListo(r.enviado);
    } else {
      setListo(true);
    }
    setEnviando(false);
  }

  if (listo !== null) {
    return (
      <div className="space-y-4 p-5 sm:p-7">
        <DialogTitle className="sr-only">Reporte enviado</DialogTitle>
        <DialogDescription className="sr-only">Gracias por avisarnos.</DialogDescription>
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mint text-mint-ink">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="text-2xl leading-tight">Gracias por avisarnos</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          {REGISTRO_URL
            ? "Revisaremos la pregunta y la corregiremos si hace falta."
            : "Vista previa: el reporte quedó guardado en este dispositivo y no se envió a nadie."}
        </p>
        <button type="button" className={boton} onClick={alCerrar}>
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
        <DialogTitle className="text-2xl leading-tight">Reportar esta pregunta</DialogTitle>
        <DialogDescription className="mt-1 text-sm text-muted-foreground">
          Prueba {pregunta.y}, pregunta {pregunta.n}
        </DialogDescription>
      </div>

      <p className="rounded-xl bg-highlight-soft px-4 py-3 text-sm leading-6">
        Úsalo para avisarnos si una pregunta tiene faltas de ortografía, está mal redactada, la
        respuesta correcta no es la que dice, se ve mal una imagen o la explicación tiene un error.
        Tu mensaje llega directo al equipo de KRENTIA, que revisa la pregunta y la corrige. No
        pedimos tu nombre ni tu contacto.
      </p>

      {!REGISTRO_URL && (
        <p className="rounded-xl bg-sun px-3.5 py-2.5 text-xs font-semibold leading-5 text-sun-ink">
          Vista previa: el reporte se queda en este dispositivo y no se envía a nadie.
        </p>
      )}
      {previo && (
        <p className="text-sm text-muted-foreground">
          Ya nos avisaste de esta pregunta. Si envías otro reporte, reemplaza al anterior.
        </p>
      )}

      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold">¿Qué pasa con la pregunta?</legend>
        {MOTIVOS.map((m) => (
          <label
            key={m.id}
            className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 text-sm transition-colors ${
              motivo === m.id
                ? "border-highlight bg-highlight-soft"
                : "border-border hover:border-highlight/60"
            }`}
          >
            <input
              type="radio"
              name={`${id}-motivo`}
              checked={motivo === m.id}
              onChange={() => setMotivo(m.id)}
              className="h-4 w-4 shrink-0 accent-[var(--highlight)]"
            />
            {m.texto}
          </label>
        ))}
      </fieldset>

      <div>
        <label className="block text-sm font-semibold" htmlFor={`${id}-texto`}>
          Cuéntanos qué viste{" "}
          <span className="font-normal text-muted-foreground">
            {motivo === "otro" ? "(obligatorio)" : "(opcional)"}
          </span>
        </label>
        <textarea
          id={`${id}-texto`}
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          maxLength={MAX_COMENTARIO}
          rows={3}
          placeholder="Por ejemplo: en la alternativa C dice «proseso» en vez de «proceso»."
          className="mt-2 w-full resize-y rounded-xl border border-input bg-card px-3.5 py-3 text-sm outline-none focus-visible:border-highlight focus-visible:ring-2 focus-visible:ring-highlight/30"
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
        <button type="submit" className={boton} disabled={!valido || enviando}>
          Enviar reporte
        </button>
        <button type="button" className={botonSuave} onClick={alCerrar}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
