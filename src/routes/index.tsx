import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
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

/** Ruta de estudio: cuatro pasos que se repiten, con el nivel de preparación al lado. */
function RutaEstudio({ c }: { c: Contenido }) {
  const progreso = delEspecialidad(useProgreso(), c.specialty?.id ?? "");
  const [listo, setListo] = useState(false);
  useEffect(() => setListo(true), []);
  // En el servidor y en la primera pintura se muestra el estado inicial, igual que sin historial.
  const e = listo ? progreso : { ...progreso, ensayos: [], respuestas: {}, fichasVistas: [] };
  const ruta = calcularRuta(e, c);
  const prep = calcularPreparacion(e, c);
  const posNivel = NIVELES.indexOf(prep.nivel);

  return (
    <section aria-labelledby="ruta-titulo" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div className="space-y-1">
          <h2 id="ruta-titulo" className="text-2xl font-extrabold sm:text-3xl">
            Tu ruta de estudio
          </h2>
          <p className="max-w-[46ch] text-sm leading-6 text-muted-foreground">
            Cada ensayo te dice qué reforzar. Sigue los pasos y vuelve a empezar.
          </p>
        </div>
        <div className="space-y-2">
          <div className="flex w-44 gap-1" role="img" aria-label={`Preparación: ${prep.etiqueta}`}>
            {NIVELES.map((n, i) => (
              <span
                key={n}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
                  i <= posNivel ? "bg-highlight" : "bg-border"
                }`}
              />
            ))}
          </div>
          <p className="text-sm font-semibold">
            Preparación: {ETIQUETAS[prep.nivel]}
            {prep.pct !== null ? ` (${prep.pct} %)` : ""}
          </p>
        </div>
      </div>

      <ol className="grid gap-3 md:grid-cols-4">
        {ruta.pasos.map((paso, i) => {
          const actual = paso.estado === "actual";
          const hecho = paso.estado === "hecho";
          return (
            <li
              key={paso.id}
              aria-current={actual ? "step" : undefined}
              className={`flex flex-col gap-3 rounded-lg border p-4 transition-colors ${
                actual
                  ? "border-highlight bg-highlight-soft"
                  : hecho
                    ? "border-border bg-background"
                    : "border-border bg-background"
              }`}
            >
              <span className="flex items-center gap-2.5 text-sm font-semibold">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    hecho
                      ? "bg-foreground text-background"
                      : actual
                        ? "bg-highlight text-highlight-foreground"
                        : "border border-input text-muted-foreground"
                  }`}
                >
                  {hecho ? (
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                  ) : (
                    i + 1
                  )}
                </span>
                <span className={actual ? "text-highlight" : "text-muted-foreground"}>
                  {hecho ? "Hecho" : actual ? "Ahora" : "Después"}
                </span>
              </span>
              <span
                className={`block font-extrabold leading-snug ${
                  actual ? "text-lg" : "text-base md:text-lg"
                } ${hecho ? "text-muted-foreground" : ""}`}
              >
                {paso.titulo}
              </span>
              <span
                className={`flex-1 text-sm leading-6 text-muted-foreground ${
                  actual ? "block" : "hidden md:block"
                }`}
              >
                {paso.detalle}
              </span>
              {actual && (
                <Button asChild variant="highlight" className="h-11">
                  {destinoPaso(paso, ruta.ejeDebil?.id, c.hayFichas)}
                </Button>
              )}
            </li>
          );
        })}
      </ol>

      <p className="text-xs leading-5 text-muted-foreground">
        La preparación es un indicador de esta plataforma, calculado con tu último ensayo y las
        preguntas que ya dominas. No es una predicción oficial de la ECEP.
      </p>
    </section>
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
  const nivel = nivelDe(progreso.xp);
  const conProgreso = listo && (dom.respondidas > 0 || progreso.ensayos.length > 0);
  const ultimo = listo ? progreso.ensayos[0] : undefined;
  const marcas = marcasDe(ultimo);

  if (c.cargando) return <Cargando />;

  return (
    <div className="space-y-20 sm:space-y-28">
      <section className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <h1 className="max-w-[14ch] text-[2.6rem] leading-[1.02] sm:text-6xl">
            Practica la ECEP con preguntas reales
          </h1>
          <p className="mt-5 max-w-[40ch] text-base leading-7 text-muted-foreground">
            {c.puntuables.length} preguntas de las pruebas {c.anios[0]} a{" "}
            {c.anios[c.anios.length - 1]}
            {c.hayExplicaciones
              ? ", con la explicación de cada una."
              : ", con la respuesta correcta de cada una."}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button asChild variant="highlight" className="h-13 px-7 text-base">
              <Link to="/ensayo">
                {ultimo ? "Rendir mi próximo ensayo" : "Rendir mi primer ensayo"}
              </Link>
            </Button>
            <Link
              to="/practicar"
              search={{ modo: "rapida" }}
              className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-highlight"
            >
              Practicar sin reloj
            </Link>
          </div>
          {conProgreso && (
            <p className="mt-10 text-sm text-muted-foreground">
              {dom.dominadas} de {dom.total} dominadas, {racha} {racha === 1 ? "día" : "días"} de
              racha, nivel {nivel.nivel}.
            </p>
          )}
        </div>

        <figure>
          <HojaRespuestas
            marcas={marcas}
            animar
            etiqueta={
              ultimo
                ? "Hoja de respuestas de tu último ensayo"
                : "Hoja de respuestas de 60 preguntas"
            }
            className="gap-1.5 sm:gap-2"
          />
          <figcaption className="mt-5 text-sm leading-6 text-muted-foreground">
            {ultimo ? (
              <>
                Tu último ensayo: {ultimo.correctas} de {ultimo.total}. Las tachadas vuelven en el
                próximo.
              </>
            ) : (
              <>60 preguntas en 90 minutos, como la prueba.</>
            )}
          </figcaption>
        </figure>
      </section>

      <RutaEstudio c={c} />

      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold">Por eje</h2>
        <ul className="grid gap-x-16 sm:grid-cols-2">
          {c.areas.map((a) => {
            const delEje = c.puntuables.filter((q) => q.a === a.id).map((q) => q.id);
            const d = dominio(progreso, delEje);
            const w = d.total ? Math.round((d.dominadas / d.total) * 100) : 0;
            return (
              <li key={a.id}>
                <Link
                  to="/practicar"
                  search={{ eje: a.id }}
                  className="group block space-y-2.5 py-4"
                >
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="font-semibold leading-snug group-hover:underline group-hover:underline-offset-4">
                      {a.nombre}
                    </span>
                    <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                      {d.dominadas}/{d.total}
                    </span>
                  </span>
                  <span className="block h-[2px] overflow-hidden rounded-full bg-border">
                    <span
                      className="block h-full rounded-full transition-[width] duration-700"
                      style={{
                        width: `${Math.max(w, d.dominadas ? 3 : 0)}%`,
                        background: areaAccent(a.hue),
                      }}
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
