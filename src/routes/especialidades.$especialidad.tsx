import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Library, Timer, ListChecks, ArrowLeft } from "lucide-react";
import { getSpecialty } from "@/data/catalog";
import { useContenidoDe } from "@/lib/especialidad";
import { ICONOS } from "@/components/ecep/iconosEje";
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
              <div
                key={c.t}
                className="min-w-0 flex-1 rounded-xl bg-white/10 px-3 py-3 sm:min-w-24 sm:flex-none sm:px-4"
              >
                <dd className="whitespace-nowrap font-serif text-xl font-medium leading-none sm:text-2xl">
                  {c.v}
                </dd>
                <dt className="mt-1 text-xs font-semibold text-white/75">{c.t}</dt>
              </div>
            ))}
          </dl>
        )}
      </header>
      <div
        className={`grid gap-4 sm:grid-cols-2 ${acciones.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
      >
        {acciones.map(({ to, title, texto, icon: Icon }) => {
          const principal = to === "/practicar";
          return (
            <Link
              key={to}
              to={to}
              search={{ especialidad: specialty.id }}
              className={`group flex items-center gap-3 rounded-2xl border p-4 transition-colors ${
                principal
                  ? "border-highlight bg-highlight text-highlight-foreground hover:bg-highlight/90"
                  : "border-border bg-card hover:border-highlight"
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  principal ? "bg-white/15" : "bg-highlight-soft text-highlight"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="block min-w-0 flex-1">
                <span className="block font-semibold leading-snug">{title}</span>
                <span
                  className={`block text-sm ${principal ? "text-white/80" : "text-muted-foreground"}`}
                >
                  {texto}
                </span>
              </span>
              <ArrowRight
                className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                  principal ? "" : "text-muted-foreground"
                }`}
                aria-hidden="true"
              />
            </Link>
          );
        })}
      </div>
      {cargando ? (
        <EsqueletoEspecialidad />
      ) : areas.length === 0 ? (
        <ContentEmpty name={specialty.name} />
      ) : (
        <section className="space-y-4">
          <h2 className="text-2xl">Ejes de estudio</h2>
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {areas.map((area) => {
              const Icono = ICONOS[area.icono];
              const n = porEje(area.id);
              const peso = questions.length > 0 ? Math.round((n / questions.length) * 100) : 0;
              return (
                <li
                  key={area.id}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-highlight-soft text-highlight">
                      <Icono className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-xl leading-snug">{area.nombre}</h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {area.descripcion}
                      </p>
                    </div>
                  </div>
                  <div className="mt-auto space-y-2 pt-2">
                    <div className="flex items-baseline justify-between text-xs font-semibold">
                      <span className="text-muted-foreground">
                        {n.toLocaleString("es-CL")} preguntas
                      </span>
                      <span className="text-highlight">{peso}% de la prueba</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-highlight-soft">
                      <div
                        className="h-full rounded-full bg-highlight"
                        style={{ width: `${Math.max(peso, 3)}%` }}
                      />
                    </div>
                    <Link
                      to="/practicar"
                      search={{ especialidad: specialty.id, eje: area.id }}
                      className="inline-flex items-center gap-1.5 pt-1 text-sm font-bold text-highlight hover:underline hover:underline-offset-4"
                    >
                      Practicar este eje <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              );
            })}
            <li
              className={`flex flex-col justify-between gap-4 rounded-2xl bg-marino p-5 text-white sm:flex-row sm:items-center ${
                areas.length % 2 === 0 ? "md:col-span-2" : ""
              } ${["xl:col-span-3", "xl:col-span-2", "xl:col-span-1"][areas.length % 3]}`}
            >
              <div className="space-y-2">
                <span aria-hidden="true" className="block h-1.5 w-10 rounded-full bg-ambar" />
                <p className="font-serif text-2xl font-medium leading-snug">
                  ¿Lista o listo para probarte?
                </p>
                <p className="text-sm leading-6 text-white/80">
                  Rinde una prueba completa con reloj y descubre en qué ejes te falta.
                </p>
              </div>
              <Link
                to="/ensayo"
                search={{ especialidad: specialty.id }}
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-marino transition-colors hover:bg-white/90"
              >
                Hacer un ensayo <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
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
