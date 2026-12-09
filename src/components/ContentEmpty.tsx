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

/** Espacio mientras se descarga el banco de preguntas de una especialidad. */
export function Cargando() {
  return <div className="min-h-[60vh]" role="status" aria-busy="true" aria-label="Cargando" />;
}
