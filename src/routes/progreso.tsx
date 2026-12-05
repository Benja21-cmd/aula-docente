import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Flame, Target, Trash2, Trophy, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { AREAS, areaAccent } from "@/data/ecep/areas";
import { PUNTUABLES } from "@/data/bank";
import { dominio, hoy, nivelDe, rachaDias, reiniciarProgreso, useProgreso } from "@/lib/progress";

export const Route = createFileRoute("/progreso")({
  head: () => ({
    meta: [
      { title: "Mi progreso — KRENTIA" },
      {
        name: "description",
        content: "Tu nivel, tu racha de estudio y tu dominio por eje temático de la ECEP.",
      },
      { property: "og:title", content: "Mi progreso — KRENTIA" },
      { property: "og:description", content: "Mira cuánto has avanzado y qué te falta reforzar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgresoPage,
});

function ultimosDias(n: number) {
  const out: { clave: string; letra: string }[] = [];
  const base = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(base.getDate() - i);
    out.push({ clave: hoy(d), letra: ["D", "L", "M", "M", "J", "V", "S"][d.getDay()]! });
  }
  return out;
}

function ProgresoPage() {
  const p = useProgreso();
  const [listo, setListo] = useState(false);
  const [borrar, setBorrar] = useState(false);
  useEffect(() => setListo(true), []);

  const nivel = nivelDe(p.xp);
  const racha = rachaDias(p.dias);
  const ids = PUNTUABLES.map((q) => q.id);
  const global = dominio(p, ids);
  const precision = global.respondidas
    ? Math.round((global.acertadas / global.respondidas) * 100)
    : 0;
  const esTope = nivel.hasta === nivel.desde;
  const avance = esTope ? 100 : ((p.xp - nivel.desde) / (nivel.hasta - nivel.desde)) * 100;
  const dias = ultimosDias(14);

  if (!listo) return <div className="min-h-[60vh]" aria-busy="true" />;

  const vacio = global.respondidas === 0 && p.ensayos.length === 0;

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Mi progreso</h1>
        <p className="text-muted-foreground">
          Se guarda en este dispositivo: no necesitas crear una cuenta.
        </p>
      </header>

      <section className="space-y-4 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-4">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-primary-foreground">
            {nivel.nivel}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Nivel {nivel.nivel}
            </p>
            <p className="text-xl font-bold leading-tight">{nivel.nombre}</p>
          </div>
        </div>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(avance)}
          aria-label="Avance al siguiente nivel"
          className="h-3 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${avance}%` }}
          />
        </div>
        <p className="text-sm text-muted-foreground">
          {esTope
            ? "Alcanzaste el nivel máximo."
            : `${p.xp} / ${nivel.hasta} XP para el siguiente nivel`}
        </p>
      </section>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Dato
          icono={<Flame className="h-5 w-5" />}
          valor={`${racha}`}
          etiqueta={racha === 1 ? "día de racha" : "días de racha"}
          tono="highlight"
        />
        <Dato
          icono={<Zap className="h-5 w-5" />}
          valor={`${p.xp}`}
          etiqueta="XP total"
          tono="primary"
        />
        <Dato
          icono={<Target className="h-5 w-5" />}
          valor={`${precision}%`}
          etiqueta="de aciertos"
          tono="success"
        />
        <Dato
          icono={<Trophy className="h-5 w-5" />}
          valor={`${global.dominadas}`}
          etiqueta="preguntas dominadas"
          tono="primary"
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">Últimas dos semanas</h2>
        <ul
          className="grid grid-cols-14 gap-1.5"
          style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}
        >
          {dias.map(({ clave, letra }) => {
            const activo = p.dias.includes(clave);
            return (
              <li key={clave} className="flex flex-col items-center gap-1">
                <span
                  className={`aspect-square w-full rounded-md ${activo ? "bg-success" : "bg-muted"}`}
                  role="img"
                  aria-label={`${clave}: ${activo ? "estudiaste" : "sin actividad"}`}
                />
                <span className="text-[10px] font-semibold text-muted-foreground">{letra}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold">Dominio por eje</h2>
        {vacio && (
          <p className="rounded-xl bg-surface p-4 text-sm text-muted-foreground">
            Aún no hay datos. Responde una ronda de práctica y aquí aparecerá tu avance.
          </p>
        )}
        <ul className="space-y-4">
          {AREAS.map((a) => {
            const d = dominio(
              p,
              PUNTUABLES.filter((q) => q.a === a.id).map((q) => q.id),
            );
            const pctDom = d.total ? (d.dominadas / d.total) * 100 : 0;
            const pctVistas = d.total ? (d.respondidas / d.total) * 100 : 0;
            return (
              <li key={a.id} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold">{a.nombre}</span>
                  <span className="shrink-0 tabular-nums text-muted-foreground">
                    {d.dominadas}/{d.total}
                  </span>
                </div>
                <div className="relative h-3 overflow-hidden rounded-full bg-muted">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full opacity-35"
                    style={{ width: `${pctVistas}%`, background: areaAccent(a.hue) }}
                  />
                  <div
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{ width: `${pctDom}%`, background: areaAccent(a.hue) }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
        <p className="text-xs text-muted-foreground">
          Barra suave: preguntas ya vistas. Barra fuerte: dominadas (acertadas dos veces seguidas).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">Ensayos rendidos</h2>
        {p.ensayos.length === 0 ? (
          <div className="space-y-3 rounded-xl bg-surface p-4">
            <p className="text-sm text-muted-foreground">
              Todavía no rindes ningún ensayo cronometrado.
            </p>
            <Button asChild variant="outline">
              <Link to="/ensayo">
                Rendir un ensayo <ArrowRight />
              </Link>
            </Button>
          </div>
        ) : (
          <ul className="space-y-2">
            {p.ensayos.map((e) => {
              const pct = Math.round((e.correctas / e.total) * 100);
              return (
                <li
                  key={e.id}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-3"
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                      pct >= 60
                        ? "bg-success/15 text-success"
                        : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    {pct}%
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">
                      {e.anio === "mixto" ? "Ensayo mixto" : `Prueba ${e.anio}`}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {e.correctas}/{e.total} correctas ·{" "}
                      {new Date(e.fecha).toLocaleDateString("es-CL")}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {!vacio && (
        <section className="border-t border-border pt-6">
          {borrar ? (
            <div className="space-y-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4">
              <p className="text-sm">
                Se borrarán tu nivel, racha, errores y ensayos de este dispositivo. No se puede
                deshacer.
              </p>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setBorrar(false)}>
                  Cancelar
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => {
                    reiniciarProgreso();
                    setBorrar(false);
                  }}
                >
                  Sí, borrar todo
                </Button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setBorrar(true)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" /> Reiniciar mi progreso
            </button>
          )}
        </section>
      )}
    </div>
  );
}

function Dato({
  icono,
  valor,
  etiqueta,
  tono,
}: {
  icono: React.ReactNode;
  valor: string;
  etiqueta: string;
  tono: "primary" | "highlight" | "success";
}) {
  const clases = {
    primary: "bg-primary-soft text-primary",
    highlight: "bg-highlight-soft text-highlight-foreground",
    success: "bg-success/10 text-success",
  }[tono];
  return (
    <div className="space-y-2 rounded-2xl border border-border bg-card p-4">
      <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${clases}`}>
        {icono}
      </span>
      <p className="text-2xl font-bold tabular-nums leading-none">{valor}</p>
      <p className="text-xs font-semibold text-muted-foreground">{etiqueta}</p>
    </div>
  );
}
