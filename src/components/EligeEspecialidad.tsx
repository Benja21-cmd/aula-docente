import { Link } from "@tanstack/react-router";
import { GraduationCap, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cerrarAviso, useAvisoEleccion } from "@/lib/avisoEleccion";

/** Páginas que dependen de la especialidad: sin elegir una, no se puede entrar a ellas. */
export const RUTAS_CON_ESPECIALIDAD = [
  "/biblioteca",
  "/temario",
  "/practicar",
  "/ensayo",
  "/progreso",
  "/datos",
];

/** Lo que se ve en lugar de una página bloqueada (por ejemplo, al abrir el enlace directo). */
export function EligeEspecialidad() {
  return (
    <section className="max-w-xl space-y-5 rounded-2xl bg-sky p-6 sm:p-8">
      <span
        aria-hidden="true"
        className="flex h-11 w-11 items-center justify-center rounded-xl bg-card/70"
      >
        <GraduationCap className="h-6 w-6" />
      </span>
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl">Primero elige tu especialidad</h1>
        <p className="text-muted-foreground">
          Cada especialidad tiene sus propias preguntas, ensayos y progreso. Elige la tuya para
          poder entrar aquí.
        </p>
      </div>
      <Button asChild variant="highlight" className="h-12 px-6 text-base">
        <Link to="/especialidades" search={{}}>
          Elegir mi especialidad
        </Link>
      </Button>
    </section>
  );
}

/** Aviso que aparece al tocar un acceso del menú sin haber elegido especialidad. */
export function AvisoEleccion() {
  const visible = useAvisoEleccion();
  if (!visible) return null;
  return (
    <div
      role="alert"
      className="fixed inset-x-4 top-20 z-[70] mx-auto flex max-w-md items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-lg"
    >
      <div className="min-w-0 flex-1 space-y-2">
        <p className="font-bold">Primero elige tu especialidad</p>
        <p className="text-sm text-muted-foreground">
          Sin elegirla no podemos mostrarte las preguntas ni el progreso que te corresponden.
        </p>
        <Link
          to="/especialidades"
          search={{}}
          onClick={cerrarAviso}
          className="inline-block text-sm font-bold underline decoration-2 underline-offset-4 hover:decoration-highlight"
        >
          Elegir mi especialidad
        </Link>
      </div>
      <button
        type="button"
        onClick={cerrarAviso}
        aria-label="Cerrar aviso"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
