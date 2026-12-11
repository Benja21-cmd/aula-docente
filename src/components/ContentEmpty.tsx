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

export function Bloque({ className }: { className: string }) {
  return <div className={`rounded-xl bg-border motion-safe:animate-pulse ${className}`} />;
}

/** Título de página y párrafo de apoyo: la cabecera que comparten todas las pantallas. */
function Cabecera({ lineas = 2 }: { lineas?: number }) {
  return (
    <div className="space-y-3">
      <Bloque className="h-10 w-3/4 sm:w-1/2" />
      <Bloque className="h-4 w-full max-w-[52ch]" />
      {lineas > 1 && <Bloque className="h-4 w-2/3 max-w-[36ch]" />}
    </div>
  );
}

export type TipoEsqueleto =
  "inicio" | "practicar" | "estudiar" | "temario" | "ensayo" | "progreso" | "especialidad";

function Inicio() {
  return (
    <>
      <div className="space-y-3">
        <Cabecera />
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
    </>
  );
}

/** Practicar: título, botón grande, accesos a errores y guardadas, y el selector de filtros. */
function Practicar() {
  return (
    <div className="max-w-2xl space-y-8">
      <Cabecera />
      <div className="space-y-3">
        <Bloque className="h-14 w-full sm:w-80" />
        <Bloque className="h-4 w-3/4 max-w-[40ch]" />
      </div>
      <div className="space-y-3 border-y border-border py-4">
        <Bloque className="h-6 w-full" />
        <Bloque className="h-6 w-full" />
      </div>
      <Bloque className="h-6 w-56" />
    </div>
  );
}

/** Estudiar: título, avance de fichas y la grilla de ejes. */
function Estudiar() {
  return (
    <>
      <div className="space-y-3">
        <Cabecera />
        <Bloque className="h-4 w-32" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <Bloque key={i} className="h-44 rounded-2xl" />
        ))}
      </div>
    </>
  );
}

/** Mapa de la prueba: un enlace de regreso, el título y una fila por eje con su gráfico de barras. */
function Temario() {
  return (
    <>
      <Bloque className="h-4 w-20" />
      <Cabecera />
      <div className="divide-y divide-border border-y border-border">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="space-y-4 py-6">
            <div className="space-y-2">
              <Bloque className="h-5 w-2/3 max-w-[40ch]" />
              <Bloque className="h-4 w-full max-w-[56ch]" />
            </div>
            <Bloque className="h-24 w-full" />
            <div className="flex gap-2">
              <Bloque className="h-10 w-28" />
              <Bloque className="h-10 w-28" />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/** Ensayo: título, las dos opciones de prueba y el botón de empezar. */
function Ensayo() {
  return (
    <div className="max-w-2xl space-y-8">
      <Cabecera />
      <div className="space-y-3">
        <Bloque className="h-20 w-full rounded-2xl" />
        <Bloque className="h-14 w-full rounded-2xl" />
      </div>
      <Bloque className="h-14 w-full sm:w-72" />
    </div>
  );
}

/** Mi progreso: cuatro datos, el avance y la lista de ejes. */
function Progreso() {
  return (
    <>
      <Cabecera lineas={1} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Bloque key={i} className="h-32 rounded-2xl" />
        ))}
      </div>
      <Bloque className="h-40 rounded-2xl" />
      <div className="space-y-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="space-y-2">
            <Bloque className="h-4 w-1/2 max-w-[32ch]" />
            <Bloque className="h-3 w-full" />
          </div>
        ))}
      </div>
    </>
  );
}

/** Partes de la página de una especialidad que dependen del banco: el conteo y los ejes. */
export function EsqueletoEspecialidad() {
  return (
    <div role="status" aria-busy="true" aria-label="Cargando" className="space-y-4">
      {Array.from({ length: 3 }, (_, i) => (
        <div key={i} className="space-y-2 border-b border-border py-4">
          <Bloque className="h-5 w-16" />
          <Bloque className="h-5 w-2/3 max-w-[40ch]" />
          <Bloque className="h-4 w-full max-w-[56ch]" />
        </div>
      ))}
    </div>
  );
}

const ESQUELETOS: Record<Exclude<TipoEsqueleto, "especialidad">, () => React.JSX.Element> = {
  inicio: Inicio,
  practicar: Practicar,
  estudiar: Estudiar,
  temario: Temario,
  ensayo: Ensayo,
  progreso: Progreso,
};

/**
 * Esqueleto de la pantalla mientras se descarga el banco de preguntas de una especialidad.
 * Cada página tiene el suyo, con la misma forma que tendrá su contenido.
 */
export function Cargando({ tipo = "inicio" }: { tipo?: Exclude<TipoEsqueleto, "especialidad"> }) {
  const Esqueleto = ESQUELETOS[tipo];
  const propio = tipo === "practicar" || tipo === "ensayo";
  return (
    <div
      className={propio ? undefined : "space-y-8"}
      role="status"
      aria-busy="true"
      aria-label="Cargando"
    >
      <Esqueleto />
    </div>
  );
}
