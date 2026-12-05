import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CheckCircle2, Lock, Sparkles, Timer, Zap } from "lucide-react";
import { SPECIALTIES, SYLLABUS_AREAS } from "@/data/logistics-pilot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Inicio — KRENTIA · Piloto Logística TP" },
      {
        name: "description",
        content: "Panel de entrenamiento docente para Liceo Técnico Profesional Mención Logística.",
      },
      { property: "og:title", content: "KRENTIA · Piloto Logística TP" },
      {
        property: "og:description",
        content: "Estudia temarios 2018–2024, practica preguntas y realiza ensayos cronometrados.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="space-y-16">
      <section className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-bold text-secondary-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Piloto activo · Liceo Técnico Profesional · Mención Logística
          </p>

          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Prepara tu prueba docente con práctica ágil y didáctica
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            KRENTIA transforma los temarios y pruebas ministeriales 2018–2024 en un entrenamiento
            claro y lúdico, con la misma lógica rápida que las plataformas para sacar licencia de
            conducir.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to="/practicar"
              className="btn-tactile inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground"
            >
              <Zap className="h-4 w-4" />
              Probar práctica ágil
            </Link>
            <Link
              to="/temario"
              className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card px-6 py-3.5 text-sm font-bold text-foreground transition-colors hover:bg-muted"
            >
              <BookOpen className="h-4 w-4 text-primary" />
              Ver temario 2018–2024
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-7 lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-wide text-primary">
            Así funciona el entrenamiento
          </p>
          <ol className="mt-4 space-y-4">
            <li className="flex gap-3.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-secondary text-xs font-extrabold text-primary">
                1
              </span>
              <div>
                <p className="text-sm font-bold text-foreground">Repasa por eje del temario</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Fichas breves con lo más preguntado entre 2018 y 2024.
                </p>
              </div>
            </li>
            <li className="flex gap-3.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent text-xs font-extrabold text-accent-foreground">
                2
              </span>
              <div>
                <p className="text-sm font-bold text-foreground">Practica con feedback inmediato</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Responde alternativas y revisa la explicación pedagógica al instante.
                </p>
              </div>
            </li>
            <li className="flex gap-3.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-success/15 text-xs font-extrabold text-success">
                3
              </span>
              <div>
                <p className="text-sm font-bold text-foreground">Rinde ensayos cronometrados</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Mide tu nivel real por área antes del día de la evaluación.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        <Link to="/practicar" className="card-interactive flex flex-col justify-between p-6">
          <div className="space-y-2.5">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
              <Zap className="h-5 w-5" />
            </span>
            <h2 className="text-xl font-bold">Práctica ágil</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Ejercicios rápidos por eje con racha, corrección al instante y bloque de explicación.
            </p>
          </div>
          <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary">
            Ir a practicar <ArrowRight className="h-4 w-4" />
          </span>
        </Link>

        <Link to="/temario" className="card-interactive flex flex-col justify-between p-6">
          <div className="space-y-2.5">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <BookOpen className="h-5 w-5" />
            </span>
            <h2 className="text-xl font-bold">Temario 2018–2024</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Estudia los 4 ejes de Logística TP con fichas clave ordenadas por años evaluados.
            </p>
          </div>
          <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary">
            Explorar temario <ArrowRight className="h-4 w-4" />
          </span>
        </Link>

        <Link to="/ensayo" className="card-interactive flex flex-col justify-between p-6">
          <div className="space-y-2.5">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-success/15 text-success">
              <Timer className="h-5 w-5" />
            </span>
            <h2 className="text-xl font-bold">Ensayo cronometrado</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Simula la prueba real con reloj, mapa de preguntas y diagnóstico final por área.
            </p>
          </div>
          <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary">
            Comenzar ensayo <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </section>

      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">Ejes del piloto Logística TP</h2>
            <p className="text-sm text-muted-foreground">
              Estructura basada en los temarios oficiales 2018–2024
            </p>
          </div>
          <Link to="/temario" className="text-sm font-bold text-primary hover:underline">
            Ver temario completo
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {SYLLABUS_AREAS.map((area) => (
            <Link key={area.id} to="/temario" className="card-interactive flex flex-col gap-3 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wide text-primary">
                    {area.code} · {area.weight}
                  </span>
                  <h3 className="mt-0.5 text-base font-bold text-foreground">{area.title}</h3>
                </div>
                <span className="rounded-lg bg-muted px-2.5 py-1 text-xs font-bold text-foreground">
                  {area.questionCount} preg.
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{area.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4 rounded-3xl border border-border bg-card p-6 sm:p-8">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold tracking-tight">Pensada para todas las asignaturas</h2>
          <p className="text-sm text-muted-foreground">
            Partimos con Logística TP como piloto y la arquitectura queda lista para sumar el resto
            de menciones y niveles.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SPECIALTIES.map((spec) => (
            <div
              key={spec.id}
              className={`flex items-center justify-between rounded-2xl border p-4 ${
                spec.active ? "border-primary bg-secondary/60" : "border-border bg-muted/40 opacity-80"
              }`}
            >
              <div>
                <p className="text-sm font-bold text-foreground">{spec.name}</p>
                <p className="text-xs text-muted-foreground">{spec.level}</p>
              </div>
              {spec.active ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
              ) : (
                <Lock className="h-4 w-4 shrink-0 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
