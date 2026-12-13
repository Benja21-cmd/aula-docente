import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BookOpen, Library, Timer, ListChecks, ArrowLeft } from "lucide-react";
import { getSpecialty } from "@/data/catalog";
import { useContenidoDe } from "@/lib/especialidad";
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
  const porEje = (id: string) => questions.filter((q) => q.a === id).length;
  const acciones = [
    {
      to: "/temario",
      title: "Mapa de la prueba",
      texto: "Los ejes y qué se evalúa",
      icon: BookOpen,
    },
    ...(hayFichas
      ? [{ to: "/biblioteca", title: "Estudiar", texto: "Fichas y explicaciones", icon: Library }]
      : []),
    { to: "/practicar", title: "Practicar", texto: "Rondas de 10 preguntas", icon: ListChecks },
    { to: "/ensayo", title: "Ensayo", texto: "Prueba completa con reloj", icon: Timer },
  ] as const;
  return (
    <div className="space-y-6">
      <Link
        to="/especialidades"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Especialidades
      </Link>
      <header className="flex flex-col gap-6 rounded-2xl bg-marino p-6 text-white sm:p-8 lg:flex-row lg:items-end lg:justify-between xl:p-10">
        <div className="space-y-3">
          <span aria-hidden="true" className="block h-1.5 w-12 rounded-full bg-ambar" />
          <p className="text-sm font-semibold text-ambar">{specialty.level}</p>
          <h1 className="text-4xl leading-tight sm:text-5xl">{specialty.name}</h1>
        </div>
        {cargando ? (
          <Bloque className="h-16 w-72 max-w-full" />
        ) : (
          <dl className="flex gap-3">
            {[
              { v: String(areas.length), t: "ejes" },
              { v: questions.length.toLocaleString("es-CL"), t: "preguntas" },
              ...(anios.length > 0
                ? [
                    {
                      v:
                        anios.length > 1
                          ? `${anios[0]}–${anios[anios.length - 1]}`
                          : String(anios[0]),
                      t: "ECEP",
                    },
                  ]
                : []),
            ].map((c) => (
              <div key={c.t} className="min-w-24 rounded-xl bg-white/10 px-4 py-3">
                <dd className="font-serif text-2xl font-medium leading-none">{c.v}</dd>
                <dt className="mt-1 text-xs font-semibold text-white/75">{c.t}</dt>
              </div>
            ))}
          </dl>
        )}
      </header>
      <div
        className={`grid gap-4 sm:grid-cols-2 ${acciones.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
      >
        {acciones.map(({ to, title, texto, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            search={{ especialidad: specialty.id }}
            className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-highlight"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-highlight-soft text-highlight">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="block min-w-0">
              <span className="block font-semibold leading-snug">{title}</span>
              <span className="block text-sm text-muted-foreground">{texto}</span>
            </span>
          </Link>
        ))}
      </div>
      {cargando ? (
        <EsqueletoEspecialidad />
      ) : areas.length === 0 ? (
        <ContentEmpty name={specialty.name} />
      ) : (
        <section className="space-y-4">
          <h2 className="text-2xl">Ejes de estudio</h2>
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {areas.map((area) => (
              <li
                key={area.id}
                className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-highlight-soft px-2.5 py-1 text-xs font-semibold text-highlight">
                    {area.corto}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">
                    {porEje(area.id)} preguntas
                  </span>
                </div>
                <h3 className="text-xl leading-snug">{area.nombre}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{area.descripcion}</p>
              </li>
            ))}
          </ul>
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
