import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SPECIALTIES, SYLLABUS_AREAS } from "@/data/logistics-pilot";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KRENTIA — Preparación para la evaluación docente" },
      {
        name: "description",
        content:
          "Material de estudio, ejercicios y ensayos por especialidad para preparar la evaluación de conocimientos docentes en KRENTIA.",
      },
      { property: "og:title", content: "KRENTIA — Preparación para la evaluación docente" },
      {
        property: "og:description",
        content:
          "Temarios, ejercicios y ensayos de conocimientos docentes organizados por especialidad.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="space-y-14 sm:space-y-16">
      <section className="border-b border-border pb-10 pt-2 sm:pb-12 sm:pt-4">
        <h1 className="text-5xl font-semibold leading-tight sm:text-6xl">KRENTIA</h1>
        <h2 className="mt-5 max-w-2xl text-2xl font-medium leading-snug sm:text-3xl">
          Preparación para la evaluación docente
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Material de estudio, ejercicios y ensayos de conocimientos específicos y pedagógicos,
          organizados por especialidad.
        </p>
        <div className="mt-7 grid gap-3 min-[400px]:grid-cols-2 sm:flex">
          <Button asChild className="h-11 px-5">
            <Link to="/especialidades">
              Ver especialidades <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-11 px-5">
            <Link to="/practicar">Empezar a practicar</Link>
          </Button>
        </div>
      </section>

      <section aria-label="Material y actividades" className="grid gap-8 md:grid-cols-3 md:gap-10">
        {(
          [
            {
              to: "/temario",
              number: "01",
              title: "Material de estudio",
              description: "Conceptos y fichas de repaso por eje temático.",
              action: "Consultar temario",
            },
            {
              to: "/practicar",
              number: "02",
              title: "Ejercicios",
              description:
                "Preguntas con alternativas, corrección y explicación de cada respuesta.",
              action: "Practicar",
            },
            {
              to: "/ensayo",
              number: "03",
              title: "Ensayos",
              description: "Evaluación con tiempo y resultados por eje temático.",
              action: "Rendir ensayo",
            },
          ] as const
        ).map(({ to, number, title, description, action }) => (
          <div key={to} className="flex min-w-0 flex-col items-start border-t border-border pt-5">
            <span className="text-xs font-medium text-muted-foreground">{number}</span>
            <h2 className="mt-3 text-xl font-semibold">{title}</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
            <Button asChild variant="link" className="mt-4 h-auto px-0">
              <Link to={to}>
                {action} <ArrowRight />
              </Link>
            </Button>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
          <div className="min-w-0">
            <h2 className="text-2xl font-semibold">Logística</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Educación Media Técnico Profesional
            </p>
          </div>
          <Button asChild variant="link" className="px-0">
            <Link to="/temario">
              Ver temario <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {SYLLABUS_AREAS.map((area) => (
            <Link
              key={area.id}
              to="/temario"
              search={{ eje: area.id }}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 transition-colors hover:bg-muted/50"
            >
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{area.code}</p>
                <h3 className="mt-1 text-base font-semibold">{area.title}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Especialidades</h2>
        <div className="grid gap-x-10 sm:grid-cols-2">
          {SPECIALTIES.map((spec) => (
            <Link
              to="/especialidades/$especialidad"
              params={{ especialidad: spec.id }}
              key={spec.id}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-border py-5 transition-colors hover:bg-muted/50"
            >
              <div className="min-w-0">
                <h3 className="font-semibold">{spec.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{spec.level}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {spec.active
                    ? "Material de práctica disponible"
                    : "Contenido pendiente de publicación"}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
