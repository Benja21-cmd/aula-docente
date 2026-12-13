import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BookOpen, Library, Timer, ListChecks, ArrowLeft } from "lucide-react";
import { getSpecialty } from "@/data/catalog";
import { useContenidoDe } from "@/lib/especialidad";
import { Button } from "@/components/ui/button";
import { Bloque, ContentEmpty, EsqueletoEspecialidad } from "@/components/ContentEmpty";

export const Route = createFileRoute("/especialidades/$especialidad")({
  loader: ({ params }) => {
    const specialty = getSpecialty(params.especialidad);
    if (!specialty) throw notFound();
    return specialty;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Especialidad no encontrada"} — DeProfe!` },
      {
        name: "description",
        content: `Temarios y preparación docente de ${loaderData?.name ?? "especialidades"} en DeProfe!.`,
      },
      {
        property: "og:title",
        content: `${loaderData?.name ?? "Especialidad no encontrada"} — DeProfe!`,
      },
      {
        property: "og:description",
        content: "Material de estudio, práctica y ensayos por especialidad docente.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SpecialtyPage,
});
function SpecialtyPage() {
  const specialty = Route.useLoaderData();
  const { areas, questions, anios, hayFichas, cargando } = useContenidoDe(specialty.id);
  return (
    <div className="space-y-8">
      <Button asChild variant="ghost">
        <Link to="/especialidades">
          <ArrowLeft /> Especialidades
        </Link>
      </Button>
      <header className="space-y-2">
        <p className="text-sm text-primary font-semibold">{specialty.level}</p>
        <h1 className="text-3xl font-semibold">{specialty.name}</h1>
        {cargando ? (
          <Bloque className="h-4 w-64 max-w-full" />
        ) : (
          <p className="text-muted-foreground">{`${areas.length} ejes de estudio · ${questions.length} preguntas disponibles`}</p>
        )}
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(
          [
            { to: "/temario", title: "Mapa de la prueba", icon: BookOpen },
            ...(hayFichas
              ? ([{ to: "/biblioteca", title: "Estudiar", icon: Library }] as const)
              : []),
            { to: "/practicar", title: "Practicar", icon: ListChecks },
            { to: "/ensayo", title: "Ensayo", icon: Timer },
          ] as const
        ).map(({ to, title, icon: Icon }) => (
          <Button asChild key={to} variant="outline" className="h-12 justify-start">
            <Link to={to} search={{ especialidad: specialty.id }}>
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary-soft text-primary">
                <Icon />
              </span>
              {title}
            </Link>
          </Button>
        ))}
      </div>
      {cargando ? (
        <EsqueletoEspecialidad />
      ) : areas.length === 0 ? (
        <ContentEmpty name={specialty.name} />
      ) : (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Ejes de estudio</h2>
          {areas.map((area) => (
            <div key={area.id} className="border-b border-border py-4">
              <span className="inline-block rounded bg-primary-soft px-2 py-0.5 text-xs font-semibold text-primary">
                {area.corto}
              </span>
              <h3 className="mt-2 font-semibold">{area.nombre}</h3>
              <p className="text-sm text-muted-foreground">{area.descripcion}</p>
            </div>
          ))}
          {anios.length > 0 && (
            <p className="text-sm text-muted-foreground">
              Preguntas oficiales de la ECEP ({anios[0]} a {anios[anios.length - 1]})
              {hayFichas ? "; fichas de estudio y explicaciones de DeProfe!." : "."}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
