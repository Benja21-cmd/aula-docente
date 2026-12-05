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
          "Temarios, ejercicios y ensayos de conocimientos específicos y pedagógicos organizados por especialidad.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ACTIVITIES = [
  {
    to: "/temario",
    number: "01",
    title: "Material de estudio",
    description: "Conceptos y fichas de repaso por eje temático.",
    action: "Consultar temario",
    rule: "border-primary",
    accent: "text-primary",
  },
  {
    to: "/practicar",
    number: "02",
    title: "Ejercicios",
    description: "Preguntas con alternativas, corrección y explicación de cada respuesta.",
    action: "Practicar",
    rule: "border-highlight",
    accent: "text-highlight",
  },
  {
    to: "/ensayo",
    number: "03",
    title: "Ensayos",
    description: "Evaluación con tiempo y resultados por eje temático.",
    action: "Rendir ensayo",
    rule: "border-success",
    accent: "text-success",
  },
] as const;

function Index() {
  return (
    <div className="space-y-14 sm:space-y-16">
      <section className="rounded-lg border border-border bg-surface px-5 py-8 sm:px-8 sm:py-10">
        <div className="min-w-0">
          <span aria-hidden="true" className="block h-1 w-12 rounded-full bg-highlight" />
          <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
            Preparación para la evaluación docente
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Material de estudio, ejercicios y ensayos de conocimientos específicos y pedagógicos,
            organizados por especialidad.
          </p>
          <div className="mt-7 grid gap-3 min-[400px]:grid-cols-2 sm:flex">
            <Button asChild variant="highlight" className="h-11 px-5">
              <Link to="/practicar">
                Empezar a practicar <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-11 px-5">
              <Link to="/especialidades">Ver especialidades</Link>
            </Button>
          </div>
        </div>
      </section>

      <section aria-label="Material y actividades" className="grid gap-8 md:grid-cols-3 md:gap-10">
        {ACTIVITIES.map(({ to, number, title, description, action, rule, accent }) => (
          <div key={to} className={`flex min-w-0 flex-col items-start border-t-2 pt-5 ${rule}`}>
            <span className={`text-xs font-semibold ${accent}`}>{number}</span>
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
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 transition-colors hover:bg-primary-soft/60"
            >
              <div className="min-w-0">
                <span className="inline-block rounded bg-primary-soft px-2 py-0.5 text-xs font-semibold text-primary">
                  {area.code}
                </span>
                <h3 className="mt-2 text-base font-semibold">{area.title}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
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
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-border py-5 transition-colors hover:bg-primary-soft/60"
            >
              <div className="min-w-0">
                <h3 className="font-semibold">{spec.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{spec.level}</p>
                <p
                  className={`mt-2 text-xs font-semibold ${
                    spec.active ? "text-success" : "text-muted-foreground"
                  }`}
                >
                  {spec.active
                    ? "Material de práctica disponible"
                    : "Contenido pendiente de publicación"}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
