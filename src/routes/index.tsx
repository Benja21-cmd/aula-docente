import { ENLACE_COMPARTIR, IMAGEN_COMPARTIR, SITIO_PUBLICO, canonica, jsonLd } from "@/lib/base";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Flame,
  ListChecks,
  RotateCcw,
  Target,
  Timer,
  TrendingUp,
} from "lucide-react";
import type { ReactNode } from "react";
import { InvitacionRegistro } from "@/components/Registro";
import { useEffect, useState } from "react";
import { HojaRespuestas, type MarcaHoja } from "@/components/ecep/HojaRespuestas";
import { Cargando } from "@/components/ContentEmpty";
import { Button } from "@/components/ui/button";
import type { Contenido } from "@/data/catalog";
import { useContenido, useSinEleccion } from "@/lib/especialidad";
import { calcularPreparacion, ETIQUETAS, type NivelPrep } from "@/lib/preparacion";
import {
  delEspecialidad,
  dominio,
  nivelDe,
  rachaDias,
  useProgreso,
  type EnsayoGuardado,
} from "@/lib/progress";
import { calcularRuta, type PasoRuta } from "@/lib/ruta";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: canonica("/") }],
    scripts: [
      jsonLd({
        "@graph": [
          {
            "@type": "WebSite",
            "@id": `${SITIO_PUBLICO}/#sitio`,
            name: "DeProfe!",
            url: `${SITIO_PUBLICO}/`,
            inLanguage: "es-CL",
            description:
              "Practica la ECEP con preguntas reales de ediciones anteriores, ensayos cronometrados y explicación paso a paso.",
            publisher: { "@id": `${SITIO_PUBLICO}/#organizacion` },
          },
          {
            "@type": "Organization",
            "@id": `${SITIO_PUBLICO}/#organizacion`,
            name: "DeProfe!",
            url: `${SITIO_PUBLICO}/`,
            logo: `${SITIO_PUBLICO}/deprofe-icon-256.png`,
          },
        ],
      }),
    ],
    meta: [
      { title: "DeProfe! — Practica la ECEP con las preguntas que ya salieron" },
      {
        name: "description",
        content:
          "Estudia por eje, practica con preguntas reales de la ECEP y rinde ensayos cronometrados con explicación paso a paso.",
      },
      { property: "og:title", content: "DeProfe! — Prepara la ECEP practicando" },
      {
        property: "og:description",
        content:
          "Preguntas reales de la Evaluación de Conocimientos Específicos y Pedagógicos, con corrección inmediata.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "DeProfe!" },
      { property: "og:url", content: ENLACE_COMPARTIR },
      { property: "og:locale", content: "es_CL" },
      { property: "og:image", content: IMAGEN_COMPARTIR },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "DeProfe! — Prepara la ECEP practicando" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: IMAGEN_COMPARTIR },
      { name: "twitter:image:alt", content: "DeProfe! — Prepara la ECEP practicando" },
    ],
  }),
  component: Index,
});

function marcasDe(e: EnsayoGuardado | undefined): MarcaHoja[] {
  if (!e) return Array.from({ length: 60 }, () => "vacia");
  if (e.ids && e.erradas) {
    const malas = new Set(e.erradas);
    return e.ids.map((id) => (malas.has(id) ? "mal" : "ok"));
  }
  return Array.from({ length: e.total }, (_, i) => (i < e.correctas ? "ok" : "mal"));
}

const NIVELES: NivelPrep[] = ["inicial", "en-desarrollo", "buen-nivel", "muy-buen-nivel"];

function destinoPaso(paso: PasoRuta, ejeId: string | undefined, hayFichas: boolean) {
  switch (paso.id) {
    case "estudiar":
      if (!hayFichas) {
        return ejeId ? (
          <Link to="/practicar" search={{ eje: ejeId as never }}>
            {paso.accion}
          </Link>
        ) : (
          <Link to="/practicar">{paso.accion}</Link>
        );
      }
      return ejeId ? (
        <Link to="/biblioteca" search={{ eje: ejeId as never }}>
          {paso.accion}
        </Link>
      ) : (
        <Link to="/biblioteca">{paso.accion}</Link>
      );
    case "repasar":
      return (
        <Link to="/practicar" search={{ modo: "errores" }}>
          {paso.accion}
        </Link>
      );
    default:
      return <Link to="/ensayo">{paso.accion}</Link>;
  }
}

/** Los cuatro pasos de la ruta en una fila: hecho, el actual y los que vienen. */
function Pasos({ pasos }: { pasos: PasoRuta[] }) {
  return (
    <ol className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
      {pasos.map((paso, i) => {
        const actual = paso.estado === "actual";
        const hecho = paso.estado === "hecho";
        return (
          <li
            key={paso.id}
            aria-current={actual ? "step" : undefined}
            className="flex min-w-0 items-center gap-2.5 text-sm"
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                hecho
                  ? "bg-highlight text-highlight-foreground"
                  : actual
                    ? "bg-ambar text-marino"
                    : "border border-input bg-card text-muted-foreground"
              }`}
            >
              {hecho ? <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" /> : i + 1}
            </span>
            <span
              className={`min-w-0 break-words leading-snug ${
                actual ? "font-bold text-foreground" : "text-muted-foreground"
              } ${hecho ? "line-through decoration-1" : ""}`}
            >
              {paso.titulo}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function Modo({
  to,
  search,
  icono,
  titulo,
  detalle,
  marca,
}: {
  to: "/ensayo" | "/practicar" | "/biblioteca";
  search?: Record<string, string>;
  icono: ReactNode;
  titulo: string;
  detalle: string;
  marca?: string;
}) {
  return (
    <Link
      to={to}
      search={search as never}
      className="group flex items-start gap-4 bg-card p-5 transition-colors hover:bg-highlight-soft/60"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-highlight-soft text-highlight">
        {icono}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="font-serif text-xl font-medium leading-snug">{titulo}</span>
          {marca && (
            <span className="rounded-full bg-ambar-soft px-2 py-0.5 text-xs font-bold text-ambar-ink">
              {marca}
            </span>
          )}
        </span>
        <span className="mt-1 block text-sm leading-6 text-muted-foreground">{detalle}</span>
      </span>
      <ArrowRight
        className="mt-3 h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-highlight"
        aria-hidden="true"
      />
    </Link>
  );
}

/** Burbujas como las de la hoja de respuestas: azul si la dominas, ámbar si ya la practicaste. */
const BURBUJAS = 20;
function Burbujas({
  dominadas,
  vistas,
  total,
}: {
  dominadas: number;
  vistas: number;
  total: number;
}) {
  const k = (n: number) => (total ? Math.min(BURBUJAS, Math.round((n / total) * BURBUJAS)) : 0);
  const dom = Math.max(k(dominadas), dominadas > 0 ? 1 : 0);
  const vis = Math.max(k(vistas), dom + (vistas > dominadas ? 1 : 0));
  return (
    <span aria-hidden="true" className="flex w-full max-w-md gap-[3px] sm:gap-1">
      {Array.from({ length: BURBUJAS }, (_, i) => (
        <span
          key={i}
          className={`aspect-square min-w-0 flex-1 rounded-full border-[1.5px] ${
            i < dom
              ? "border-highlight bg-highlight"
              : i < vis
                ? "border-ambar bg-ambar"
                : "border-input bg-card"
          }`}
        />
      ))}
    </span>
  );
}

function Index() {
  const c = useContenido();
  const sinEleccion = useSinEleccion();
  const navigate = useNavigate();
  // Quien llega por primera vez elige primero nivel y especialidad, en vez de caer en una por defecto.
  useEffect(() => {
    if (sinEleccion) void navigate({ to: "/especialidades", replace: true });
  }, [sinEleccion, navigate]);
  const progreso = delEspecialidad(useProgreso(), c.specialty?.id ?? "");
  const [listo, setListo] = useState(false);
  useEffect(() => setListo(true), []);

  const ids = c.puntuables.map((q) => q.id);
  const dom = dominio(progreso, ids);
  const racha = rachaDias(progreso.dias);
  const ultimo = listo ? progreso.ensayos[0] : undefined;
  const marcas = marcasDe(ultimo);
  // En el servidor y en la primera pintura se muestra el estado inicial, igual que sin historial.
  const e = listo ? progreso : { ...progreso, ensayos: [], respuestas: {}, fichasVistas: [] };
  const ruta = calcularRuta(e, c);
  const prep = calcularPreparacion(e, c);
  const posNivel = NIVELES.indexOf(prep.nivel);
  const ultimoPct = ultimo ? Math.round((ultimo.correctas / ultimo.total) * 100) : null;

  if (sinEleccion || c.cargando) return <Cargando />;

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <h1 className="text-4xl leading-[1.05] sm:text-5xl">Tu preparación</h1>
          <p className="mt-3 max-w-[52ch] text-base leading-7 text-muted-foreground">
            {c.specialty?.name ? `${c.specialty.name}: ` : ""}
            {c.puntuables.length} preguntas de las pruebas {c.anios[0]} a{" "}
            {c.anios[c.anios.length - 1]}
            {c.hayExplicaciones
              ? ", con la explicación paso a paso de cada una."
              : ", con la respuesta correcta de cada una."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild variant="highlight" className="h-11 rounded-xl px-6 text-base">
            <Link to="/ensayo">{ultimo ? "Rendir otro ensayo" : "Rendir mi primer ensayo"}</Link>
          </Button>
          <Button asChild variant="outline" className="h-11 rounded-xl bg-card px-5 text-base">
            <Link to="/practicar" search={{ modo: "rapida" }}>
              Practicar sin reloj
            </Link>
          </Button>
        </div>
      </header>

      <section
        aria-label="Resumen"
        className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4"
      >
        {[
          {
            icono: <Check className="h-4 w-4" aria-hidden="true" />,
            etiqueta: "Dominadas",
            valor: listo ? dom.dominadas : 0,
            nota: `de ${dom.total} preguntas`,
            barra: dom.total ? Math.round(((listo ? dom.dominadas : 0) / dom.total) * 100) : 0,
          },
          {
            icono: <ListChecks className="h-4 w-4" aria-hidden="true" />,
            etiqueta: "Último ensayo",
            valor: ultimoPct !== null ? `${ultimoPct}%` : "—",
            nota: ultimo ? `${ultimo.correctas} de ${ultimo.total} correctas` : "Aún no rindes uno",
          },
          {
            icono: <TrendingUp className="h-4 w-4" aria-hidden="true" />,
            etiqueta: "Preparación",
            valor: prep.pct !== null ? `${prep.pct}%` : "—",
            nota: ETIQUETAS[prep.nivel],
          },
          {
            icono: <Flame className="h-4 w-4" aria-hidden="true" />,
            etiqueta: "Racha",
            valor: listo ? racha : 0,
            nota: racha === 1 ? "día seguido" : "días seguidos",
          },
        ].map((d) => (
          <div key={d.etiqueta} className="flex flex-col gap-1 bg-card p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
              <span className="text-highlight">{d.icono}</span>
              {d.etiqueta}
            </p>
            <p className="font-serif text-4xl font-medium leading-none tabular-nums text-foreground sm:text-5xl">
              {d.valor}
            </p>
            <p className="text-sm text-muted-foreground">{d.nota}</p>
            {d.barra !== undefined && (
              <span className="mt-2 block h-1 overflow-hidden rounded-full bg-highlight-soft">
                <span
                  className="block h-full rounded-full bg-highlight transition-[width] duration-700"
                  style={{ width: `${Math.max(d.barra, d.barra ? 3 : 0)}%` }}
                />
              </span>
            )}
          </div>
        ))}
      </section>

      <section
        aria-labelledby="siguiente-titulo"
        className="relative mb-7 grid gap-6 rounded-2xl rounded-bl-sm bg-highlight-soft p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:items-center lg:gap-10"
      >
        <span
          aria-hidden="true"
          className="absolute -bottom-3.5 left-7 h-4 w-7 bg-highlight-soft [clip-path:polygon(0_0,100%_0,0_100%)]"
        />
        <div className="flex flex-col gap-5">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold text-highlight">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-ambar" />
              Tu siguiente paso
            </p>
            <h2 id="siguiente-titulo" className="mt-2 text-3xl leading-tight sm:text-4xl">
              {ruta.actual.titulo}
            </h2>
            <p className="mt-2 max-w-[48ch] text-base leading-7 text-foreground/75">
              {ruta.actual.detalle}
            </p>
          </div>
          <div>
            <Button asChild variant="highlight" className="h-11 rounded-xl px-6 text-base">
              {destinoPaso(ruta.actual, ruta.ejeDebil?.id, c.hayFichas)}
            </Button>
          </div>
          <div className="border-t border-highlight/15 pt-5">
            <Pasos pasos={ruta.pasos} />
          </div>
        </div>

        <figure className="hidden sm:block">
          <HojaRespuestas
            marcas={marcas}
            animar
            etiqueta={
              ultimo
                ? "Hoja de respuestas de tu último ensayo"
                : "Hoja de respuestas de 60 preguntas"
            }
            grande
            className="gap-2"
          />
          <figcaption className="mt-3 text-sm leading-6 text-foreground/70">
            {ultimo
              ? `Tu último ensayo: ${ultimo.correctas} de ${ultimo.total}. Las rojas vuelven en el próximo.`
              : "60 preguntas en 2 h 30 min, como la prueba."}
          </figcaption>
        </figure>
      </section>

      <InvitacionRegistro origen="resumen" exigirProgreso={false} />

      <section aria-labelledby="modos-titulo" className="space-y-4">
        <h2 id="modos-titulo" className="text-2xl sm:text-3xl">
          Cómo quieres practicar
        </h2>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
          <Modo
            to="/ensayo"
            marca="2 h 30 min"
            icono={<Timer className="h-5 w-5" />}
            titulo="Ensayo con reloj"
            detalle="60 preguntas, sin ayudas, como la prueba."
          />
          <Modo
            to="/practicar"
            search={{ modo: "rapida" }}
            icono={<Target className="h-5 w-5" />}
            titulo="Práctica sin reloj"
            detalle="Una pregunta a la vez. Ves al instante si acertaste y por qué."
          />
          <Modo
            to="/practicar"
            search={{ modo: "errores" }}
            icono={<RotateCcw className="h-5 w-5" />}
            titulo="Repasar errores"
            detalle={
              prep.falladas > 0
                ? `${prep.falladas} ${prep.falladas === 1 ? "pregunta espera" : "preguntas esperan"} un segundo intento.`
                : "Aquí vuelven las preguntas que falles, con las alternativas en otro orden."
            }
          />
          <Modo
            to={c.hayFichas ? "/biblioteca" : "/practicar"}
            icono={<ListChecks className="h-5 w-5" />}
            titulo={c.hayFichas ? "Estudiar por eje" : "Practicar por eje"}
            detalle={
              c.hayFichas
                ? "Fichas de cada eje temático antes de pasar a las preguntas."
                : "Elige un eje y resuelve solo sus preguntas."
            }
          />
        </div>
      </section>

      <section aria-labelledby="ejes-titulo" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <h2 id="ejes-titulo" className="text-2xl sm:text-3xl">
              Tus ejes
            </h2>
            <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span aria-hidden="true" className="h-3 w-3 rounded-full bg-highlight" />
                Dominada
              </span>
              <span className="flex items-center gap-1.5">
                <span aria-hidden="true" className="h-3 w-3 rounded-full bg-ambar" />
                En práctica
              </span>
              <span className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 rounded-full border-[1.5px] border-input bg-card"
                />
                Sin ver
              </span>
            </p>
          </div>
          <div className="space-y-1.5" role="img" aria-label={`Preparación: ${prep.etiqueta}`}>
            <div className="flex w-40 gap-1">
              {NIVELES.map((n, i) => (
                <span
                  key={n}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
                    i <= posNivel && prep.pct !== null ? "bg-highlight" : "bg-border"
                  }`}
                />
              ))}
            </div>
            <p className="text-xs font-semibold text-muted-foreground">
              Nivel: {ETIQUETAS[prep.nivel]}
            </p>
          </div>
        </div>
        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {c.areas.map((a) => {
            const delEje = c.puntuables.filter((q) => q.a === a.id).map((q) => q.id);
            const d = dominio(progreso, delEje);
            return (
              <li key={a.id}>
                <Link
                  to="/practicar"
                  search={{ eje: a.id }}
                  className="group grid items-center gap-x-8 gap-y-3 p-4 transition-colors hover:bg-highlight-soft/60 sm:p-5 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)_auto]"
                >
                  <span className="block min-w-0">
                    <span className="block font-semibold leading-snug">{a.nombre}</span>
                    <span className="mt-0.5 block text-sm tabular-nums text-muted-foreground">
                      {d.dominadas} dominadas de {d.total}
                    </span>
                  </span>
                  <Burbujas dominadas={d.dominadas} vistas={d.respondidas} total={d.total} />
                  <span className="hidden items-center gap-1.5 text-sm font-bold text-highlight lg:flex">
                    Practicar
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
