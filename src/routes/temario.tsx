import { canonica } from "@/lib/base";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Cargando, ContentEmpty } from "@/components/ContentEmpty";
import { MapaPeso } from "@/components/ecep/MapaPeso";
import { Button } from "@/components/ui/button";
import { specialtySearch } from "@/data/catalog";
import { useContenido } from "@/lib/especialidad";

export const Route = createFileRoute("/temario")({
  validateSearch: specialtySearch,
  head: () => ({
    links: [{ rel: "canonical", href: canonica("/temario") }],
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
  const { specialty, areas, puntuables: PUNTUABLES, hayFichas } = c;
  if (c.cargando) return <Cargando tipo="temario" />;
  if (!areas.length) return <ContentEmpty name={specialty?.name ?? "esta especialidad"} />;

  const totales = areas.map((a) => PUNTUABLES.filter((q) => q.a === a.id).length);
  const todas = PUNTUABLES.length || 1;
  const oficial = areas.some((a) => a.temario);

  return (
    <div className="space-y-8">
      <Link
        to="/biblioteca"
        className="text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        ← Estudiar
      </Link>

      <header className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-10">
        <div className="space-y-3">
          <h1 className="text-4xl leading-[1.05] sm:text-5xl">
            Mapa de la prueba de {specialty?.name}
          </h1>
          <p className="max-w-[60ch] text-muted-foreground">
            Cuántas preguntas de cada eje salieron en cada año. Mientras más oscura la casilla, más
            pesó ese eje: ahí conviene invertir tiempo.
          </p>
        </div>
        <p className="flex gap-3 rounded-2xl rounded-bl-sm bg-highlight-soft p-4 text-sm leading-6">
          <span aria-hidden="true" className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-ambar" />
          {oficial
            ? "Los ejes siguen los dominios del temario oficial 2026 del CPEIP. Despliega cada eje para leer lo que el Ministerio dice que se evalúa."
            : "Los ejes los armó DeProfe! agrupando las preguntas por contenido: no son una clasificación oficial del Ministerio."}
        </p>
      </header>

      <MapaPeso c={c} />

      <ul className="grid gap-4 lg:grid-cols-2">
        {areas.map((a, i) => {
          const peso = Math.round((totales[i]! / todas) * 100);
          return (
            <li
              key={a.id}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5"
            >
              <div className="space-y-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-xl leading-snug">{a.nombre}</h2>
                  <span className="shrink-0 text-sm font-bold tabular-nums text-highlight">
                    {peso}% de la prueba
                  </span>
                </div>
                <p className="text-sm leading-6 text-muted-foreground">{a.descripcion}</p>
              </div>

              {a.temario && (
                <details className="group rounded-xl border border-border">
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

              <div className="mt-auto flex flex-wrap gap-2">
                {hayFichas && (
                  <Button asChild variant="outline" className="h-10 flex-1 sm:flex-none">
                    <Link to="/biblioteca" search={{ eje: a.id }}>
                      Estudiar
                    </Link>
                  </Button>
                )}
                <Button asChild variant="highlight" className="h-10 flex-1 sm:flex-none">
                  <Link to="/practicar" search={{ eje: a.id }}>
                    Practicar este eje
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
