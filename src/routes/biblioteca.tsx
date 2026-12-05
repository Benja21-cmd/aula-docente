import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { getStudyContent, specialtySearch } from "@/data/catalog";
import { Button } from "@/components/ui/button";
import { ContentEmpty } from "@/components/ContentEmpty";

export const Route = createFileRoute("/biblioteca")({
  validateSearch: specialtySearch,
  head: () => ({
    meta: [
      { title: "Biblioteca de estudio — KRENTIA" },
      {
        name: "description",
        content:
          "Consulta las fichas de estudio y el material disponible por especialidad en KRENTIA.",
      },
      { property: "og:title", content: "Biblioteca de estudio — KRENTIA" },
      {
        property: "og:description",
        content: "Material organizado por especialidad y eje temático.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LibraryPage,
});
function LibraryPage() {
  const { especialidad } = Route.useSearch();
  const { specialty, areas } = getStudyContent(especialidad);
  const [query, setQuery] = useState("");
  const [axis, setAxis] = useState("all");
  const cards = areas.flatMap((area) => area.cards.map((card) => ({ ...card, area })));
  const filtered = cards.filter(
    (c) =>
      (axis === "all" || c.area.id === axis) &&
      `${c.title} ${c.summary}`.toLocaleLowerCase("es").includes(query.toLocaleLowerCase("es")),
  );
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Biblioteca de estudio</h1>
        <p className="text-muted-foreground">
          {specialty?.name ?? "Especialidad no encontrada"} · Fichas de repaso
        </p>
      </header>
      {areas.length === 0 ? (
        <ContentEmpty name={specialty?.name ?? "esta especialidad"} />
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <input
              type="search"
              aria-label="Buscar material"
              placeholder="Buscar material de estudio"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-w-0 rounded-lg border border-input bg-card px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
            <select
              aria-label="Filtrar por eje"
              value={axis}
              onChange={(e) => setAxis(e.target.value)}
              className="min-w-0 max-w-full rounded-lg border border-input bg-card px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 sm:max-w-72"
            >
              <option value="all">Todos los ejes</option>
              {areas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.title}
                </option>
              ))}
            </select>
          </div>
          <p className="text-sm text-muted-foreground">
            {filtered.length} fichas disponibles · Material de práctica de KRENTIA
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered.map((card) => (
              <article
                key={card.id}
                className="rounded-lg border border-border bg-card p-5 space-y-3"
              >
                <p className="text-xs font-semibold text-primary">{card.area.title}</p>
                <h2 className="text-lg font-semibold">{card.title}</h2>
                <p className="text-sm text-muted-foreground">{card.summary}</p>
                <Button asChild variant="outline">
                  <Link
                    to="/temario"
                    search={{ especialidad: specialty?.id, eje: card.area.id, ficha: card.id }}
                  >
                    Leer ficha <ArrowRight />
                  </Link>
                </Button>
              </article>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="py-8 text-center text-muted-foreground">
              No hay material que coincida con tu búsqueda.
            </p>
          )}
        </>
      )}
      <section className="space-y-2 rounded-lg border border-border bg-surface p-5">
        <h2 className="text-xl font-semibold">Temarios y pruebas ECEP · 2018–2024</h2>
        <p className="text-sm text-muted-foreground">
          Aún no hay documentos oficiales publicados para esta especialidad.
        </p>
        <p className="text-sm text-muted-foreground">
          El CPEIP del Ministerio de Educación publica material de preparación; la Agencia de
          Calidad de la Educación aplica la ECEP.
        </p>
        <a
          href="https://www.cpeip.cl/faqs/los-as-docentes-tienen-acceso-a-material-para-preparar-esta-evaluacion/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex text-sm font-semibold text-primary underline"
        >
          Consultar la fuente oficial
        </a>
      </section>
    </div>
  );
}
