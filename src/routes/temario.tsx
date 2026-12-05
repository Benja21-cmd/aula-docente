import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ContentEmpty } from "@/components/ContentEmpty";
import { Button } from "@/components/ui/button";
import { especialidadValida, getStudyContent, specialtySearch } from "@/data/catalog";
import { areaAccent, areaSoft } from "@/data/ecep/areas";
import { ANIOS, PUNTUABLES } from "@/data/bank";

export const Route = createFileRoute("/temario")({
  validateSearch: specialtySearch,
  head: () => ({
    meta: [
      { title: "Temario — KRENTIA · Logística TP" },
      {
        name: "description",
        content:
          "Qué evalúa la ECEP y cuánto pesa cada eje temático, año por año, con acceso a su estudio y práctica.",
      },
      { property: "og:title", content: "Temario — KRENTIA" },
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
  const id = especialidadValida(Route.useSearch().especialidad);
  const { specialty, areas } = getStudyContent(id);
  if (!areas.length) return <ContentEmpty name={specialty?.name ?? "esta especialidad"} />;

  const conteo = (area: string, anio: number) =>
    PUNTUABLES.filter((q) => q.a === area && q.y === anio).length;
  const maximo = Math.max(...areas.flatMap((a) => ANIOS.map((y) => conteo(a.id, y))), 1);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Temario de {specialty?.name}</h1>
        <p className="text-muted-foreground">
          El mapa de la prueba. Cada barra muestra cuántas preguntas de ese eje salieron en cada
          año, para que sepas dónde conviene invertir más tiempo.
        </p>
        <p className="rounded-xl bg-highlight-soft p-3 text-sm leading-6 text-highlight-foreground">
          Los ejes los armó KRENTIA agrupando las preguntas por contenido: no son una clasificación
          oficial del Ministerio.
        </p>
      </header>

      <ul className="space-y-4">
        {areas.map((a) => {
          const total = PUNTUABLES.filter((q) => q.a === a.id).length;
          return (
            <li key={a.id} className="space-y-4 rounded-2xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <h2 className="text-lg font-bold leading-snug">{a.nombre}</h2>
                  <p className="text-sm text-muted-foreground">{a.descripcion}</p>
                </div>
                <span
                  className="rounded-full px-3 py-1 text-xs font-bold"
                  style={{ background: areaSoft(a.hue), color: areaAccent(a.hue) }}
                >
                  {total} preguntas
                </span>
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
                        className="w-full rounded-t-md"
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

              <div className="flex flex-wrap gap-2">
                <Button asChild variant="outline" className="h-10 flex-1 sm:flex-none">
                  <Link to="/biblioteca" search={{ especialidad: id, eje: a.id }}>
                    Estudiar
                  </Link>
                </Button>
                <Button asChild variant="highlight" className="h-10 flex-1 sm:flex-none">
                  <Link to="/practicar" search={{ especialidad: id, eje: a.id }}>
                    Practicar <ArrowRight />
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
