import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ClipboardCheck, Flame, Timer, Zap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { PreguntaCard } from "@/components/ecep/PreguntaCard";
import { Button } from "@/components/ui/button";
import { ANIOS, BANCO, PUNTUABLES } from "@/data/bank";
import { AREAS, areaAccent, areaSoft } from "@/data/ecep/areas";
import { SPECIALTIES } from "@/data/specialties";
import { dominio, nivelDe, rachaDias, useProgreso } from "@/lib/progress";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KRENTIA — Prepara la ECEP practicando con preguntas reales" },
      {
        name: "description",
        content:
          "Estudia por eje, practica con preguntas reales de la ECEP y rinde ensayos cronometrados con explicación paso a paso.",
      },
      { property: "og:title", content: "KRENTIA — Prepara la ECEP practicando" },
      {
        property: "og:description",
        content:
          "Preguntas reales de la Evaluación de Conocimientos Específicos y Pedagógicos, con corrección inmediata.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PASOS = [
  {
    n: "01",
    titulo: "Comprende",
    texto: "Fichas cortas con lo esencial de cada eje: reglas, fórmulas y errores típicos.",
    accion: "Ir a estudiar",
    to: "/biblioteca",
    icono: BookOpen,
    clase: "bg-primary-soft text-primary",
  },
  {
    n: "02",
    titulo: "Practica",
    texto: "Rondas rápidas de a una pregunta, con corrección y explicación en el acto.",
    accion: "Empezar una ronda",
    to: "/practicar",
    icono: ClipboardCheck,
    clase: "bg-highlight-soft text-highlight-foreground",
  },
  {
    n: "03",
    titulo: "Comprueba",
    texto: "Rinde una prueba real con reloj y descubre en qué eje tienes que reforzar.",
    accion: "Rendir un ensayo",
    to: "/ensayo",
    icono: Timer,
    clase: "bg-success/10 text-success",
  },
] as const;

function Index() {
  const progreso = useProgreso();
  const [listo, setListo] = useState(false);
  useEffect(() => setListo(true), []);

  // Una pregunta de ejemplo, fija para que el servidor y el cliente coincidan.
  const ejemplo = useMemo(
    () =>
      PUNTUABLES.filter((q) => q.y === 2024 && q.m === "t" && !q.obs).sort((a, b) => a.n - b.n)[0],
    [],
  );
  const [elegida, setElegida] = useState<number | null>(null);

  const dom = dominio(
    progreso,
    PUNTUABLES.map((q) => q.id),
  );
  const racha = rachaDias(progreso.dias);
  const nivel = nivelDe(progreso.xp);
  const conProgreso = listo && (dom.respondidas > 0 || progreso.ensayos.length > 0);

  return (
    <div className="space-y-14 sm:space-y-20">
      <section className="overflow-hidden rounded-3xl bg-foreground text-background">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="flex flex-col justify-center px-5 py-9 sm:px-10 sm:py-14">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-background/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-background/80">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-highlight" />
              ECEP · Logística TP
            </p>
            <h1 className="mt-5 max-w-xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
              Aprueba la ECEP practicando con preguntas reales
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-background/75">
              Una pregunta a la vez, con corrección inmediata y explicación paso a paso. Pensado
              para estudiar desde el celular, en pocos minutos al día.
            </p>
            <div className="mt-7 grid gap-3 min-[420px]:grid-cols-2 sm:flex">
              <Button asChild variant="highlight" className="h-13 px-6 text-base font-bold">
                <Link to="/practicar">
                  Ronda rápida <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                variant="ghost"
                className="h-13 border border-background/30 px-6 text-base text-background hover:bg-background/10 hover:text-background"
              >
                <Link to="/ensayo">Rendir un ensayo</Link>
              </Button>
            </div>
            <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-background/15 pt-6">
              <div>
                <dd className="text-2xl font-bold tabular-nums sm:text-3xl">{PUNTUABLES.length}</dd>
                <dt className="text-xs text-background/65">preguntas reales</dt>
              </div>
              <div>
                <dd className="text-2xl font-bold tabular-nums sm:text-3xl">{ANIOS.length}</dd>
                <dt className="text-xs text-background/65">
                  pruebas ({ANIOS[0]}–{ANIOS[ANIOS.length - 1]})
                </dt>
              </div>
              <div>
                <dd className="text-2xl font-bold tabular-nums sm:text-3xl">{AREAS.length}</dd>
                <dt className="text-xs text-background/65">ejes de estudio</dt>
              </div>
            </dl>
          </div>

          {ejemplo && (
            <div className="border-t border-background/15 bg-surface p-4 text-foreground sm:p-8 lg:border-l lg:border-t-0">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                Pruébalo: así se practica
              </p>
              <PreguntaCard q={ejemplo} elegida={elegida} onElegir={setElegida} revelar />
              {elegida !== null && (
                <Button asChild variant="highlight" className="mt-4 h-12 w-full font-bold">
                  <Link to="/practicar">
                    Seguir practicando <ArrowRight />
                  </Link>
                </Button>
              )}
            </div>
          )}
        </div>
      </section>

      {conProgreso && (
        <section
          aria-label="Tu avance"
          className="grid gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-[1fr_auto] sm:items-center sm:p-5"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
            <span className="flex items-center gap-1.5 text-highlight-foreground">
              <Flame className="h-5 w-5 text-highlight" aria-hidden="true" /> {racha}{" "}
              {racha === 1 ? "día" : "días"} de racha
            </span>
            <span className="flex items-center gap-1.5 text-primary">
              <Zap className="h-5 w-5" aria-hidden="true" /> Nivel {nivel.nivel}: {nivel.nombre}
            </span>
            <span className="text-muted-foreground">
              {dom.dominadas} de {dom.total} dominadas
            </span>
          </div>
          <Button asChild variant="highlight" className="h-11">
            <Link to="/practicar">
              Seguir donde quedé <ArrowRight />
            </Link>
          </Button>
        </section>
      )}

      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">Elige un eje y practica</h2>
          <p className="text-muted-foreground">Las preguntas de la ECEP agrupadas por contenido.</p>
        </div>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {AREAS.map((a) => (
            <li key={a.id}>
              <Link
                to="/practicar"
                search={{ eje: a.id }}
                className="flex h-full flex-col gap-3 rounded-2xl border-2 p-4 transition-transform hover:-translate-y-0.5"
                style={{ background: areaSoft(a.hue), borderColor: "transparent" }}
              >
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold text-white"
                  style={{ background: areaAccent(a.hue) }}
                  aria-hidden="true"
                >
                  {PUNTUABLES.filter((q) => q.a === a.id).length}
                </span>
                <span
                  className="text-sm font-bold leading-snug"
                  style={{ color: areaAccent(a.hue) }}
                >
                  {a.nombre}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl font-bold tracking-tight">Así se aprende aquí</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {PASOS.map(({ n, titulo, texto, accion, to, icono: Icono, clase }) => (
            <li
              key={n}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5"
            >
              <div className="flex items-center justify-between">
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${clase}`}>
                  <Icono className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-bold text-muted-foreground">{n}</span>
              </div>
              <div className="flex-1 space-y-1">
                <h3 className="text-lg font-bold">{titulo}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{texto}</p>
              </div>
              <Link
                to={to}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary"
              >
                {accion} <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Rinde una prueba completa</h2>
        <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {ANIOS.slice()
            .reverse()
            .map((y) => (
              <Link
                key={y}
                to="/ensayo"
                search={{ anio: y }}
                className="flex min-w-28 shrink-0 flex-col items-center gap-1 rounded-2xl border-2 border-border bg-card px-5 py-4 transition-colors hover:border-primary"
              >
                <span className="text-2xl font-bold tabular-nums">{y}</span>
                <span className="text-xs text-muted-foreground">
                  {BANCO.filter((q) => q.y === y && !q.x).length} preguntas
                </span>
              </Link>
            ))}
        </div>
      </section>

      <section className="grid gap-6 border-t border-border pt-10 lg:grid-cols-[0.75fr_1.75fr] lg:gap-14">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Otras especialidades
          </p>
          <h2 className="mt-3 text-2xl font-bold">La preparación sigue creciendo.</h2>
          <Button asChild variant="outline" className="mt-5 h-10">
            <Link to="/especialidades">
              Ver directorio <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="grid gap-x-8 sm:grid-cols-3">
          {SPECIALTIES.filter((s) => !s.active).map((s) => (
            <div key={s.id} className="border-t border-border py-5">
              <h3 className="font-semibold">{s.name}</h3>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{s.level}</p>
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
