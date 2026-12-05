import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bookmark, Flame, RotateCcw, Shuffle, Trophy, XCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { ContentEmpty } from "@/components/ContentEmpty";
import { ChipEje, PreguntaCard } from "@/components/ecep/PreguntaCard";
import { usePrecargarImagenes } from "@/components/ecep/usePrecarga";
import { Button } from "@/components/ui/button";
import { especialidadValida, getStudyContent, specialtySearch } from "@/data/catalog";
import { AREAS, areaAccent, areaSoft, type AreaId } from "@/data/ecep/areas";
import { ANIOS, PUNTUABLES, conteoPorArea, type Pregunta } from "@/data/bank";
import { alternarMarca, dominio, registrarRespuesta, useProgreso } from "@/lib/progress";
import { armarSesion, candidatas, type Modo } from "@/lib/seleccion";

const ejeIds = AREAS.map((a) => a.id) as [AreaId, ...AreaId[]];

export const Route = createFileRoute("/practicar")({
  validateSearch: specialtySearch.extend({
    eje: z.enum(ejeIds).optional().catch(undefined),
    modo: z.enum(["rapida", "errores", "marcadas"]).optional().catch(undefined),
    anio: z.number().int().optional().catch(undefined),
  }),
  head: () => ({
    meta: [
      { title: "Practicar — KRENTIA · Logística TP" },
      {
        name: "description",
        content:
          "Rondas rápidas de preguntas reales de la ECEP con corrección inmediata y explicación paso a paso.",
      },
      { property: "og:title", content: "Practicar — KRENTIA" },
      {
        property: "og:description",
        content: "Responde preguntas ECEP reales y aprende de cada error.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PracticarPage,
});

function PracticarPage() {
  const search = Route.useSearch();
  const especialidad = especialidadValida(search.especialidad);
  const { specialty, questions } = getStudyContent(especialidad);
  if (!questions.length) return <ContentEmpty name={specialty?.name ?? "esta especialidad"} />;
  return <Practica eje={search.eje} modo={search.modo} anio={search.anio} />;
}

const TAMANOS = [5, 10, 20] as const;

function Practica({
  eje,
  modo,
  anio,
}: {
  eje: AreaId | undefined;
  modo: Modo | undefined;
  anio: number | undefined;
}) {
  const progreso = useProgreso();
  const navigate = Route.useNavigate();
  const [ronda, setRonda] = useState<Pregunta[] | null>(null);
  const [tam, setTam] = useState<(typeof TAMANOS)[number]>(10);
  const modoActual: Modo = modo ?? "rapida";

  const disponibles = useMemo(
    () => candidatas({ modo: modoActual, eje, anio }, progreso).length,
    [modoActual, eje, anio, progreso],
  );

  const ir = (cambios: {
    eje?: AreaId | undefined;
    modo?: Modo | undefined;
    anio?: number | undefined;
  }) =>
    navigate({
      search: (prev) => ({ ...prev, ...cambios }),
      replace: true,
    });

  if (ronda) {
    return (
      <Ronda
        key={ronda.map((q) => q.id).join()}
        preguntas={ronda}
        alSalir={() => setRonda(null)}
        alRepetir={() => setRonda(armarSesion({ modo: modoActual, eje, anio }, progreso, tam))}
      />
    );
  }

  const porArea = conteoPorArea();
  const errores = PUNTUABLES.filter((q) => progreso.respuestas[q.id]?.ok === false).length;
  const total = dominio(
    progreso,
    PUNTUABLES.map((q) => q.id),
  );

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Practicar</h1>
        <p className="text-muted-foreground">
          Preguntas reales de la ECEP, de a una. Respondes, ves si acertaste y entiendes el porqué
          al instante.
        </p>
      </header>

      <section aria-labelledby="que-practicar" className="space-y-3">
        <h2
          id="que-practicar"
          className="text-sm font-bold uppercase tracking-wider text-muted-foreground"
        >
          1 · ¿Qué quieres practicar?
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <OpcionModo
            activo={modoActual === "rapida"}
            onClick={() => ir({ modo: undefined })}
            icono={<Shuffle className="h-5 w-5" />}
            titulo="Ronda mixta"
            detalle="Prioriza lo que aún no ves o fallaste"
          />
          <OpcionModo
            activo={modoActual === "errores"}
            onClick={() => ir({ modo: "errores" })}
            icono={<XCircle className="h-5 w-5" />}
            titulo="Mis errores"
            detalle={`${errores} por repasar`}
            deshabilitado={errores === 0}
          />
          <OpcionModo
            activo={modoActual === "marcadas"}
            onClick={() => ir({ modo: "marcadas" })}
            icono={<Bookmark className="h-5 w-5" />}
            titulo="Marcadas"
            detalle={`${progreso.marcadas.length} guardadas`}
            deshabilitado={progreso.marcadas.length === 0}
          />
        </div>
      </section>

      <section aria-labelledby="eje" className="space-y-3">
        <h2 id="eje" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
          2 · Eje temático
        </h2>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          <Filtro activo={!eje} onClick={() => ir({ eje: undefined })}>
            Todos
          </Filtro>
          {AREAS.map((a) => {
            const d = dominio(
              progreso,
              PUNTUABLES.filter((q) => q.a === a.id).map((q) => q.id),
            );
            return (
              <Filtro
                key={a.id}
                activo={eje === a.id}
                onClick={() => ir({ eje: a.id })}
                color={a.hue}
              >
                {a.corto}
                <span className="ml-1.5 text-[11px] opacity-70">
                  {d.dominadas}/{porArea[a.id]}
                </span>
              </Filtro>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="anio" className="space-y-3">
        <h2 id="anio" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
          3 · Prueba de un año (opcional)
        </h2>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          <Filtro activo={!anio} onClick={() => ir({ anio: undefined })}>
            Todos los años
          </Filtro>
          {ANIOS.map((y) => (
            <Filtro key={y} activo={anio === y} onClick={() => ir({ anio: y })}>
              {y}
            </Filtro>
          ))}
        </div>
      </section>

      <p className="text-center text-sm text-muted-foreground">
        {disponibles} preguntas disponibles con estos filtros
        {disponibles === 0 && ". Cambia el eje o el año."}
      </p>
      <p className="text-center text-xs text-muted-foreground">
        Dominadas: {total.dominadas} de {total.total} · una pregunta se domina al acertarla dos
        veces seguidas.
      </p>

      <div className="sticky bottom-[4.75rem] z-20 -mx-4 border-t border-border bg-background/95 p-3 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border xl:bottom-4">
        <div className="mx-auto flex max-w-2xl items-center gap-2">
          <div role="radiogroup" aria-label="Tamaño de la ronda" className="flex gap-1.5">
            {TAMANOS.map((t) => (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={tam === t}
                aria-label={`${t} preguntas`}
                onClick={() => setTam(t)}
                className={`h-12 w-11 rounded-xl border-2 text-sm font-bold transition-colors ${
                  tam === t
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background hover:border-primary/60"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <Button
            variant="highlight"
            className="h-12 flex-1 text-base font-bold"
            disabled={disponibles === 0}
            onClick={() => setRonda(armarSesion({ modo: modoActual, eje, anio }, progreso, tam))}
          >
            Empezar ronda <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}

function OpcionModo({
  activo,
  onClick,
  icono,
  titulo,
  detalle,
  deshabilitado,
}: {
  activo: boolean;
  onClick: () => void;
  icono: React.ReactNode;
  titulo: string;
  detalle: string;
  deshabilitado?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={deshabilitado}
      aria-pressed={activo}
      onClick={onClick}
      className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition-colors disabled:opacity-45 ${
        activo ? "border-primary bg-primary-soft" : "border-border bg-card hover:border-primary/60"
      }`}
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          activo ? "bg-primary text-primary-foreground" : "bg-muted"
        }`}
      >
        {icono}
      </span>
      <span>
        <span className="block font-bold">{titulo}</span>
        <span className="block text-xs text-muted-foreground">{detalle}</span>
      </span>
    </button>
  );
}

function Filtro({
  activo,
  onClick,
  children,
  color,
}: {
  activo: boolean;
  onClick: () => void;
  children: React.ReactNode;
  color?: number;
}) {
  return (
    <button
      type="button"
      aria-pressed={activo}
      onClick={onClick}
      style={
        activo && color !== undefined
          ? {
              background: areaSoft(color),
              borderColor: areaAccent(color),
              color: areaAccent(color),
            }
          : undefined
      }
      className={`h-10 shrink-0 whitespace-nowrap rounded-full border-2 px-4 text-sm font-semibold transition-colors ${
        activo
          ? color === undefined
            ? "border-primary bg-primary-soft text-primary"
            : ""
          : "border-border bg-card text-foreground hover:border-primary/60"
      }`}
    >
      {children}
    </button>
  );
}

function Ronda({
  preguntas,
  alSalir,
  alRepetir,
}: {
  preguntas: Pregunta[];
  alSalir: () => void;
  alRepetir: () => void;
}) {
  const progreso = useProgreso();
  const [i, setI] = useState(0);
  usePrecargarImagenes(preguntas, i);
  const [elegida, setElegida] = useState<number | null>(null);
  const [xp, setXp] = useState<number | null>(null);
  const [resultados, setResultados] = useState<{ q: Pregunta; ok: boolean; xp: number }[]>([]);

  const q = preguntas[i];
  const terminada = i >= preguntas.length;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [i]);

  if (terminada || !q) {
    return <Resumen resultados={resultados} alSalir={alSalir} alRepetir={alRepetir} />;
  }

  const responder = (idx: number) => {
    if (elegida !== null) return;
    const ganado = registrarRespuesta(q.id, idx, q.c);
    setElegida(idx);
    setXp(ganado);
    setResultados((r) => [...r, { q, ok: idx === q.c, xp: ganado }]);
  };

  const avanzar = () => {
    setI((n) => n + 1);
    setElegida(null);
    setXp(null);
  };

  const aciertos = resultados.filter((r) => r.ok).length;

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={alSalir}
          className="text-sm font-semibold text-muted-foreground hover:text-foreground"
        >
          ← Salir
        </button>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={preguntas.length}
          aria-valuenow={i + (elegida !== null ? 1 : 0)}
          aria-label="Avance de la ronda"
          className="h-3 flex-1 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-success transition-all"
            style={{ width: `${((i + (elegida !== null ? 1 : 0)) / preguntas.length) * 100}%` }}
          />
        </div>
        <span className="text-sm font-bold tabular-nums text-success">{aciertos} ✓</span>
      </div>

      <PreguntaCard
        q={q}
        numero={i + 1}
        total={preguntas.length}
        elegida={elegida}
        onElegir={responder}
        revelar
        xp={xp}
        marcada={progreso.marcadas.includes(q.id)}
        onMarcar={() => alternarMarca(q.id)}
      />

      {elegida !== null && (
        <div className="sticky bottom-24 z-10 xl:bottom-4">
          <Button
            variant="highlight"
            className="h-14 w-full text-base font-bold shadow-lg"
            onClick={avanzar}
            autoFocus
          >
            {i + 1 === preguntas.length ? "Ver resultados" : "Siguiente"} <ArrowRight />
          </Button>
        </div>
      )}
    </div>
  );
}

function Resumen({
  resultados,
  alSalir,
  alRepetir,
}: {
  resultados: { q: Pregunta; ok: boolean; xp: number }[];
  alSalir: () => void;
  alRepetir: () => void;
}) {
  const aciertos = resultados.filter((r) => r.ok).length;
  const pct = resultados.length ? Math.round((aciertos / resultados.length) * 100) : 0;
  const xp = resultados.reduce((s, r) => s + r.xp, 0);
  const falladas = resultados.filter((r) => !r.ok);
  const mensaje =
    pct >= 80
      ? "¡Excelente ronda!"
      : pct >= 50
        ? "Buen avance, sigue así"
        : "Cada error enseña algo";

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <section className="space-y-4 rounded-3xl border border-border bg-card p-6 text-center shadow-sm">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-highlight-soft text-highlight">
          {pct >= 80 ? <Trophy className="h-8 w-8" /> : <Flame className="h-8 w-8" />}
        </span>
        <div>
          <h1 className="text-2xl font-bold">{mensaje}</h1>
          <p className="mt-1 text-muted-foreground">
            Acertaste {aciertos} de {resultados.length} ({pct} %)
          </p>
        </div>
        <p className="inline-block rounded-full bg-primary-soft px-4 py-1.5 text-sm font-bold text-primary">
          +{xp} XP en esta ronda
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Button variant="highlight" className="h-12" onClick={alRepetir}>
            <RotateCcw /> Otra ronda
          </Button>
          <Button variant="outline" className="h-12" onClick={alSalir}>
            Cambiar filtros
          </Button>
        </div>
      </section>

      {falladas.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold">Para repasar ({falladas.length})</h2>
          <ul className="space-y-2">
            {falladas.map(({ q }) => (
              <li
                key={q.id}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-3"
              >
                <ChipEje area={q.a} />
                <span className="min-w-0 flex-1 text-sm text-muted-foreground">
                  ECEP {q.y} · pregunta {q.n}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground">
            Quedaron guardadas en «Mis errores» para que las repases cuando quieras.
          </p>
        </section>
      )}
      <p className="text-center text-sm">
        <Link
          to="/progreso"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Ver mi progreso
        </Link>
      </p>
    </div>
  );
}
