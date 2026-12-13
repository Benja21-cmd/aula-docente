import { createFileRoute, Link } from "@tanstack/react-router";
import { useHidratado } from "@/hooks/use-hidratado";
import { ArrowRight, ChevronDown, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { entero, enumerado, texto } from "@/lib/busqueda";
import { useContenido } from "@/lib/especialidad";
import { Cargando, ContentEmpty } from "@/components/ContentEmpty";
import { ChipEje, PreguntaCard } from "@/components/ecep/PreguntaCard";
import { usePrecargarImagenes } from "@/components/ecep/usePrecarga";
import { Button } from "@/components/ui/button";
import { areaAccent, areaDe, specialtySearch, type Contenido } from "@/data/catalog";
import { type AreaId } from "@/data/ecep/areas";
import { conteoPorArea, type Pregunta } from "@/data/bank";
import { alternarMarca, dominio, registrarRespuesta, useProgreso } from "@/lib/progress";
import { ordenesPara } from "@/lib/ordenAlternativas";
import { armarSesion, candidatas, type Modo } from "@/lib/seleccion";

type PracticarBusqueda = {
  especialidad?: string | undefined;
  eje?: AreaId | undefined;
  modo?: "rapida" | "errores" | "marcadas" | undefined;
  anio?: number | undefined;
};

export const Route = createFileRoute("/practicar")({
  validateSearch: (search: PracticarBusqueda): PracticarBusqueda => ({
    ...specialtySearch(search),
    eje: texto(search.eje),
    modo: enumerado(search.modo, ["rapida", "errores", "marcadas"] as const),
    anio: entero(search.anio),
  }),
  head: () => ({
    meta: [
      { title: "Practicar — DeProfe!" },
      {
        name: "description",
        content:
          "Rondas rápidas de preguntas reales de la ECEP con corrección inmediata y explicación paso a paso.",
      },
      { property: "og:title", content: "Practicar — DeProfe!" },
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
  const c = useContenido();
  const { specialty, questions } = c;
  if (c.cargando) return <Cargando tipo="practicar" />;
  if (!questions.length) return <ContentEmpty name={specialty?.name ?? "esta especialidad"} />;
  // La clave reinicia la práctica al aplicar los parámetros del enlace tras hidratar.
  return (
    <Practica
      key={`${hidratado ? "enlace" : "html"}-${specialty?.id}`}
      c={c}
      eje={search.eje && c.areaPorId[search.eje] ? search.eje : undefined}
      modo={search.modo}
      anio={search.anio}
    />
  );
}

const TAMANOS = [5, 10, 20] as const;
/** Tope de una ronda escrita a mano. */
const MAX_RONDA = 100;

type Sesion = { modo: Modo; eje?: AreaId | undefined; anio?: number | undefined };

const DESCRIPCION: Record<Modo, string> = {
  rapida: "Mezcla preguntas que aún no ves con las que fallaste.",
  errores: "Las que fallaste, con las alternativas en otro orden.",
  marcadas: "Las preguntas que guardaste.",
};

function Practica({
  c,
  eje,
  modo,
  anio,
}: {
  c: Contenido;
  eje: AreaId | undefined;
  modo: Modo | undefined;
  anio: number | undefined;
}) {
  const progreso = useProgreso();
  const navigate = Route.useNavigate();
  const [ronda, setRonda] = useState<{
    preguntas: Pregunta[];
    ordenes: Record<string, number[]>;
    sesion: Sesion;
  } | null>(null);
  const [tam, setTam] = useState<number>(10);
  // Lo que el usuario escribe en «Otra»: queda vacío mientras use uno de los tres botones.
  const [otra, setOtra] = useState("");
  const modoActual: Modo = modo ?? "rapida";
  const actual: Sesion = { modo: modoActual, eje, anio };

  const disponibles = useMemo(
    () => candidatas({ modo: modoActual, eje, anio }, progreso, c.puntuables).length,
    [modoActual, eje, anio, progreso, c],
  );

  /** En «Mis errores» las preguntas vuelven con las alternativas en otro orden. */
  const iniciar = (sesion: Sesion) => {
    const preguntas = armarSesion(sesion, progreso, tam, Math.random, c.puntuables);
    setRonda({
      preguntas,
      ordenes: sesion.modo === "errores" ? ordenesPara(preguntas) : {},
      sesion,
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
        alRepetir={() => iniciar(ronda.sesion)}
      />
    );
  }

  const porArea = conteoPorArea(c.puntuables, c.areas);
  const errores = c.puntuables.filter((q) => progreso.respuestas[q.id]?.ok === false).length;
  const propias = new Set(c.puntuables.map((q) => q.id));
  const marcadas = progreso.marcadas.filter((id) => propias.has(id)).length;
  const cuantas = Math.min(tam, disponibles);
  const filtros = [eje ? c.areaPorId[eje]?.nombre : null, anio ? `Prueba ${anio}` : null]
    .filter(Boolean)
    .join(", ");

  const textoBoton =
    modoActual === "errores"
      ? `Repasar mis errores (${cuantas})`
      : modoActual === "marcadas"
        ? `Practicar mis guardadas (${cuantas})`
        : `Empezar ronda de ${cuantas || tam} preguntas`;

  // Otras formas de practicar: solo se ofrecen las que tienen algo que mostrar.
  const otras: { modo: Modo; texto: string; cantidad: number | null }[] = [
    ...(modoActual !== "rapida"
      ? [{ modo: "rapida" as const, texto: "Ronda mixta", cantidad: null }]
      : []),
    ...(modoActual !== "errores" && errores > 0
      ? [{ modo: "errores" as const, texto: "Repasar mis errores", cantidad: errores }]
      : []),
    ...(modoActual !== "marcadas" && marcadas > 0
      ? [{ modo: "marcadas" as const, texto: "Practicar mis guardadas", cantidad: marcadas }]
      : []),
  ];

  return (
    <div className="max-w-5xl space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl sm:text-5xl">Practicar</h1>
        <p className="text-muted-foreground">
          {c.hayExplicaciones
            ? "Responde una pregunta a la vez. Al instante ves si acertaste y por qué."
            : "Responde una pregunta a la vez. Al instante ves si acertaste y cuál era la respuesta correcta."}
        </p>
      </header>

      <section className="space-y-3">
        <Button
          variant="highlight"
          className="h-14 w-full text-base font-bold sm:w-auto sm:px-10"
          disabled={disponibles === 0}
          onClick={() => iniciar(actual)}
        >
          {textoBoton}
        </Button>
        <p className="text-sm text-muted-foreground">
          {anio && modoActual === "rapida"
            ? `Prueba ${anio} en su orden original, desde la primera pregunta que aún no respondes.`
            : DESCRIPCION[modoActual]}
        </p>
        {filtros && (
          <p className="text-sm">
            <span className="font-semibold">Solo: {filtros}.</span>{" "}
            <button
              type="button"
              onClick={() => ir({ eje: undefined, anio: undefined })}
              className="font-semibold underline underline-offset-4 hover:decoration-highlight hover:decoration-2"
            >
              Quitar
            </button>
          </p>
        )}
        {disponibles === 0 && (
          <p className="text-sm font-semibold">
            No hay preguntas con esta selección. Cambia el eje o el año.
          </p>
        )}
      </section>

      {otras.length > 0 && (
        <ul className="divide-y divide-border border-y border-border">
          {otras.map((o) => (
            <li key={o.modo}>
              <button
                type="button"
                onClick={() => iniciar(o.modo === modoActual ? actual : { modo: o.modo })}
                className="flex w-full items-center justify-between gap-4 py-4 text-left font-semibold"
              >
                <span>{o.texto}</span>
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  {o.cantidad !== null && <span className="tabular-nums">{o.cantidad}</span>}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <details className="group" open={Boolean(filtros)}>
        <summary className="flex cursor-pointer list-none items-center justify-between py-1 font-semibold">
          Elegir eje, año o cantidad
          <span
            aria-hidden="true"
            className="text-xl leading-none text-muted-foreground transition-transform group-open:rotate-45"
          >
            +
          </span>
        </summary>

        <div className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          <FilaAjuste etiqueta="Eje temático" id="eje">
            <Selector
              id="eje"
              valor={eje ?? ""}
              alCambiar={(v) => ir({ eje: v ? (v as AreaId) : undefined })}
            >
              <option value="">Todos los ejes</option>
              {c.areas.map((a) => {
                const d = dominio(
                  progreso,
                  c.puntuables.filter((q) => q.a === a.id).map((q) => q.id),
                );
                return (
                  <option key={a.id} value={a.id}>
                    {a.corto} ({d.dominadas}/{porArea[a.id]})
                  </option>
                );
              })}
            </Selector>
          </FilaAjuste>

          <FilaAjuste etiqueta="Prueba de un año" id="anio">
            <Selector
              id="anio"
              valor={anio ? String(anio) : ""}
              alCambiar={(v) => ir({ anio: v ? Number(v) : undefined })}
            >
              <option value="">Todos los años</option>
              {c.anios.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </Selector>
          </FilaAjuste>

          <FilaAjuste etiqueta="Preguntas por ronda" id="cantidad">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="group"
                  aria-labelledby="cantidad"
                  className="inline-flex rounded-xl bg-muted p-1"
                >
                  {TAMANOS.map((t) => {
                    const on = tam === t && otra === "";
                    return (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={on}
                        onClick={() => {
                          setTam(t);
                          setOtra("");
                        }}
                        className={`h-9 min-w-14 rounded-lg px-4 text-sm font-bold tabular-nums transition-colors ${
                          on
                            ? "bg-highlight text-highlight-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  aria-label="Otra cantidad de preguntas"
                  placeholder="Otra"
                  value={otra}
                  onChange={(e) => {
                    const digitos = e.target.value.replace(/\D/g, "").slice(0, 3);
                    const n = Math.min(Number(digitos), MAX_RONDA);
                    setOtra(n < 1 ? "" : String(n));
                    setTam(n < 1 ? 10 : n);
                  }}
                  className={`h-11 w-24 rounded-xl border bg-background px-3 text-center text-sm font-bold tabular-nums outline-none transition-colors placeholder:font-semibold placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-highlight/30 ${
                    otra !== "" ? "border-highlight" : "border-border hover:border-highlight/60"
                  }`}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Elige una cantidad o escribe la tuya (hasta {MAX_RONDA}).
              </p>
            </div>
          </FilaAjuste>
        </div>
      </details>
    </div>
  );
}

/** Una fila del panel de ajustes: etiqueta a la izquierda y el control a la derecha (arriba en móvil). */
function FilaAjuste({
  etiqueta,
  id,
  children,
}: {
  etiqueta: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2 p-4 sm:grid-cols-[12rem_1fr] sm:items-center sm:gap-4">
      <label
        id={id}
        htmlFor={id === "cantidad" ? undefined : `${id}-sel`}
        className="text-sm font-bold"
      >
        {etiqueta}
      </label>
      <div>{children}</div>
    </div>
  );
}

function Selector({
  id,
  valor,
  alCambiar,
  children,
}: {
  id: string;
  valor: string;
  alCambiar: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <select
        id={`${id}-sel`}
        value={valor}
        onChange={(e) => alCambiar(e.target.value)}
        className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-border bg-background pl-4 pr-11 text-sm font-semibold outline-none transition-colors hover:border-highlight/60 focus-visible:border-highlight focus-visible:ring-2 focus-visible:ring-highlight/30"
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
    </div>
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
    <div className="mx-auto max-w-5xl space-y-3">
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

/** Anillo con los aciertos de la ronda: el arco se dibuja una vez al llegar. */
function AnilloResultado({ aciertos, total }: { aciertos: number; total: number }) {
  const r = 52;
  const largo = 2 * Math.PI * r;
  const fraccion = total ? aciertos / total : 0;
  const [dibujado, setDibujado] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setDibujado(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div className="relative h-36 w-36 shrink-0 sm:h-40 sm:w-40">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r={r} fill="none" strokeWidth="9" className="stroke-border" />
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          className="stroke-highlight"
          style={{
            strokeDasharray: largo,
            strokeDashoffset: dibujado ? largo * (1 - fraccion) : largo,
            transition: "stroke-dashoffset 0.9s cubic-bezier(0.3, 0, 0.2, 1)",
          }}
        />
      </svg>
      <p className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="text-5xl font-extrabold tabular-nums tracking-tight sm:text-6xl">
          {aciertos}
        </span>
        <span className="mt-1 text-sm font-semibold text-muted-foreground">de {total}</span>
      </p>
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
  const total = resultados.length;
  const aciertos = resultados.filter((r) => r.ok).length;
  const pct = total ? Math.round((aciertos / total) * 100) : 0;
  const xp = resultados.reduce((s, r) => s + r.xp, 0);
  const falladas = resultados.filter((r) => !r.ok);
  const mensaje =
    pct >= 80
      ? "¡Excelente ronda!"
      : pct >= 50
        ? "Buen avance, sigue así"
        : "Cada error enseña algo";

  // Aciertos por eje, en el orden en que aparecieron en la ronda.
  const porEje = useMemo(() => {
    const mapa = new Map<string, { nombre: string; hue: number; ok: number; total: number }>();
    for (const { q, ok } of resultados) {
      const a = areaDe(q);
      if (!a) continue;
      const e = mapa.get(a.id) ?? { nombre: a.corto, hue: a.hue, ok: 0, total: 0 };
      e.total += 1;
      if (ok) e.ok += 1;
      mapa.set(a.id, e);
    }
    return [...mapa.values()];
  }, [resultados]);

  // El eje con peor resultado de la ronda (a igualdad, el que tuvo más preguntas).
  const reforzar = porEje
    .filter((e) => e.ok < e.total)
    .sort((a, b) => a.ok / a.total - b.ok / b.total || b.total - a.total)[0];

  return (
    <div className="space-y-5 lg:space-y-6">
      <section className="grid gap-6 rounded-2xl bg-card p-5 sm:p-7 lg:grid-cols-[auto_minmax(0,1fr)_17rem] lg:items-center lg:gap-10 lg:p-8">
        <div className="flex items-center gap-5 sm:gap-6">
          <AnilloResultado aciertos={aciertos} total={total} />
          <div className="min-w-0 space-y-1.5 lg:hidden">
            <h1 className="text-2xl leading-tight sm:text-3xl">{mensaje}</h1>
            <p className="text-sm text-muted-foreground">{pct} % de aciertos</p>
          </div>
        </div>

        <div className="min-w-0 space-y-5">
          <div className="hidden space-y-1.5 lg:block">
            <h1 className="text-4xl leading-tight">{mensaje}</h1>
            <p className="text-muted-foreground">{pct} % de aciertos en esta ronda</p>
          </div>

          <dl className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-surface px-4 py-3">
              <dt className="text-xs text-muted-foreground">Correctas</dt>
              <dd className="text-2xl font-extrabold tabular-nums leading-tight text-success">
                {aciertos}
              </dd>
            </div>
            <div className="rounded-xl bg-surface px-4 py-3">
              <dt className="text-xs text-muted-foreground">Incorrectas</dt>
              <dd className="text-2xl font-extrabold tabular-nums leading-tight text-destructive">
                {falladas.length}
              </dd>
            </div>
            <div className="rounded-xl bg-surface px-4 py-3">
              <dt className="text-xs text-muted-foreground">Puntos</dt>
              <dd className="anim-xp whitespace-nowrap text-xl font-extrabold tabular-nums leading-tight text-highlight sm:text-2xl">
                +{xp} XP
              </dd>
            </div>
          </dl>

          <div
            className="flex gap-1.5"
            role="img"
            aria-label={`Respuestas de la ronda: ${aciertos} correctas y ${falladas.length} incorrectas`}
          >
            {resultados.map(({ q, ok }, k) => (
              <span
                key={q.id}
                title={`Pregunta ${k + 1}: ${ok ? "correcta" : "incorrecta"}`}
                className={`h-2 flex-1 rounded-full ${ok ? "bg-success" : "bg-destructive/40"}`}
              />
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          <Button variant="highlight" className="h-12 font-bold" onClick={alRepetir}>
            <RotateCcw /> Otra ronda
          </Button>
          <Button variant="outline" className="h-12" onClick={alSalir}>
            Cambiar filtros
          </Button>
          <Link
            to="/progreso"
            className="pt-1 text-center text-sm font-semibold underline underline-offset-4 hover:decoration-highlight hover:decoration-2"
          >
            Ver mi progreso
          </Link>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
        {porEje.length > 0 && (
          <section className="flex flex-col gap-4 rounded-2xl bg-card p-5 sm:p-7">
            <h2 className="text-xl">Por eje</h2>
            <ul className="flex flex-1 flex-col justify-between gap-4">
              {porEje.map((e) => (
                <li key={e.nombre} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="inline-flex min-w-0 items-center gap-2 font-semibold">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ background: areaAccent(e.hue) }}
                      />
                      <span className="truncate">{e.nombre}</span>
                    </span>
                    <span className="shrink-0 tabular-nums text-muted-foreground">
                      {e.ok} de {e.total}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(e.ok / e.total) * 100}%`,
                        background: areaAccent(e.hue),
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            {reforzar && (
              <p className="mt-auto border-t border-border pt-4 text-sm leading-6 text-muted-foreground">
                Refuerza primero <strong className="text-foreground">{reforzar.nombre}</strong>:
                acertaste {reforzar.ok} de {reforzar.total}.
              </p>
            )}
          </section>
        )}

        <section className="space-y-3 rounded-2xl bg-card p-5 sm:p-7">
          {falladas.length > 0 ? (
            <>
              <h2 className="text-xl">Para repasar ({falladas.length})</h2>
              <ul className="divide-y divide-border">
                {falladas.map(({ q }) => (
                  <li key={q.id} className="flex items-center justify-between gap-4 py-2.5">
                    <ChipEje q={q} />
                    <span className="shrink-0 text-sm text-muted-foreground">
                      Pregunta {q.n} · ECEP {q.y}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="pt-1 text-sm text-muted-foreground">
                Quedaron guardadas en «Mis errores» para que las repases cuando quieras.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-xl">Sin errores</h2>
              <p className="text-sm text-muted-foreground">
                Respondiste bien todas las preguntas de esta ronda. Prueba con otra para seguir
                sumando.
              </p>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
