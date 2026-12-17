import { createFileRoute, Link, useBlocker } from "@tanstack/react-router";
import { useHidratado } from "@/hooks/use-hidratado";
import { Bookmark, Check, ChevronRight, ClipboardList, RotateCcw, Shuffle, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { entero, enumerado, texto } from "@/lib/busqueda";
import { useContenido } from "@/lib/especialidad";
import { AvisoPracticar } from "@/components/AvisoPracticar";
import { Cargando, ContentEmpty } from "@/components/ContentEmpty";
import { ICONOS } from "@/components/ecep/iconosEje";
import { ChipEje, PreguntaCard } from "@/components/ecep/PreguntaCard";
import { AvisoSinConexion, ConfirmarSalida } from "@/components/ecep/AvisosSesion";
import { usePrecargarImagenes } from "@/components/ecep/usePrecarga";
import { Button } from "@/components/ui/button";
import { areaAccent, areaDe, specialtySearch, type Contenido } from "@/data/catalog";
import { areaSoft, type AreaId } from "@/data/ecep/areas";
import { type Pregunta } from "@/data/bank";
import { alternarMarca, dominio, registrarRespuesta, useProgreso } from "@/lib/progress";
import { ordenesPara } from "@/lib/ordenAlternativas";
import { armarSesion, candidatas, composicion, type Modo } from "@/lib/seleccion";
import {
  borrarSesion,
  guardarSesion,
  guardarUltimaRonda,
  leerSesion,
  leerUltimaRonda,
  type RondaEnCurso,
  type UltimaRonda,
} from "@/lib/sesionGuardada";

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
      { name: "robots", content: "noindex, follow" },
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
      hidratado={hidratado}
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
  hidratado,
  eje,
  modo,
  anio,
}: {
  c: Contenido;
  hidratado: boolean;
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
    reanudar?: RondaEnCurso;
  } | null>(null);
  // Una ronda que se cortó (pestaña cerrada, página recargada) se ofrece al volver. Solo se lee en
  // el navegador: el HTML generado de antemano no la conoce.
  const [pendiente, setPendiente] = useState<RondaEnCurso | null>(() =>
    hidratado ? leerSesion("ronda", c.id) : null,
  );
  const [ultimaRonda, setUltimaRonda] = useState<UltimaRonda | null>(() =>
    hidratado ? leerUltimaRonda(c.id) : null,
  );
  const [viendoUltima, setViendoUltima] = useState(false);
  const [tam, setTam] = useState<number>(10);
  const [vista, setVista] = useState<"eje" | "prueba">(anio ? "prueba" : "eje");
  // Lo que el usuario escribe en «Otra»: queda vacío mientras use uno de los tres botones.
  const [otra, setOtra] = useState("");
  const [otraAbierta, setOtraAbierta] = useState(false);
  const modoActual: Modo = modo ?? "rapida";
  const actual: Sesion = { modo: modoActual, eje, anio };

  const disponibles = useMemo(
    () => candidatas({ modo: modoActual, eje, anio }, progreso, c.puntuables).length,
    [modoActual, eje, anio, progreso, c],
  );

  /** Rearma la ronda guardada con las preguntas actuales del banco; si falta alguna, la descarta. */
  const retomar = () => {
    if (!pendiente) return;
    const porId = new Map(c.questions.map((q) => [q.id, q]));
    const preguntas = pendiente.ids.map((id) => porId.get(id));
    if (preguntas.some((q) => !q)) {
      borrarSesion("ronda", c.id);
      setPendiente(null);
      return;
    }
    setRonda({
      preguntas: preguntas as Pregunta[],
      ordenes: pendiente.ordenes,
      sesion: pendiente.sesion as Sesion,
      reanudar: pendiente,
    });
    setPendiente(null);
  };

  const descartar = () => {
    borrarSesion("ronda", c.id);
    setPendiente(null);
  };

  /** En «Mis errores» las preguntas vuelven con las alternativas en otro orden. */
  const iniciar = (sesion: Sesion) => {
    const preguntas = armarSesion(sesion, progreso, tam, Math.random, c.puntuables);
    borrarSesion("ronda", c.id);
    setPendiente(null);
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
        esp={c.id}
        preguntas={ronda.preguntas}
        ordenes={ronda.ordenes}
        sesion={ronda.sesion}
        reanudar={ronda.reanudar}
        alSalir={() => {
          setRonda(null);
          // Quedó una ronda a medias: se vuelve a ofrecer en esta misma pantalla.
          setPendiente(hidratado ? leerSesion("ronda", c.id) : null);
          setUltimaRonda(hidratado ? leerUltimaRonda(c.id) : null);
        }}
        alRepetir={() => iniciar(ronda.sesion)}
        alRepasar={() => iniciar({ modo: "errores" })}
      />
    );
  }

  if (viendoUltima && ultimaRonda) {
    const porId = new Map(c.questions.map((q) => [q.id, q]));
    const resultados = ultimaRonda.resultados.flatMap((r) => {
      const q = porId.get(r.id);
      return q ? [{ q, ok: r.ok, xp: r.xp }] : [];
    });
    if (resultados.length > 0) {
      return (
        <Resumen
          resultados={resultados}
          alSalir={() => setViendoUltima(false)}
          alRepetir={() => {
            setViendoUltima(false);
            iniciar(ultimaRonda.sesion);
          }}
          alRepasar={() => {
            setViendoUltima(false);
            iniciar({ modo: "errores" });
          }}
        />
      );
    }
  }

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

  // De qué estará hecha la ronda: solo se puede anticipar en la mezcla (en el resto es una sola cosa).
  const mezcla = modoActual === "rapida" && !anio;
  const comp = mezcla ? composicion(actual, progreso, cuantas, c.puntuables) : null;
  // Qué trae la ronda: las tres clases de pregunta en la mezcla, o solo cuántas en los demás modos.
  const resumenRonda: { tipo: "falladas" | "nuevas" | "repaso"; n: number; etiqueta: string }[] =
    comp
      ? [
          { tipo: "falladas" as const, n: comp.falladas, etiqueta: "que fallaste" },
          { tipo: "nuevas" as const, n: comp.nuevas, etiqueta: "que aún no ves" },
          { tipo: "repaso" as const, n: comp.repaso, etiqueta: "de repaso" },
        ].filter((l) => l.n > 0)
      : cuantas > 0
        ? [
            {
              tipo: "nuevas" as const,
              n: cuantas,
              etiqueta: cuantas === 1 ? "pregunta" : "preguntas",
            },
          ]
        : [];

  // Otras formas de practicar: solo se ofrecen las que tienen algo que mostrar.
  const otras: {
    modo: Modo;
    texto: string;
    cantidad: number | null;
    icono: "mix" | "err" | "mar";
  }[] = [
    ...(modoActual !== "rapida"
      ? [{ modo: "rapida" as const, texto: "Ronda mixta", cantidad: null, icono: "mix" as const }]
      : []),
    ...(modoActual !== "errores" && errores > 0
      ? [
          {
            modo: "errores" as const,
            texto: "Repasar mis errores",
            cantidad: errores,
            icono: "err" as const,
          },
        ]
      : []),
    ...(modoActual !== "marcadas" && marcadas > 0
      ? [
          {
            modo: "marcadas" as const,
            texto: "Practicar mis guardadas",
            cantidad: marcadas,
            icono: "mar" as const,
          },
        ]
      : []),
  ];

  const global = dominio(
    progreso,
    c.puntuables.map((q) => q.id),
  );
  const ejes = c.areas.map((a) => {
    const ids = c.puntuables.filter((q) => q.a === a.id);
    const d = dominio(
      progreso,
      ids.map((q) => q.id),
    );
    const falladas = ids.filter((q) => progreso.respuestas[q.id]?.ok === false).length;
    return { area: a, d, falladas };
  });
  const pruebas = c.anios.map((y) => {
    const ids = c.puntuables.filter((q) => q.y === y).map((q) => q.id);
    return { anio: y, d: dominio(progreso, ids) };
  });

  return (
    <div className="max-w-5xl space-y-8">
      {hidratado && <AvisoPracticar />}
      <header className="space-y-2">
        <h1 className="text-4xl sm:text-5xl">Practicar</h1>
        <p className="text-muted-foreground">
          {c.hayExplicaciones
            ? "Responde una pregunta a la vez. Al instante ves si acertaste y por qué."
            : "Responde una pregunta a la vez. Al instante ves si acertaste y cuál era la respuesta correcta."}
        </p>
      </header>

      {pendiente && (
        <section
          aria-label="Ronda en curso"
          className="space-y-3 rounded-2xl border-2 border-highlight/40 bg-sky p-5"
        >
          <p className="text-lg font-extrabold">Dejaste una ronda sin terminar</p>
          <p className="text-sm leading-6">
            Llevas {pendiente.resultados.length} de {pendiente.ids.length} preguntas y{" "}
            {pendiente.resultados.filter((r) => r.ok).length} bien. Lo que respondiste ya quedó
            guardado.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Button variant="highlight" className="h-12 font-bold" onClick={retomar}>
              Continuar la ronda
            </Button>
            <Button variant="outline" className="h-12" onClick={descartar}>
              Descartarla
            </Button>
          </div>
        </section>
      )}

      <div className="grid gap-x-6 gap-y-8 lg:grid-cols-[1.25fr_1fr] lg:items-start">
        <div className="space-y-4 lg:col-start-1 lg:row-start-1">
          <section className="space-y-5 rounded-2xl bg-card p-5 sm:p-6">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl">Tu próxima ronda</h2>
              <p className="text-sm text-muted-foreground">
                {anio && modoActual === "rapida"
                  ? `Prueba ${anio} en su orden original, desde la primera pregunta que aún no respondes.`
                  : DESCRIPCION[modoActual]}
              </p>
            </div>

            {resumenRonda.length > 0 && (
              <ul
                aria-label={`La ronda trae ${resumenRonda.map((l) => `${l.n} ${l.etiqueta}`).join(", ")}.`}
                className="grid auto-cols-fr grid-flow-col divide-x divide-border rounded-2xl bg-surface"
              >
                {resumenRonda.map((l) => (
                  <li key={l.tipo} className="px-4 py-3.5">
                    <span className="block font-serif text-3xl font-semibold leading-none tabular-nums">
                      {l.n}
                    </span>
                    <span className="mt-1.5 flex items-center gap-1.5 text-xs leading-4 text-muted-foreground">
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          l.tipo === "falladas"
                            ? "bg-ambar"
                            : l.tipo === "nuevas"
                              ? "bg-highlight"
                              : "bg-highlight/35"
                        }`}
                      />
                      {l.etiqueta}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="space-y-2">
              <span id="cantidad" className="text-sm font-bold">
                Preguntas por ronda
              </span>
              <div
                role="group"
                aria-labelledby="cantidad"
                className="grid grid-cols-4 gap-1 rounded-xl bg-muted p-1"
              >
                {TAMANOS.map((t) => {
                  const on = tam === t && !otraAbierta;
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setTam(t);
                        setOtra("");
                        setOtraAbierta(false);
                      }}
                      className={`h-10 rounded-lg text-sm font-bold tabular-nums transition-colors ${
                        on
                          ? "bg-highlight text-highlight-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
                {otraAbierta ? (
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    autoFocus
                    aria-label="Otra cantidad de preguntas (hasta 100)"
                    placeholder="N.º"
                    value={otra}
                    onChange={(e) => {
                      const digitos = e.target.value.replace(/\D/g, "").slice(0, 3);
                      const n = Math.min(Number(digitos), MAX_RONDA);
                      setOtra(n < 1 ? "" : String(n));
                      setTam(n < 1 ? 10 : n);
                    }}
                    className="h-10 w-full min-w-0 rounded-lg bg-highlight px-2 text-center text-sm font-bold tabular-nums text-highlight-foreground outline-none placeholder:font-semibold placeholder:text-highlight-foreground/60"
                  />
                ) : (
                  <button
                    type="button"
                    aria-pressed={false}
                    onClick={() => setOtraAbierta(true)}
                    className="h-10 rounded-lg text-sm font-bold text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Otra
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <Button
                variant="highlight"
                className="h-14 w-full text-base font-bold"
                disabled={disponibles === 0}
                onClick={() => iniciar(actual)}
              >
                {textoBoton}
              </Button>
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
                  No hay preguntas con esta selección. Quita el filtro o elige otro eje o año.
                </p>
              )}
            </div>
          </section>

          <section
            aria-label={`Tu avance en ${c.specialty?.name ?? "esta especialidad"}`}
            className="grid grid-cols-3 gap-3"
          >
            {[
              { valor: `${global.respondidas}`, texto: `de ${global.total} respondidas` },
              {
                valor: global.respondidas
                  ? `${Math.round((global.acertadas / global.respondidas) * 100)}%`
                  : "—",
                texto: "de aciertos",
              },
              { valor: `${errores}`, texto: "por repasar" },
            ].map((x) => (
              <p key={x.texto} className="rounded-2xl bg-card px-4 py-3.5">
                <span className="block font-serif text-3xl font-semibold leading-none tabular-nums">
                  {x.valor}
                </span>
                <span className="mt-1.5 block text-xs leading-4 text-muted-foreground">
                  {x.texto}
                </span>
              </p>
            ))}
          </section>

          {ultimaRonda && (
            <button
              type="button"
              onClick={() => setViendoUltima(true)}
              className="group/ult flex w-full items-center gap-4 rounded-2xl bg-card p-4 text-left transition-colors hover:bg-highlight-soft"
            >
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-highlight-soft text-highlight transition-colors group-hover/ult:bg-highlight group-hover/ult:text-highlight-foreground"
              >
                <ClipboardList className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold leading-snug">Ver mi última práctica</span>
                <span className="block text-sm text-muted-foreground">
                  {ultimaRonda.resultados.filter((r) => r.ok).length} de{" "}
                  {ultimaRonda.resultados.length} correctas ·{" "}
                  {new Date(ultimaRonda.fecha).toLocaleDateString("es-CL", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })}
                </span>
              </span>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover/ult:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          )}

          {otras.length > 0 && (
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {otras.map((o) => (
                <li key={o.modo}>
                  <button
                    type="button"
                    onClick={() => iniciar(o.modo === modoActual ? actual : { modo: o.modo })}
                    className="flex w-full items-center gap-3 rounded-2xl bg-card p-4 text-left transition-colors hover:bg-highlight-soft"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-highlight-soft text-highlight"
                    >
                      {o.icono === "err" ? (
                        <RotateCcw className="h-5 w-5" />
                      ) : o.icono === "mar" ? (
                        <Bookmark className="h-5 w-5" />
                      ) : (
                        <Shuffle className="h-5 w-5" />
                      )}
                    </span>
                    <span className="flex-1 font-bold leading-snug">{o.texto}</span>
                    {o.cantidad !== null && (
                      <span className="text-sm font-bold tabular-nums text-muted-foreground">
                        {o.cantidad}
                      </span>
                    )}
                    <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <section
          className="space-y-4 lg:col-start-2 lg:row-start-1"
          aria-labelledby="elige-practicar"
        >
          <div>
            <h2 id="elige-practicar" className="text-2xl sm:text-3xl">
              Elige qué practicar
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {vista === "eje"
                ? `Toca un eje y empiezas al instante una ronda de ${tam} preguntas de ese eje.`
                : "Una prueba de un año, en su orden original y desde la primera pregunta que aún no respondes."}
            </p>
          </div>

          {pruebas.length > 0 && (
            <div
              role="tablist"
              aria-label="Cómo elegir"
              className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1"
            >
              {(
                [
                  ["eje", "Por eje"],
                  ["prueba", "Por prueba"],
                ] as const
              ).map(([v, etiqueta]) => (
                <button
                  key={v}
                  type="button"
                  role="tab"
                  aria-selected={vista === v}
                  onClick={() => setVista(v)}
                  className={`h-10 rounded-lg text-sm font-bold transition-colors ${
                    vista === v
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {etiqueta}
                </button>
              ))}
            </div>
          )}

          {vista === "eje" || pruebas.length === 0 ? (
            <ul className="space-y-2.5">
              {ejes.map(({ area: a, d, falladas }) => {
                const elegido = eje === a.id;
                const Icono = ICONOS[a.icono];
                return (
                  <li key={a.id}>
                    <button
                      type="button"
                      onClick={() => iniciar({ modo: "rapida", eje: a.id })}
                      aria-current={elegido ? "true" : undefined}
                      className={`group flex w-full items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-colors hover:bg-highlight-soft ${
                        elegido ? "border-highlight bg-highlight-soft" : "border-border bg-card"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                        style={{ background: areaSoft(a.hue), color: areaAccent(a.hue) }}
                      >
                        <Icono className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1 space-y-1.5">
                        <span className="flex items-baseline justify-between gap-3">
                          <span className="font-bold leading-snug">{a.nombre}</span>
                          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                            {d.respondidas}/{d.total}
                          </span>
                        </span>
                        <span className="block h-1.5 overflow-hidden rounded-full bg-border">
                          <span
                            className="block h-full rounded-full"
                            style={{
                              width: `${d.total ? (d.respondidas / d.total) * 100 : 0}%`,
                              background: areaAccent(a.hue),
                            }}
                          />
                        </span>
                        {falladas > 0 && (
                          <span className="block text-xs font-bold text-ambar-ink">
                            {falladas === 1 ? "1 por repasar" : `${falladas} por repasar`}
                          </span>
                        )}
                      </span>
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul className="grid grid-cols-2 gap-2.5">
              {pruebas.map(({ anio: y, d }) => {
                const completa = d.total > 0 && d.respondidas >= d.total;
                return (
                  <li key={y} className="[&:nth-child(odd):last-child]:col-span-2">
                    <button
                      type="button"
                      onClick={() => iniciar({ modo: "rapida", anio: y })}
                      aria-current={anio === y ? "true" : undefined}
                      className={`w-full rounded-2xl border px-4 py-3.5 text-left transition-colors hover:bg-highlight-soft ${
                        anio === y ? "border-highlight bg-highlight-soft" : "border-border bg-card"
                      }`}
                    >
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="font-serif text-xl font-semibold tabular-nums">{y}</span>
                        <span className="flex items-center gap-1.5 text-xs tabular-nums text-muted-foreground">
                          {completa && (
                            <Check
                              className="h-4 w-4 text-highlight"
                              aria-label="Prueba completa"
                            />
                          )}
                          {d.respondidas}/{d.total}
                        </span>
                      </span>
                      <span className="mt-2.5 block h-1.5 overflow-hidden rounded-full bg-border">
                        <span
                          className="block h-full rounded-full bg-highlight"
                          style={{ width: `${d.total ? (d.respondidas / d.total) * 100 : 0}%` }}
                        />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function Ronda({
  esp,
  preguntas,
  ordenes,
  sesion,
  reanudar,
  alSalir,
  alRepetir,
  alRepasar,
}: {
  esp: string;
  preguntas: Pregunta[];
  ordenes: Record<string, number[]>;
  sesion: Sesion;
  reanudar: RondaEnCurso | undefined;
  alSalir: () => void;
  alRepetir: () => void;
  alRepasar: () => void;
}) {
  const progreso = useProgreso();
  const [i, setI] = useState(reanudar?.i ?? 0);
  usePrecargarImagenes(preguntas, i, 5);
  const [elegida, setElegida] = useState<number | null>(null);
  const [xp, setXp] = useState<number | null>(null);
  const [resultados, setResultados] = useState<{ q: Pregunta; ok: boolean; xp: number }[]>(() => {
    const porId = new Map(preguntas.map((p) => [p.id, p]));
    return (reanudar?.resultados ?? []).flatMap((r) => {
      const q = porId.get(r.id);
      return q ? [{ q, ok: r.ok, xp: r.xp }] : [];
    });
  });
  const [confirmarSalida, setConfirmarSalida] = useState(false);

  const q = preguntas[i];
  const terminada = i >= preguntas.length;

  // Al terminar se guarda el resumen para poder volver a verlo desde la pantalla de Practicar.
  useEffect(() => {
    if (!terminada || resultados.length === 0) return;
    guardarUltimaRonda({
      esp,
      fecha: Date.now(),
      sesion,
      ids: preguntas.map((p) => p.id),
      ordenes,
      resultados: resultados.map((r) => ({ id: r.q.id, ok: r.ok, xp: r.xp })),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [terminada]);
  // Hay algo que perder solo si ya respondió alguna y la ronda sigue abierta.
  const enCurso = resultados.length > 0 && !terminada;

  // Cada respuesta se anota en el dispositivo para poder retomar la ronda si se cierra la página.
  useEffect(() => {
    if (terminada || resultados.length === 0) {
      borrarSesion("ronda", esp);
      return;
    }
    guardarSesion({
      tipo: "ronda",
      esp,
      sesion,
      ids: preguntas.map((p) => p.id),
      ordenes,
      // Si ya respondió la pregunta abierta, al volver sigue en la siguiente.
      i: elegida !== null ? i + 1 : i,
      resultados: resultados.map((r) => ({ id: r.q.id, ok: r.ok, xp: r.xp })),
      guardada: Date.now(),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, elegida, resultados, terminada]);

  // Salir por cualquier camino (Atrás, un enlace, cerrar la pestaña) pide confirmación primero.
  const bloqueo = useBlocker({
    shouldBlockFn: () => enCurso,
    enableBeforeUnload: () => enCurso,
    withResolver: true,
  });

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [i]);

  if (terminada || !q) {
    return (
      <Resumen
        resultados={resultados}
        alSalir={alSalir}
        alRepetir={alRepetir}
        alRepasar={alRepasar}
      />
    );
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
          onClick={() => (enCurso ? setConfirmarSalida(true) : alSalir())}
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

      <AvisoSinConexion />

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

      {(confirmarSalida || bloqueo.status === "blocked") && (
        <ConfirmarSalida
          titulo="¿Seguro que quieres salir?"
          texto={`Llevas ${resultados.length} de ${preguntas.length} preguntas. Lo que respondiste ya quedó guardado y puedes continuar la ronda desde Practicar.`}
          seguir="Seguir practicando"
          salir="Salir por ahora"
          alSeguir={() => {
            setConfirmarSalida(false);
            if (bloqueo.status === "blocked") bloqueo.reset();
          }}
          alSalir={() => {
            if (bloqueo.status === "blocked") bloqueo.proceed();
            else alSalir();
          }}
        />
      )}
    </div>
  );
}

function Resumen({
  resultados,
  alSalir,
  alRepetir,
  alRepasar,
}: {
  resultados: { q: Pregunta; ok: boolean; xp: number }[];
  alSalir: () => void;
  alRepetir: () => void;
  alRepasar: () => void;
}) {
  const total = resultados.length;
  const aciertos = resultados.filter((r) => r.ok).length;
  const pct = total ? Math.round((aciertos / total) * 100) : 0;
  const xp = resultados.reduce((s, r) => s + r.xp, 0);
  const falladas = resultados.filter((r) => !r.ok).length;
  const mensaje =
    pct >= 80
      ? "¡Excelente ronda!"
      : pct >= 50
        ? "Buen avance, sigue así"
        : "Cada error enseña algo";

  // «Tus respuestas»: con rondas largas solo se ve un tramo; el resto se abre a pedido.
  const [filtro, setFiltro] = useState<"falladas" | "correctas" | "todas">(
    falladas > 0 ? "falladas" : "todas",
  );
  const [verTodas, setVerTodas] = useState(false);
  const POR_DEFECTO = 12;
  const lista = resultados
    .map((r, k) => ({ ...r, k }))
    .filter((r) => (filtro === "todas" ? true : filtro === "falladas" ? !r.ok : r.ok));
  const visibles = verTodas ? lista : lista.slice(0, POR_DEFECTO);
  const filtros = (
    [
      ["falladas", "Falladas", falladas],
      ["correctas", "Correctas", aciertos],
      ["todas", "Todas", total],
    ] as const
  ).filter(([v, , n]) => v === "todas" || (n > 0 && n < total));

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
    <div className="grid max-w-5xl gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-start lg:gap-6">
      <div className="space-y-5 lg:space-y-6">
        <section className="space-y-6 rounded-3xl bg-card p-6 sm:p-8">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:gap-5">
            <p className="flex items-baseline font-serif leading-none text-highlight">
              <span className="text-7xl font-semibold tabular-nums sm:text-8xl">{aciertos}</span>
              <span className="ml-2 whitespace-nowrap text-2xl text-muted-foreground sm:text-3xl">
                de {total}
              </span>
            </p>
            <div className="min-w-0 pb-1">
              <h1 className="text-2xl leading-tight sm:text-3xl">{mensaje}</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {pct} % de aciertos ·{" "}
                <span className="anim-xp font-bold text-highlight">+{xp} XP</span>
              </p>
            </div>
          </div>

          <div
            className={`flex h-2.5 overflow-hidden rounded-full ${total > 30 ? "gap-px" : "gap-1"}`}
            role="img"
            aria-label={`${aciertos} correctas y ${falladas} incorrectas de ${total}`}
          >
            {resultados.map(({ q, ok }) => (
              <span
                key={q.id}
                className={`min-w-0 flex-1 ${total > 30 ? "" : "rounded-full"} ${ok ? "bg-highlight" : "bg-ambar"}`}
              />
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {falladas > 0 ? (
              <>
                <Button variant="highlight" className="h-12 font-bold" onClick={alRepasar}>
                  <RotateCcw /> Repasar mis errores ({falladas})
                </Button>
                <Button variant="outline" className="h-12 font-semibold" onClick={alRepetir}>
                  Otra ronda
                </Button>
              </>
            ) : (
              <>
                <Button variant="highlight" className="h-12 font-bold" onClick={alRepetir}>
                  <RotateCcw /> Otra ronda
                </Button>
                <Button variant="outline" className="h-12 font-semibold" onClick={alSalir}>
                  Cambiar filtros
                </Button>
              </>
            )}
          </div>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold">
            {falladas > 0 && (
              <button
                type="button"
                onClick={alSalir}
                className="underline underline-offset-4 hover:decoration-highlight hover:decoration-2"
              >
                Cambiar filtros
              </button>
            )}
            <Link
              to="/progreso"
              className="underline underline-offset-4 hover:decoration-highlight hover:decoration-2"
            >
              Ver mi progreso
            </Link>
          </p>
        </section>
      </div>

      {porEje.length > 0 && (
        <section className="space-y-5 rounded-3xl bg-card p-6 sm:p-8">
          <h2 className="text-xl">Por eje</h2>
          <ul className="space-y-4">
            {porEje.map((e) => {
              const por = Math.round((e.ok / e.total) * 100);
              return (
                <li key={e.nombre} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="inline-flex min-w-0 items-center gap-2 font-semibold">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ background: areaAccent(e.hue) }}
                      />
                      <span className="truncate">{e.nombre}</span>
                    </span>
                    <span className="shrink-0 tabular-nums text-muted-foreground">
                      {e.ok} de {e.total}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-border">
                    <div
                      className={`h-full rounded-full ${por >= 50 ? "bg-highlight" : "bg-ambar"}`}
                      style={{ width: `${por}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
          {reforzar ? (
            <p className="border-t border-border pt-4 text-sm leading-6">
              Refuerza primero <strong>{reforzar.nombre}</strong>: acertaste {reforzar.ok} de{" "}
              {reforzar.total}.
            </p>
          ) : (
            <p className="border-t border-border pt-4 text-sm leading-6">
              Sin errores: todos los ejes de esta ronda los respondiste bien.
            </p>
          )}
        </section>
      )}

      <section
        aria-labelledby="tus-respuestas"
        className="rounded-3xl bg-card p-6 sm:p-8 lg:col-span-2"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="tus-respuestas" className="text-xl">
            Tus respuestas
          </h2>
          {filtros.length > 1 && (
            <div
              role="tablist"
              aria-label="Filtrar respuestas"
              className="flex w-full gap-1 rounded-xl bg-muted p-1 sm:w-auto"
            >
              {filtros.map(([v, etiqueta, n]) => (
                <button
                  key={v}
                  type="button"
                  role="tab"
                  aria-selected={filtro === v}
                  onClick={() => {
                    setFiltro(v);
                    setVerTodas(false);
                  }}
                  className={`h-9 flex-1 whitespace-nowrap rounded-lg px-2 text-sm font-bold transition-colors sm:flex-none sm:px-3 ${
                    filtro === v
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {etiqueta} <span className="tabular-nums opacity-70">{n}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <ol className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map(({ q, ok, k }) => (
            <li
              key={q.id}
              className="flex items-center gap-3 rounded-2xl bg-background px-3 py-2.5"
            >
              <span
                aria-label={ok ? "Correcta" : "Incorrecta"}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  ok
                    ? "bg-highlight text-highlight-foreground"
                    : "border-2 border-ambar text-ambar-ink"
                }`}
              >
                {ok ? (
                  <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                ) : (
                  <X className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                )}
              </span>
              <span className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
                <span className="flex max-w-full items-center gap-2">
                  <span className="text-sm font-bold tabular-nums text-muted-foreground">
                    {k + 1}
                  </span>
                  <ChipEje q={q} />
                </span>
                <span className="text-xs text-muted-foreground">
                  ECEP {q.y}, pregunta {q.n}
                </span>
              </span>
            </li>
          ))}
        </ol>

        {lista.length > POR_DEFECTO && (
          <button
            type="button"
            onClick={() => setVerTodas((v) => !v)}
            className="mt-4 inline-flex h-10 items-center rounded-xl border border-border px-4 text-sm font-bold transition-colors hover:bg-highlight-soft"
          >
            {verTodas ? "Ver menos" : `Ver las ${lista.length - POR_DEFECTO} restantes`}
          </button>
        )}
        {falladas > 0 && (
          <p className="mt-4 text-sm text-muted-foreground">
            Las incorrectas quedaron guardadas en «Mis errores» para repasarlas cuando quieras.
          </p>
        )}
      </section>
    </div>
  );
}
