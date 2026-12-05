import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CheckCircle2, Lock, Timer, Zap } from "lucide-react";
import { useState } from "react";
import { SPECIALTIES, SYLLABUS_AREAS } from "@/data/logistics-pilot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Inicio — RutaDocente · Piloto Logística TP" },
      {
        name: "description",
        content: "Panel de entrenamiento docente para Liceo Técnico Profesional Mención Logística.",
      },
      { property: "og:title", content: "RutaDocente · Piloto Logística TP" },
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
  const [showSpecialties, setShowSpecialties] = useState(false);
  const overallProgress = Math.round(
    SYLLABUS_AREAS.reduce((acc, area) => acc + area.progress, 0) / SYLLABUS_AREAS.length,
  );

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl space-y-3">
            <button
              type="button"
              onClick={() => setShowSpecialties((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-bold text-secondary-foreground transition-colors hover:bg-secondary/80"
            >
              <span className="h-2 w-2 rounded-full bg-success" />
              Piloto activo: Liceo TP · Logística
              <span className="text-muted-foreground">({showSpecialties ? "ocultar" : "ver otras"})</span>
            </button>

            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Entrena tu prueba docente como si sacaras licencia
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Repasa los temarios ministeriales 2018–2024, practica con ejercicios ágiles y mide tu
              avance real antes de la evaluación.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/practicar"
                className="btn-tactile inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
              >
                <Zap className="h-4 w-4" />
                Iniciar práctica rápida
              </Link>
              <Link
                to="/ensayo"
                className="inline-flex items-center gap-2 rounded-2xl border border-border bg-background px-5 py-3 text-sm font-bold text-foreground transition-colors hover:bg-muted"
              >
                <Timer className="h-4 w-4 text-primary" />
                Simular ensayo
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-muted/60 p-4 md:flex-col md:items-center md:px-6 md:py-5 md:text-center">
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-primary/20 bg-card">
              <span className="font-display text-2xl font-extrabold text-primary">{overallProgress}%</span>
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">Preparación global</p>
              <p className="text-xs text-muted-foreground">140 preguntas · 2018–2024</p>
            </div>
          </div>
        </div>

        {showSpecialties && (
          <div className="mt-6 grid gap-2.5 border-t border-border pt-5 sm:grid-cols-2 lg:grid-cols-4">
            {SPECIALTIES.map((spec) => (
              <div
                key={spec.id}
                className={`flex items-center justify-between rounded-xl border p-3 text-left ${
                  spec.active
                    ? "border-primary bg-secondary/60"
                    : "border-border bg-muted/40 opacity-75"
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
        )}
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Link to="/practicar" className="card-interactive flex flex-col justify-between p-5">
          <div className="space-y-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
              <Zap className="h-5 w-5" />
            </span>
            <h2 className="text-lg font-bold">Práctica ágil</h2>
            <p className="text-sm text-muted-foreground">
              Preguntas breves con corrección al instante y espacio para explicación pedagógica.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
            Practicar ahora <ArrowRight className="h-4 w-4" />
          </span>
        </Link>

        <Link to="/temario" className="card-interactive flex flex-col justify-between p-5">
          <div className="space-y-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <BookOpen className="h-5 w-5" />
            </span>
            <h2 className="text-lg font-bold">Temario 2018–2024</h2>
            <p className="text-sm text-muted-foreground">
              Estudia los 4 ejes de Logística TP con fichas clave ordenadas por frecuencia.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
            Explorar temario <ArrowRight className="h-4 w-4" />
          </span>
        </Link>

        <Link to="/ensayo" className="card-interactive flex flex-col justify-between p-5">
          <div className="space-y-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-success/15 text-success">
              <Timer className="h-5 w-5" />
            </span>
            <h2 className="text-lg font-bold">Ensayo cronometrado</h2>
            <p className="text-sm text-muted-foreground">
              Simula la prueba real con reloj, navegación por pregunta y diagnóstico final.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
            Comenzar ensayo <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Tu avance por eje temático</h2>
            <p className="text-sm text-muted-foreground">Basado en los temarios oficiales de Logística TP</p>
          </div>
          <Link to="/temario" className="text-sm font-bold text-primary hover:underline">
            Ver todo
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {SYLLABUS_AREAS.map((area) => (
            <Link
              key={area.id}
              to="/temario"
              className="card-interactive flex flex-col gap-3 p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wide text-primary">
                    {area.code} · {area.weight}
                  </span>
                  <h3 className="mt-0.5 text-base font-bold text-foreground">{area.title}</h3>
                </div>
                <span className="rounded-lg bg-muted px-2.5 py-1 text-xs font-bold text-foreground">
                  {area.progress}%
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${area.progress}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                {area.questionCount} preguntas registradas ({area.yearsCovered})
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
