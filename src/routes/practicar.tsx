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
import { specialtySearch, type Contenido } from "@/data/catalog";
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
    <div className="mx-auto max-w-2xl space-y-8">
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
        <p className="text-sm text-muted-foreground">{DESCRIPCION[modoActual]}</p>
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
                <ChipEje q={q} />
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
