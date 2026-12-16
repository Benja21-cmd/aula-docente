import { Check, Flag } from "lucide-react";
import { useId, useState } from "react";
import { boton, botonSuave, campo } from "@/components/estilosRegistro";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useEspecialidadActiva } from "@/lib/especialidad";
import {
  MAX_COMENTARIO,
  MOTIVOS,
  contactoValido,
  guardarContacto,
  normalizarContacto,
  reporteValido,
  reportar,
  useContactoConocido,
  useReportes,
  type MotivoId,
  type Reporte,
} from "@/lib/reportes";

interface Props {
  pregunta: { id: string; y: number; n: number };
  /** Letra de la alternativa que marcó la persona (A a D), si ya respondió. */
  marco?: string;
}

/** Botón y ventana para avisarnos de una pregunta con errores. */
export function ReportarPregunta({ pregunta, marco = "" }: Props) {
  const [abierto, setAbierto] = useState(false);
  const hecho = useReportes().some((r) => r.pregunta === pregunta.id);
  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        aria-label={
          hecho ? "Pregunta reportada. Cambiar el reporte" : "Reportar un error en esta pregunta"
        }
        className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-sm font-bold transition-colors ${
          hecho
            ? "border-mint-ink/30 bg-mint text-mint-ink hover:border-mint-ink/60"
            : "reporte-aviso border-ambar bg-ambar-soft text-foreground hover:bg-ambar/25"
        }`}
      >
        {hecho ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Flag className="h-4 w-4 text-ambar-ink" aria-hidden="true" />
        )}
        {hecho ? "Reportada" : "Reportar error"}
      </button>
      <Dialog open={abierto} onOpenChange={setAbierto}>
        <DialogContent className="max-h-[92dvh] gap-0 overflow-y-auto border-0 bg-card p-0 shadow-none max-sm:bottom-0 max-sm:left-0 max-sm:top-auto max-sm:max-w-none max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-t-3xl sm:max-w-2xl sm:rounded-3xl">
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
  const [listo, setListo] = useState<null | Reporte>(null);
  const [trampa, setTrampa] = useState("");
  const previo = useReportes().some((r) => r.pregunta === pregunta.id);
  const conocido = useContactoConocido();
  const [nombre, setNombre] = useState("");
  const [medio, setMedio] = useState("");
  const contactoOk = conocido !== null || contactoValido(nombre, medio);
  const valido = reporteValido(motivo, comentario) && contactoOk;

  async function enviar() {
    if (!motivo || !valido) return;
    setEnviando(true);
    if (!trampa) {
      const quien = conocido ?? {
        nombre: nombre.trim(),
        contacto: normalizarContacto(medio) ?? "",
      };
      if (!conocido) guardarContacto(quien);
      const r = await reportar({
        pregunta: pregunta.id,
        anio: pregunta.y,
        numero: pregunta.n,
        motivo,
        comentario,
        marco: marco ?? "",
        especialidad,
        nombre: quien.nombre,
        contacto: quien.contacto,
      });
      setListo(r);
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
          {listo.enviado
            ? "Revisaremos la pregunta y te avisaremos cuando esté corregida."
            : "No pudimos enviarlo ahora. Quedó guardado y lo intentamos de nuevo solo cuando abras el sitio."}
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
        Lo revisa el equipo de DeProfe! y corrige la pregunta.
      </p>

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

      {conocido ? (
        <p className="text-sm text-muted-foreground">
          Te avisaremos a <strong className="text-foreground">{conocido.nombre}</strong> cuando esté
          corregida.
        </p>
      ) : (
        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold">¿Cómo te avisamos cuando la corrijamos?</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-sm" htmlFor={`${id}-nombre`}>
                Tu nombre
              </label>
              <input
                id={`${id}-nombre`}
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                autoComplete="name"
                maxLength={60}
                className={`${campo} mt-1.5`}
              />
            </div>
            <div>
              <label className="block text-sm" htmlFor={`${id}-medio`}>
                Correo o WhatsApp
              </label>
              <input
                id={`${id}-medio`}
                value={medio}
                onChange={(e) => setMedio(e.target.value)}
                autoComplete="email"
                inputMode="email"
                maxLength={120}
                placeholder="tu@correo.cl o 9 1234 5678"
                className={`${campo} mt-1.5`}
              />
            </div>
          </div>
          <p className="text-xs leading-5 text-muted-foreground">
            Lo usamos solo para avisarte de esta corrección. Lo pedimos una vez.
          </p>
        </fieldset>
      )}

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
