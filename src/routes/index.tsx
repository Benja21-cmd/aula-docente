import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Flame, RotateCcw, Timer, Zap } from "lucide-react";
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
    <div className="relative h-28 w-28 shrink-0" role="img" aria-label={`${pct}% dominado`}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          strokeWidth="9"
          className="stroke-background/15"
        />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct / 100)}
          className="stroke-highlight transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="text-2xl font-bold tabular-nums">{pct}%</span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-background/65">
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
      <section className="overflow-hidden rounded-3xl bg-foreground text-background">
        <div className="grid items-center gap-7 px-5 py-8 sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14">
          <div>
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-background/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-background/80">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-highlight" />
              ECEP · Logística TP
            </p>
            <h1 className="mt-4 max-w-xl text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
              {conProgreso ? "Sigue donde quedaste" : "Practica la ECEP, una pregunta a la vez"}
            </h1>
            <p className="mt-3 max-w-lg text-base leading-7 text-background/75">
              {conProgreso
                ? `Llevas ${dom.dominadas} de ${dom.total} preguntas dominadas. Unos minutos hoy suman.`
                : `${PUNTUABLES.length} preguntas reales de ${ANIOS.length} pruebas, con corrección inmediata y explicación paso a paso.`}
            </p>
            <div className="mt-6 grid gap-3 min-[420px]:grid-cols-2 sm:flex">
              <Button asChild variant="highlight" className="h-13 px-6 text-base font-bold">
                <Link to="/practicar" search={{ modo: "rapida" }}>
                  {conProgreso ? "Practicar ahora" : "Empezar ronda rápida"} <ArrowRight />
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
          </div>

          <div className="flex items-center gap-5 rounded-2xl bg-background/8 p-4 sm:p-5 lg:flex-col lg:items-start lg:gap-4">
            <Anillo pct={pct} />
            <ul className="space-y-2 text-sm font-semibold">
              <li className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-highlight" aria-hidden="true" />
                {racha} {racha === 1 ? "día" : "días"} de racha
              </li>
              <li className="flex items-start gap-2">
                <Zap className="mt-0.5 h-4 w-4 shrink-0 text-highlight" aria-hidden="true" />
                <span>
                  Nivel {nivel.nivel}
                  <span className="block text-xs font-normal text-background/65">
                    {nivel.nombre}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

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
