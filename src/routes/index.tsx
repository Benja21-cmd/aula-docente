import { createFileRoute, Link } from "@tanstack/react-router";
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
import { useEffect, useState } from "react";
import { HojaRespuestas, type MarcaHoja } from "@/components/ecep/HojaRespuestas";
import { Cargando } from "@/components/ContentEmpty";
import { Button } from "@/components/ui/button";
import { areaAccent } from "@/data/ecep/areas";
import type { Contenido } from "@/data/catalog";
import { useContenido } from "@/lib/especialidad";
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
    meta: [
      { title: "KRENTIA — Practica la ECEP con las preguntas que ya salieron" },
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
            className="flex items-center gap-2.5 text-sm"
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                hecho
                  ? "bg-foreground text-background"
                  : actual
                    ? "bg-highlight text-highlight-foreground"
                    : "border border-input bg-card text-muted-foreground"
              }`}
            >
              {hecho ? <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" /> : i + 1}
            </span>
            <span
              className={`leading-snug ${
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

function Dato({
  icono,
  tono,
  etiqueta,
  valor,
  nota,
  oscuro = false,
}: {
  icono: ReactNode;
  tono: string;
  etiqueta: string;
  valor: ReactNode;
  nota: string;
  oscuro?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-3 rounded-2xl p-4 ${
        oscuro ? "bg-primary text-primary-foreground" : "bg-card"
      }`}
    >
      <span className="flex items-center gap-2.5 text-sm font-semibold">
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-lg ${
            oscuro ? "bg-white/15 text-primary-foreground" : tono
          }`}
          aria-hidden="true"
        >
          {icono}
        </span>
        {etiqueta}
      </span>
      <span className="font-serif text-4xl font-medium leading-none tabular-nums">{valor}</span>
      <span
        className={`text-xs ${oscuro ? "text-primary-foreground/75" : "text-muted-foreground"}`}
      >
        {nota}
      </span>
    </div>
  );
}

function Modo({
  to,
  search,
  tono,
  icono,
  titulo,
  detalle,
}: {
  to: "/ensayo" | "/practicar" | "/biblioteca";
  search?: Record<string, string>;
  tono: string;
  icono: ReactNode;
  titulo: string;
  detalle: string;
}) {
  return (
    <Link
      to={to}
      search={search as never}
      className={`group flex h-full flex-col gap-4 rounded-2xl p-5 transition-colors ${tono}`}
    >
      <span className="flex items-start justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-card/70">
          {icono}
        </span>
        <ArrowRight
          className="h-5 w-5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
          aria-hidden="true"
        />
      </span>
      <span>
        <span className="block font-serif text-xl font-medium leading-snug">{titulo}</span>
        <span className="mt-1 block text-sm leading-6 text-foreground/70">{detalle}</span>
      </span>
    </Link>
  );
}

function Index() {
  const c = useContenido();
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

  if (c.cargando) return <Cargando />;

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <h1 className="text-4xl leading-[1.05] sm:text-5xl">Tu preparación</h1>
          <p className="mt-3 max-w-[52ch] text-base leading-7 text-muted-foreground">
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

      <section aria-label="Resumen" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Dato
          oscuro
          icono={<Check className="h-4 w-4" aria-hidden="true" />}
          tono=""
          etiqueta="Dominadas"
          valor={listo ? dom.dominadas : 0}
          nota={`de ${dom.total} preguntas`}
        />
        <Dato
          icono={<ListChecks className="h-4 w-4" />}
          tono="bg-sky text-sky-ink"
          etiqueta="Último ensayo"
          valor={ultimoPct !== null ? `${ultimoPct}%` : "—"}
          nota={ultimo ? `${ultimo.correctas} de ${ultimo.total} correctas` : "Aún no rindes uno"}
        />
        <Dato
          icono={<TrendingUp className="h-4 w-4" />}
          tono="bg-mint text-mint-ink"
          etiqueta="Preparación"
          valor={prep.pct !== null ? `${prep.pct}%` : "—"}
          nota={ETIQUETAS[prep.nivel]}
        />
        <Dato
          icono={<Flame className="h-4 w-4" />}
          tono="bg-sun text-sun-ink"
          etiqueta="Racha"
          valor={listo ? racha : 0}
          nota={racha === 1 ? "día seguido" : "días seguidos"}
        />
      </section>

      <section
        aria-labelledby="siguiente-titulo"
        className="grid gap-6 rounded-2xl bg-sky p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:items-center lg:gap-10"
      >
        <div className="flex flex-col gap-5">
          <div>
            <p className="text-sm font-semibold text-sky-ink">Tu siguiente paso</p>
            <h2 id="siguiente-titulo" className="mt-1 text-3xl leading-tight sm:text-4xl">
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
          <div className="border-t border-foreground/10 pt-5">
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
            className="gap-2 [&_li>*]:bg-card/60"
          />
          <figcaption className="mt-3 text-sm leading-6 text-sky-ink">
            {ultimo
              ? `Tu último ensayo: ${ultimo.correctas} de ${ultimo.total}. Las tachadas vuelven en el próximo.`
              : "60 preguntas en 90 minutos, como la prueba."}
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="modos-titulo" className="space-y-4">
        <h2 id="modos-titulo" className="text-2xl sm:text-3xl">
          Cómo quieres practicar
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Modo
            to="/ensayo"
            tono="bg-sun hover:bg-sun/70"
            icono={<Timer className="h-5 w-5 text-sun-ink" />}
            titulo="Ensayo con reloj"
            detalle="60 preguntas en 90 minutos, sin ayudas, como la prueba."
          />
          <Modo
            to="/practicar"
            search={{ modo: "rapida" }}
            tono="bg-mint hover:bg-mint/70"
            icono={<Target className="h-5 w-5 text-mint-ink" />}
            titulo="Práctica sin reloj"
            detalle="Una pregunta a la vez. Ves al instante si acertaste y por qué."
          />
          <Modo
            to="/practicar"
            search={{ modo: "errores" }}
            tono="bg-rose hover:bg-rose/70"
            icono={<RotateCcw className="h-5 w-5 text-rose-ink" />}
            titulo="Repasar errores"
            detalle={
              prep.falladas > 0
                ? `${prep.falladas} ${prep.falladas === 1 ? "pregunta espera" : "preguntas esperan"} un segundo intento.`
                : "Aquí vuelven las preguntas que falles, con las alternativas en otro orden."
            }
          />
          <Modo
            to={c.hayFichas ? "/biblioteca" : "/practicar"}
            tono="bg-lilac hover:bg-lilac/70"
            icono={<ListChecks className="h-5 w-5 text-lilac-ink" />}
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
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="ejes-titulo" className="text-2xl sm:text-3xl">
            Tus ejes
          </h2>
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
        <ul
          className={`grid gap-3 sm:grid-cols-2 ${c.areas.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
        >
          {c.areas.map((a) => {
            const delEje = c.puntuables.filter((q) => q.a === a.id).map((q) => q.id);
            const d = dominio(progreso, delEje);
            const w = d.total ? Math.round((d.dominadas / d.total) * 100) : 0;
            return (
              <li key={a.id}>
                <Link
                  to="/practicar"
                  search={{ eje: a.id }}
                  className="group flex h-full flex-col justify-between gap-5 rounded-2xl bg-card p-4 transition-colors hover:bg-accent"
                >
                  <span className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-3 w-3 shrink-0 rounded-full"
                      style={{ background: areaAccent(a.hue) }}
                    />
                    <span className="font-semibold leading-snug">{a.nombre}</span>
                  </span>
                  <span className="block space-y-2">
                    <span className="block h-1.5 overflow-hidden rounded-full bg-border">
                      <span
                        className="block h-full rounded-full transition-[width] duration-700"
                        style={{
                          width: `${Math.max(w, d.dominadas ? 4 : 0)}%`,
                          background: areaAccent(a.hue),
                        }}
                      />
                    </span>
                    <span className="flex justify-between text-xs tabular-nums text-muted-foreground">
                      <span>{d.dominadas} dominadas</span>
                      <span>{d.total} preguntas</span>
                    </span>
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
