import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap } from "lucide-react";
import { useState } from "react";
import { SPECIALTIES } from "@/data/logistics-pilot";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/especialidades/")({
  head: () => ({
    meta: [
      { title: "Especialidades docentes — KRENTIA" },
      {
        name: "description",
        content:
          "Encuentra tu especialidad y accede a sus temarios, ejercicios y ensayos en KRENTIA.",
      },
      { property: "og:title", content: "Especialidades docentes — KRENTIA" },
      { property: "og:description", content: "Preparación por especialidad y nivel educativo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SpecialtiesPage,
});
function SpecialtiesPage() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("all");
  const specialties = SPECIALTIES.filter(
    (s) =>
      (level === "all" || s.level === level) &&
      `${s.name} ${s.level}`.toLocaleLowerCase("es").includes(query.toLocaleLowerCase("es")),
  );
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-bold text-primary">KRENTIA · Preparación docente</p>
        <h1 className="text-3xl font-extrabold">Especialidades</h1>
        <p className="text-muted-foreground">
          Tu preparación, organizada por asignatura y nivel educativo.
        </p>
      </header>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <input
          aria-label="Buscar especialidad"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar especialidad"
          className="min-w-0 rounded-lg border border-input bg-card px-4 py-3"
        />
        <select
          aria-label="Nivel educativo"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="min-w-0 rounded-lg border border-input bg-card px-4 py-3"
        >
          <option value="all">Todos los niveles</option>
          {[...new Set(SPECIALTIES.map((s) => s.level))].map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {specialties.map((s) => (
          <article key={s.id} className="rounded-lg border border-border bg-card p-6 space-y-4">
            <GraduationCap className="h-8 w-8 text-primary" />
            <div>
              <h2 className="text-xl font-bold">{s.name}</h2>
              <p className="text-sm text-muted-foreground">{s.level}</p>
            </div>
            <p className="text-xs font-semibold text-muted-foreground">
              {s.active ? "Material de práctica disponible" : "Contenido pendiente de publicación"}
            </p>
            <Button asChild variant="outline">
              <Link to="/especialidades/$especialidad" params={{ especialidad: s.id }}>
                Ver especialidad <ArrowRight />
              </Link>
            </Button>
          </article>
        ))}
      </div>
      {specialties.length === 0 && (
        <p className="py-12 text-center text-muted-foreground">
          No se encontraron especialidades con estos filtros.
        </p>
      )}
    </div>
  );
}
