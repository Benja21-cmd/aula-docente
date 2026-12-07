import { createFileRoute, Link } from "@tanstack/react-router";
import { useHidratado } from "@/hooks/use-hidratado";
import { RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { entero, enumerado } from "@/lib/busqueda";
import { ContentEmpty } from "@/components/ContentEmpty";
import { ChipEje, PreguntaCard } from "@/components/ecep/PreguntaCard";
import { usePrecargarImagenes } from "@/components/ecep/usePrecarga";
import { Button } from "@/components/ui/button";
import { especialidadValida, getStudyContent, specialtySearch } from "@/data/catalog";
import { AREAS, areaAccent, type AreaId } from "@/data/ecep/areas";
import { ANIOS, PUNTUABLES, conteoPorArea, type Pregunta } from "@/data/bank";
import { alternarMarca, dominio, registrarRespuesta, useProgreso } from "@/lib/progress";
import { ordenesPara } from "@/lib/ordenAlternativas";
import { armarSesion, candidatas, type Modo } from "@/lib/seleccion";

const ejeIds = AREAS.map((a) => a.id) as [AreaId, ...AreaId[]];

type PracticarBusqueda = {
  especialidad?: string | undefined;
  eje?: AreaId | undefined;
  modo?: "rapida" | "errores" | "marcadas" | undefined;
  anio?: number | undefined;
};

export const Route = createFileRoute("/practicar")({
  validateSearch: (search: PracticarBusqueda): PracticarBusqueda => ({
    ...specialtySearch(search),
    eje: enumerado(search.eje, ejeIds),
    modo: enumerado(search.modo, ["rapida", "errores", "marcadas"] as const),
    anio: entero(search.anio),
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
  const buscado = Route.useSearch();
  const hidratado = useHidratado();
  const search = hidratado ? buscado : ({} as typeof buscado);
  const especialidad = especialidadValida(search.especialidad);
  const { specialty, questions } = getStudyContent(especialidad);
  if (!questions.length) return <ContentEmpty name={specialty?.name ?? "esta especialidad"} />;
  // La clave reinicia la práctica al aplicar los parámetros del enlace tras hidratar.
  return (
    <Practica
      key={hidratado ? "enlace" : "html"}
      eje={search.eje}
      modo={search.modo}
      anio={search.anio}
    />
  );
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
  const [ronda, setRonda] = useState<{
    preguntas: Pregunta[];
    ordenes: Record<string, number[]>;
  } | null>(null);
  const [tam, setTam] = useState<(typeof TAMANOS)[number]>(10);
  const modoActual: Modo = modo ?? "rapida";

  const disponibles = useMemo(
    () => candidatas({ modo: modoActual, eje, anio }, progreso).length,
    [modoActual, eje, anio, progreso],
  );

  /** En «Mis errores» las preguntas vuelven con las alternativas en otro orden. */
  const nuevaRonda = () => {
    const preguntas = armarSesion({ modo: modoActual, eje, anio }, progreso, tam);
    setRonda({
      preguntas,
      ordenes: modoActual === "errores" ? ordenesPara(preguntas) : {},
    });
  };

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
        key={ronda.preguntas.map((q) => q.id).join()}
        preguntas={ronda.preguntas}
        ordenes={ronda.ordenes}
        alSalir={() => setRonda(null)}
        alRepetir={nuevaRonda}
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
        <h1 className="text-4xl sm:text-5xl">Practicar</h1>
        <p className="text-muted-foreground">
          Preguntas reales de la ECEP, de a una. Respondes, ves si acertaste y entiendes el porqué
          al instante.
        </p>
      </header>

      <section aria-labelledby="que-practicar" className="space-y-1">
        <h2 id="que-practicar" className="text-lg font-extrabold">
          Qué practicar
        </h2>
        <div
          role="radiogroup"
          aria-label="Qué practicar"
          className="grid divide-y divide-border border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          <OpcionModo
            activo={modoActual === "rapida"}
            onClick={() => ir({ modo: undefined })}
            titulo="Ronda mixta"
            detalle="Prioriza lo que aún no ves o fallaste"
          />
          <OpcionModo
            activo={modoActual === "errores"}
            onClick={() => ir({ modo: "errores" })}
            titulo="Mis errores"
            detalle={
              errores > 0
                ? `${errores} por repasar`
                : "Aquí aparecen las que falles, para repasarlas"
            }
            deshabilitado={errores === 0}
          />
          <OpcionModo
            activo={modoActual === "marcadas"}
            onClick={() => ir({ modo: "marcadas" })}
            titulo="Marcadas"
            detalle={
              progreso.marcadas.length > 0
                ? `${progreso.marcadas.length} guardadas`
                : "Guarda preguntas con el marcador mientras practicas"
            }
            deshabilitado={progreso.marcadas.length === 0}
          />
        </div>
      </section>

      <section aria-labelledby="eje" className="space-y-3">
        <h2 id="eje" className="text-lg font-extrabold">
          Eje temático
        </h2>
        <div className="flex flex-wrap gap-2">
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
        <h2 id="anio" className="text-lg font-extrabold">
          Prueba de un año
        </h2>
        <div className="flex flex-wrap gap-2">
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
        Llevas {total.dominadas} de {total.total} dominadas. Una pregunta se domina al acertarla dos
        veces seguidas.
      </p>

      <div className="sticky bottom-[4.75rem] z-20 -mx-4 border-t border-border bg-background p-3 sm:mx-0 sm:rounded-lg sm:border xl:bottom-4">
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
                className={`h-12 w-11 rounded-md border text-sm font-bold transition-colors ${
                  tam === t
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background hover:border-foreground/60"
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
            onClick={nuevaRonda}
          >
            Empezar ronda de {tam}
          </Button>
        </div>
      </div>
    </div>
  );
}

function OpcionModo({
  activo,
  onClick,
  titulo,
  detalle,
  deshabilitado,
}: {
  activo: boolean;
  onClick: () => void;
  titulo: string;
  detalle: string;
  deshabilitado?: boolean;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={activo}
      disabled={deshabilitado}
      onClick={onClick}
      className="flex items-center gap-3.5 px-1 py-4 text-left transition-opacity disabled:cursor-default disabled:opacity-60 sm:px-4"
    >
      <span
        aria-hidden="true"
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors ${
          activo ? "border-foreground bg-foreground" : "border-foreground/40"
        }`}
      >
        {activo && <span className="anim-llenar h-2 w-2 rounded-full bg-background" />}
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
      className={`flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-md border px-3.5 text-sm font-semibold transition-colors ${
        activo
          ? "border-foreground bg-foreground text-background"
          : "border-border bg-card text-foreground hover:border-foreground/60"
      }`}
    >
      {color !== undefined && (
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ background: activo ? "currentColor" : areaAccent(color) }}
        />
      )}
      {children}
    </button>
  );
}

function Ronda({
  preguntas,
  ordenes,
  alSalir,
  alRepetir,
}: {
  preguntas: Pregunta[];
  ordenes: Record<string, number[]>;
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
    <div className="mx-auto space-y-3">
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
          className="flex h-2 flex-1 gap-1"
        >
          {preguntas.map((p, k) => {
            const r = resultados.find((x) => x.q.id === p.id);
            return (
              <span
                key={p.id}
                className={`h-full flex-1 rounded-full transition-colors duration-300 ${
                  r
                    ? r.ok
                      ? "bg-success"
                      : "bg-highlight"
                    : k === i
                      ? "bg-foreground/40"
                      : "bg-border"
                }`}
              />
            );
          })}
        </div>
        <span className="text-sm font-extrabold tabular-nums">{aciertos} bien</span>
      </div>

      <PreguntaCard
        q={q}
        numero={i + 1}
        total={preguntas.length}
        elegida={elegida}
        onElegir={responder}
        orden={ordenes[q.id]}
        revelar
        xp={xp}
        marcada={progreso.marcadas.includes(q.id)}
        onMarcar={() => alternarMarca(q.id)}
      />

      {elegida !== null && (
        <div className="sticky bottom-[4.75rem] z-20 -mx-4 border-t border-border bg-background p-3 sm:mx-0 sm:rounded-lg sm:border xl:bottom-4">
          <Button
            variant="highlight"
            className="h-12 w-full text-base font-bold"
            onClick={avanzar}
            autoFocus
          >
            {i + 1 === preguntas.length ? "Ver resultados" : "Siguiente"}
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
    <div className="mx-auto max-w-2xl space-y-10">
      <section className="space-y-5">
        <p className="flex items-baseline gap-2 leading-none">
          <span className="text-8xl font-extrabold tabular-nums tracking-tighter">{aciertos}</span>
          <span className="text-2xl font-bold text-muted-foreground">de {resultados.length}</span>
        </p>
        <h1 className="text-2xl sm:text-3xl">
          {pct} %. {mensaje}
        </h1>
        <p className="anim-xp text-sm font-extrabold text-highlight">+{xp} XP en esta ronda</p>
        <div className="grid gap-3 pt-2 sm:grid-cols-2">
          <Button variant="highlight" className="h-12 font-bold" onClick={alRepetir}>
            <RotateCcw /> Otra ronda
          </Button>
          <Button variant="outline" className="h-12" onClick={alSalir}>
            Cambiar filtros
          </Button>
        </div>
      </section>

      {falladas.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold">Para repasar ({falladas.length})</h2>
          <ul className="divide-y divide-border border-y border-border">
            {falladas.map(({ q }) => (
              <li key={q.id} className="flex items-center gap-4 py-3">
                <ChipEje area={q.a} />
                <span className="min-w-0 flex-1 text-sm text-muted-foreground">
                  ECEP {q.y}, pregunta {q.n}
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
          className="font-semibold underline underline-offset-4 hover:decoration-highlight hover:decoration-2"
        >
          Ver mi progreso
        </Link>
      </p>
    </div>
  );
}
