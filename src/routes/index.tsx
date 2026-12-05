import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ClipboardCheck,
  Timer,
} from "lucide-react";
import { SAMPLE_QUESTIONS, SPECIALTIES, SYLLABUS_AREAS } from "@/data/logistics-pilot";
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

const STUDY_STEPS = [
  {
    number: "01",
    title: "Comprende",
    description: "Estudia fichas breves con los conceptos clave de cada eje temático.",
    action: "Revisar el temario",
    to: "/temario",
    icon: BookOpen,
    rule: "border-primary",
    accent: "bg-primary-soft text-primary",
  },
  {
    number: "02",
    title: "Practica",
    description: "Responde ejercicios y entiende cada alternativa con una explicación inmediata.",
    action: "Resolver ejercicios",
    to: "/practicar",
    icon: ClipboardCheck,
    rule: "border-highlight",
    accent: "bg-highlight-soft text-highlight-foreground",
  },
  {
    number: "03",
    title: "Comprueba",
    description: "Rinde un ensayo con tiempo y revisa tus resultados para decidir qué reforzar.",
    action: "Rendir un ensayo",
    to: "/ensayo",
    icon: Timer,
    rule: "border-success",
    accent: "bg-primary-soft text-success",
  },
] as const;

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;
const PRACTICE_PREVIEW = SAMPLE_QUESTIONS.find((question) => question.id === "q-2024-01");

function Index() {
  return (
    <div className="space-y-16 sm:space-y-20">
      <section className="overflow-hidden rounded-lg bg-foreground text-background">
        <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)]">
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-14 lg:py-16">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-0.5 w-10 bg-highlight" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-background/70">
                Evaluación ECEP
              </p>
            </div>
            <h1 className="mt-6 max-w-xl text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-[3.35rem]">
              Una forma más clara de preparar la evaluación docente
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-background/75">
              Estudia por especialidad, practica con retroalimentación y mide tu preparación con
              ensayos cronometrados.
            </p>
            <div className="mt-8 grid gap-3 min-[420px]:grid-cols-2 sm:flex">
              <Button asChild variant="highlight" className="h-12 px-6">
                <Link to="/practicar">
                  Practicar ahora <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                variant="ghost"
                className="h-12 border border-background/30 px-6 text-background hover:bg-background/10 hover:text-background"
              >
                <Link to="/especialidades">Explorar especialidades</Link>
              </Button>
            </div>
            <div className="mt-10 border-t border-background/15 pt-5 text-sm text-background/70">
              <span className="font-semibold text-background">Disponible ahora:</span> Logística ·
              Educación Media Técnico Profesional
            </div>
          </div>

          {PRACTICE_PREVIEW && (
            <div className="flex items-center border-t border-background/15 px-5 py-8 sm:px-10 lg:border-l lg:border-t-0 lg:py-12">
              <div className="w-full rounded-lg border border-background/10 bg-background p-5 text-foreground sm:p-7">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                      Así se practica
                    </p>
                    <h2 className="mt-2 text-xl font-semibold">Ejemplo de ejercicio</h2>
                  </div>
                  <span className="shrink-0 rounded bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary">
                    {PRACTICE_PREVIEW.year}
                  </span>
                </div>

                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-xs font-medium text-muted-foreground">
                    Gestión de Bodegas e Inventarios
                  </p>
                  <p className="mt-3 text-sm font-medium leading-6 sm:text-base sm:leading-7">
                    {PRACTICE_PREVIEW.prompt}
                  </p>
                  <div className="mt-5 grid gap-2">
                    {PRACTICE_PREVIEW.options.map((option, index) => {
                      const correct = index === PRACTICE_PREVIEW.correctIndex;
                      return (
                        <div
                          key={option}
                          className={`flex items-center gap-3 rounded-md border px-3 py-2.5 text-sm ${
                            correct ? "border-success bg-surface" : "border-border"
                          }`}
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded text-xs font-semibold ${
                              correct
                                ? "bg-success text-success-foreground"
                                : "bg-primary-soft text-foreground"
                            }`}
                          >
                            {correct ? <Check className="h-4 w-4" /> : OPTION_LETTERS[index]}
                          </span>
                          <span className="min-w-0">{option}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-5 border-l-2 border-success bg-surface px-4 py-3">
                    <p className="text-xs font-semibold text-success">Respuesta correcta</p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {PRACTICE_PREVIEW.explanation}
                    </p>
                  </div>
                  <Button asChild variant="link" className="mt-4 h-auto px-0">
                    <Link
                      to="/practicar"
                      search={{ especialidad: "logistica-tp", eje: PRACTICE_PREVIEW.areaId }}
                    >
                      Resolver más ejercicios <ArrowRight />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-border py-10 sm:py-12">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.75fr] lg:gap-14">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              Tu ruta de estudio
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight">
              Del temario al ensayo, sin saltar pasos.
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Cada actividad tiene un propósito: entender, aplicar y reconocer qué necesitas
              reforzar.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
            {STUDY_STEPS.map(({ number, title, description, action, to, icon: Icon, rule, accent }) => (
              <article key={to} className={`flex min-w-0 flex-col border-t-2 pt-5 ${rule}`}>
                <div className="flex items-center justify-between gap-3">
                  <span className={`grid h-10 w-10 place-items-center rounded-md ${accent}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-muted-foreground">{number}</span>
                </div>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{description}</p>
                <Button asChild variant="link" className="mt-5 h-auto justify-start px-0">
                  <Link to={to}>
                    {action} <ArrowRight />
                  </Link>
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="logistica-title">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              Especialidad disponible
            </p>
            <h2 id="logistica-title" className="mt-3 text-3xl font-semibold">
              Logística
            </h2>
          </div>
          <Button asChild variant="link" className="px-0">
            <Link to="/especialidades/$especialidad" params={{ especialidad: "logistica-tp" }}>
              Ver especialidad <ArrowUpRight />
            </Link>
          </Button>
        </div>

        <div className="mt-7 overflow-hidden rounded-lg border border-border">
          <div className="grid lg:grid-cols-[0.78fr_1.22fr]">
            <div className="flex flex-col bg-primary-soft p-6 sm:p-8">
              <span className="w-fit rounded bg-background px-2.5 py-1 text-xs font-semibold text-primary">
                Educación Media TP
              </span>
              <h3 className="mt-6 text-2xl font-semibold">Cuatro ejes, una sola ruta.</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Revisa cada contenido, practica por eje y utiliza el ensayo para consolidar lo
                aprendido.
              </p>
              <dl className="mt-7 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-primary/15 pt-6">
                <div>
                  <dt className="text-xs text-muted-foreground">Ejes de estudio</dt>
                  <dd className="mt-1 text-2xl font-semibold text-primary">04</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Material ECEP</dt>
                  <dd className="mt-1 text-lg font-semibold text-primary">2018—2024</dd>
                </div>
              </dl>
              <Button asChild className="mt-8 h-11 w-fit px-5">
                <Link to="/temario" search={{ especialidad: "logistica-tp" }}>
                  Comenzar por el temario <ArrowRight />
                </Link>
              </Button>
            </div>

            <div className="divide-y divide-border bg-background">
              {SYLLABUS_AREAS.map((area) => (
                <Link
                  key={area.id}
                  to="/temario"
                  search={{ especialidad: "logistica-tp", eje: area.id }}
                  className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-5 py-5 transition-colors hover:bg-primary-soft/60 sm:px-7"
                >
                  <span className="rounded bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary">
                    {area.code}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold sm:text-base">{area.title}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground sm:text-sm">
                      {area.description}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-8 border-t border-border pt-10 lg:grid-cols-[0.75fr_1.75fr] lg:gap-14">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
            Otras especialidades
          </p>
          <h2 className="mt-3 text-2xl font-semibold">La preparación sigue creciendo.</h2>
          <Button asChild variant="outline" className="mt-5 h-10">
            <Link to="/especialidades">
              Ver directorio <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="grid gap-x-8 sm:grid-cols-3">
          {SPECIALTIES.filter((specialty) => !specialty.active).map((specialty) => (
            <div key={specialty.id} className="border-t border-border py-5">
              <h3 className="font-semibold">{specialty.name}</h3>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{specialty.level}</p>
              <p className="mt-4 text-xs font-medium text-muted-foreground">
                Contenido en preparación
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
