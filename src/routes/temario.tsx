import { createFileRoute, Link } from "@tanstack/react-router";
import { Cargando, ContentEmpty } from "@/components/ContentEmpty";
import { Button } from "@/components/ui/button";
import { specialtySearch } from "@/data/catalog";
import { areaAccent } from "@/data/ecep/areas";
import { useContenido } from "@/lib/especialidad";

export const Route = createFileRoute("/temario")({
  validateSearch: specialtySearch,
  head: () => ({
    meta: [
      { title: "Mapa de la prueba — DeProfe!" },
      {
        name: "description",
        content:
          "Qué evalúa la ECEP y cuánto pesa cada eje temático, año por año, con acceso a su estudio y práctica.",
      },
      { property: "og:title", content: "Mapa de la prueba — DeProfe!" },
      {
        property: "og:description",
        content: "El mapa de la prueba: ejes, peso por año y atajos para estudiar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TemarioPage,
});

function TemarioPage() {
  const c = useContenido();
  const { specialty, areas, puntuables: PUNTUABLES, anios: ANIOS, hayFichas } = c;
  if (c.cargando) return <Cargando tipo="temario" />;
  if (!areas.length) return <ContentEmpty name={specialty?.name ?? "esta especialidad"} />;

  const conteo = (area: string, anio: number) =>
    PUNTUABLES.filter((q) => q.a === area && q.y === anio).length;
  const maximo = Math.max(...areas.flatMap((a) => ANIOS.map((y) => conteo(a.id, y))), 1);

  return (
    <div className="space-y-8">
      <Link
        to="/biblioteca"
        className="text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        ← Estudiar
      </Link>

      <header className="space-y-2">
        <h1 className="text-4xl sm:text-5xl">Mapa de la prueba de {specialty?.name}</h1>
        <p className="text-muted-foreground">
          Cada barra muestra cuántas preguntas de ese eje salieron en cada año, para que sepas dónde
          conviene invertir más tiempo.
        </p>
        <p className="max-w-[60ch] border-l-[3px] border-highlight pl-4 text-sm leading-6">
          {areas.some((a) => a.temario)
            ? "Los ejes siguen los dominios del temario oficial 2026 del CPEIP. Despliega cada eje para leer lo que el Ministerio dice que se evalúa."
            : "Los ejes los armó DeProfe! agrupando las preguntas por contenido: no son una clasificación oficial del Ministerio."}
        </p>
      </header>

      <ul className="divide-y divide-border border-y border-border">
        {areas.map((a) => {
          const total = PUNTUABLES.filter((q) => q.a === a.id).length;
          return (
            <li key={a.id} className="space-y-4 py-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <h2 className="text-lg font-bold leading-snug">{a.nombre}</h2>
                  <p className="text-sm text-muted-foreground">{a.descripcion}</p>
                </div>
                <span className="text-sm font-bold tabular-nums">{total} preguntas</span>
              </div>

              <div
                className="flex h-24 items-end gap-2 sm:gap-3"
                role="img"
                aria-label={`Preguntas por año en ${a.corto}: ${ANIOS.map((y) => `${y}: ${conteo(a.id, y)}`).join(", ")}`}
              >
                {ANIOS.map((y) => {
                  const n = conteo(a.id, y);
                  return (
                    <div
                      key={y}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                    >
                      <span className="text-[11px] font-bold tabular-nums">{n}</span>
                      <div
                        className="w-full rounded-t-sm"
                        style={{
                          height: `${Math.max((n / maximo) * 100, 4)}%`,
                          background: areaAccent(a.hue),
                          opacity: n === 0 ? 0.25 : 1,
                        }}
                      />
                      <span className="text-[10px] font-semibold text-muted-foreground">
                        {String(y).slice(2)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {a.temario && (
                <details className="group rounded-md border border-border">
                  <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 px-4 text-sm font-semibold">
                    Temario oficial 2026
                    <span
                      aria-hidden="true"
                      className="text-muted-foreground group-open:rotate-180"
                    >
                      ▾
                    </span>
                  </summary>
                  <div className="space-y-5 border-t border-border px-4 py-4">
                    {a.temario.map((t) => (
                      <section key={t.titulo} className="space-y-2">
                        <h3 className="text-sm font-bold leading-snug">{t.titulo}</h3>
                        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted-foreground">
                          {t.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                </details>
              )}

              <div className="flex flex-wrap gap-2">
                {hayFichas && (
                  <Button asChild variant="outline" className="h-10 flex-1 sm:flex-none">
                    <Link to="/biblioteca" search={{ eje: a.id }}>
                      Estudiar
                    </Link>
                  </Button>
                )}
                <Button asChild className="h-10 flex-1 sm:flex-none">
                  <Link to="/practicar" search={{ eje: a.id }}>
                    Practicar
                  </Link>
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
