import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function ContentEmpty({ name }: { name: string }) {
  return (
    <section className="space-y-4 rounded-lg border border-border bg-surface px-5 py-12 text-center">
      <h2 className="text-xl font-semibold">Contenido pendiente de publicación</h2>
      <p className="mx-auto max-w-md text-sm text-muted-foreground">
        Todavía no hay temarios ni preguntas publicados para {name}.
      </p>
      <Button asChild variant="outline">
        <Link to="/especialidades">Explorar especialidades</Link>
      </Button>
    </section>
  );
}

function Bloque({ className }: { className: string }) {
  return <div className={`rounded-xl bg-border motion-safe:animate-pulse ${className}`} />;
}

/**
 * Esqueleto de la pantalla mientras se descarga el banco de preguntas de una especialidad:
 * encabezado, botones, cuatro tarjetas y un bloque, como la portada.
 */
export function Cargando() {
  return (
    <div className="space-y-8" role="status" aria-busy="true" aria-label="Cargando">
      <div className="space-y-3">
        <Bloque className="h-10 w-3/4 sm:w-1/2" />
        <Bloque className="h-4 w-full max-w-[52ch]" />
        <Bloque className="h-4 w-2/3 max-w-[36ch]" />
        <div className="flex flex-wrap gap-3 pt-3">
          <Bloque className="h-12 w-48" />
          <Bloque className="h-12 w-40" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Bloque className="h-36 rounded-2xl" />
        <Bloque className="h-36 rounded-2xl" />
        <Bloque className="h-36 rounded-2xl" />
        <Bloque className="h-36 rounded-2xl" />
      </div>
      <Bloque className="h-44 rounded-2xl" />
    </div>
  );
}
