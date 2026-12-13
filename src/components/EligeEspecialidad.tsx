import { useEffect } from "react";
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
    <section className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center gap-6 py-10 text-center">
      <span
        aria-hidden="true"
        className="flex h-20 w-20 items-center justify-center rounded-full bg-sky text-foreground"
      >
        <GraduationCap className="h-9 w-9" />
      </span>
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl">Primero elige tu especialidad</h1>
        <p className="text-balance text-muted-foreground">
          Cada especialidad tiene sus propias preguntas, ensayos y progreso. Elige la tuya y podrás
          entrar aquí.
        </p>
      </div>
      <Button asChild variant="highlight" className="h-12 px-8 text-base">
        <Link to="/especialidades" search={{}}>
          Elegir mi especialidad
        </Link>
      </Button>
    </section>
  );
}

/** Aviso al tocar un acceso del menú sin haber elegido especialidad: tarjeta al centro de la pantalla. */
export function AvisoEleccion() {
  const visible = useAvisoEleccion();
  useEffect(() => {
    if (!visible) return;
    const alTeclear = (e: KeyboardEvent) => e.key === "Escape" && cerrarAviso();
    window.addEventListener("keydown", alTeclear);
    return () => window.removeEventListener("keydown", alTeclear);
  }, [visible]);
  if (!visible) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-5">
      <button
        type="button"
        aria-label="Cerrar aviso"
        tabIndex={-1}
        onClick={cerrarAviso}
        className="absolute inset-0 cursor-default bg-foreground/25 backdrop-blur-[2px]"
      />
      <div
        role="alertdialog"
        aria-labelledby="aviso-eleccion-titulo"
        className="relative flex w-full max-w-sm flex-col sm:max-w-lg sm:p-9 items-center gap-5 rounded-3xl bg-card p-7 text-center shadow-2xl animate-in fade-in zoom-in-95 duration-200"
      >
        <button
          type="button"
          onClick={cerrarAviso}
          aria-label="Cerrar aviso"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-accent"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        <span
          aria-hidden="true"
          className="flex h-16 w-16 items-center justify-center rounded-full bg-sky text-foreground"
        >
          <GraduationCap className="h-8 w-8" />
        </span>
        <div className="space-y-2">
          <h2 id="aviso-eleccion-titulo" className="text-2xl">
            Primero elige tu especialidad
          </h2>
          <p className="text-balance text-sm text-muted-foreground">
            Sin ella no podemos mostrarte las preguntas ni el progreso que te corresponden.
          </p>
        </div>
        <Button asChild variant="highlight" className="h-12 w-full text-base">
          <Link to="/especialidades" search={{}} onClick={cerrarAviso}>
            Elegir mi especialidad
          </Link>
        </Button>
      </div>
    </div>
  );
}
