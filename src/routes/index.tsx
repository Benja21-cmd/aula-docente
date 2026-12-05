import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Flame,
  Lightbulb,
  ListChecks,
  RotateCcw,
  Timer,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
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

function Anillo({ pct }: { pct: number }) {
  const r = 44;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-20 w-20 shrink-0" role="img" aria-label={`${pct}% dominado`}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" strokeWidth="10" className="stroke-border" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct / 100)}
          className="stroke-highlight transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="text-lg font-bold tabular-nums">{pct}%</span>
        <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
          dominado
        </span>
      </span>
    </div>
  );
}

function Index() {
  const progreso = useProgreso();
  const [listo, setListo] = useState(false);
  useEffect(() => setListo(true), []);

  const ids = PUNTUABLES.map((q) => q.id);
  const dom = dominio(progreso, ids);
  const racha = rachaDias(progreso.dias);
  const nivel = nivelDe(progreso.xp);
  const pct = dom.total ? Math.round((dom.dominadas / dom.total) * 100) : 0;
  const errores = ids.filter(
    (id) => progreso.respuestas[id] && !progreso.respuestas[id]!.ok,
  ).length;
  const conProgreso = listo && (dom.respondidas > 0 || progreso.ensayos.length > 0);

  return (
    <div className="space-y-10 sm:space-y-14">
      <section className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary-soft via-background to-highlight-soft px-5 py-8 sm:px-10 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-highlight/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-12 h-56 w-56 rounded-full bg-primary/15 blur-3xl"
        />
        <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
          <div>
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-card px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary shadow-sm">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-highlight" />
              Liceo TP · Administración, Logística
            </p>
            <h1 className="mt-4 max-w-xl text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
              Prepara la ECEP practicando con preguntas reales
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-muted-foreground">
              La ECEP es la Evaluación de Conocimientos Específicos y Pedagógicos. Aquí practicas
              con las pruebas anteriores, entiendes cada respuesta y mides tu avance antes del día
              del examen.
            </p>
            <div className="mt-6 grid gap-3 min-[420px]:grid-cols-2 sm:flex">
              <Button asChild variant="highlight" className="h-13 px-6 text-base font-bold">
                <Link to="/practicar" search={{ modo: "rapida" }}>
                  Empezar ronda rápida <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-13 bg-card px-6 text-base">
                <Link to="/ensayo">Rendir un ensayo</Link>
              </Button>
            </div>
          </div>

          <ul className="grid gap-3">
            {[
              {
                icono: ListChecks,
                clase: "bg-primary-soft text-primary",
                titulo: `${PUNTUABLES.length} preguntas reales`,
                texto: `De ${ANIOS.length} pruebas (${ANIOS[0]}–${ANIOS[ANIOS.length - 1]}), ordenadas en ${AREAS.length} ejes de contenido.`,
              },
              {
                icono: Lightbulb,
                clase: "bg-highlight-soft text-highlight-foreground",
                titulo: "Cada respuesta, explicada",
                texto:
                  "Corrección al instante y explicación paso a paso, no solo la letra correcta.",
              },
              {
                icono: Timer,
                clase: "bg-success/10 text-success",
                titulo: "Ensayos con reloj",
                texto: "Rinde una prueba completa y descubre en qué eje te conviene reforzar.",
              },
            ].map(({ icono: Icono, clase, titulo, texto }) => (
              <li
                key={titulo}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card/90 p-4 shadow-sm"
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${clase}`}
                >
                  <Icono className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-bold">{titulo}</span>
                  <span className="mt-0.5 block text-sm leading-6 text-muted-foreground">
                    {texto}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {conProgreso && (
        <section
          aria-label="Tu avance"
          className="flex flex-wrap items-center gap-x-6 gap-y-4 rounded-2xl border border-border bg-card p-4 sm:p-5"
        >
          <Anillo pct={pct} />
          <div className="min-w-0 flex-1 space-y-1.5 text-sm font-semibold">
            <p className="text-base font-bold">
              {dom.dominadas} de {dom.total} dominadas
            </p>
            <p className="flex items-center gap-1.5 text-highlight-foreground">
              <Flame className="h-4 w-4 text-highlight" aria-hidden="true" /> {racha}{" "}
              {racha === 1 ? "día" : "días"} de racha
            </p>
            <p className="flex items-center gap-1.5 text-primary">
              <Zap className="h-4 w-4" aria-hidden="true" /> Nivel {nivel.nivel} · {nivel.nombre}
            </p>
          </div>
          <Button asChild variant="highlight" className="h-11 w-full sm:w-auto">
            <Link to="/practicar" search={{ modo: "rapida" }}>
              Seguir practicando <ArrowRight />
            </Link>
          </Button>
        </section>
      )}

      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">¿Qué quieres hacer hoy?</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Link
            to="/practicar"
            search={{ modo: "rapida" }}
            className="flex flex-col gap-3 rounded-2xl bg-highlight-soft p-4 transition-transform hover:-translate-y-0.5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-highlight text-highlight-foreground">
              <Zap className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-bold">Ronda rápida</span>
              <span className="block text-xs leading-5 text-muted-foreground">
                10 preguntas, unos 5 minutos
              </span>
            </span>
          </Link>
          <Link
            to="/practicar"
            search={{ modo: "errores" }}
            className="flex flex-col gap-3 rounded-2xl bg-destructive/10 p-4 transition-transform hover:-translate-y-0.5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive text-white">
              <RotateCcw className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-bold">Repasar errores</span>
              <span className="block text-xs leading-5 text-muted-foreground">
                {listo && errores > 0 ? `${errores} por reforzar` : "Aquí van las que falles"}
              </span>
            </span>
          </Link>
          <Link
            to="/ensayo"
            className="flex flex-col gap-3 rounded-2xl bg-success/10 p-4 transition-transform hover:-translate-y-0.5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-success text-white">
              <Timer className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-bold">Ensayo con reloj</span>
              <span className="block text-xs leading-5 text-muted-foreground">
                Una prueba real o mixta de 60
              </span>
            </span>
          </Link>
          <Link
            to="/biblioteca"
            className="flex flex-col gap-3 rounded-2xl bg-primary-soft p-4 transition-transform hover:-translate-y-0.5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-bold">Estudiar fichas</span>
              <span className="block text-xs leading-5 text-muted-foreground">
                Lo esencial de cada eje
              </span>
            </span>
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">Practica por eje</h2>
          <p className="text-sm text-muted-foreground">
            Elige el contenido que más necesitas reforzar.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {AREAS.map((a) => {
            const delEje = PUNTUABLES.filter((q) => q.a === a.id).map((q) => q.id);
            const d = dominio(progreso, delEje);
            const w = d.total ? Math.round((d.dominadas / d.total) * 100) : 0;
            return (
              <li key={a.id}>
                <Link
                  to="/practicar"
                  search={{ eje: a.id }}
                  className="flex h-full flex-col gap-3 rounded-2xl p-4 transition-transform hover:-translate-y-0.5"
                  style={{ background: areaSoft(a.hue) }}
                >
                  <span
                    className="text-sm font-bold leading-snug"
                    style={{ color: areaAccent(a.hue) }}
                  >
                    {a.nombre}
                  </span>
                  <span className="mt-auto space-y-1.5">
                    <span className="block h-1.5 overflow-hidden rounded-full bg-foreground/10">
                      <span
                        className="block h-full rounded-full"
                        style={{ width: `${w}%`, background: areaAccent(a.hue) }}
                      />
                    </span>
                    <span className="block text-xs tabular-nums text-muted-foreground">
                      {d.dominadas} de {d.total} dominadas
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">Rinde una prueba completa</h2>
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

      <section className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
        <p className="text-sm text-muted-foreground">
          Hoy disponible: <strong className="text-foreground">Administración · Logística</strong>.{" "}
          {SPECIALTIES.filter((s) => !s.active).length} especialidades más están en preparación.
        </p>
        <Button asChild variant="outline" className="h-10">
          <Link to="/especialidades">
            Ver especialidades <ArrowRight />
          </Link>
        </Button>
      </section>
    </div>
  );
}
