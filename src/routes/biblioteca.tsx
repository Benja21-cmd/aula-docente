import { createFileRoute, Link } from "@tanstack/react-router";
import { useHidratado } from "@/hooks/use-hidratado";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ICONOS } from "@/components/ecep/iconosEje";
import { MapaPeso } from "@/components/ecep/MapaPeso";
import { texto } from "@/lib/busqueda";
import { useContenido } from "@/lib/especialidad";
import { Cargando, ContentEmpty } from "@/components/ContentEmpty";
import { Button } from "@/components/ui/button";
import { getStudyContent, specialtySearch, type Contenido } from "@/data/catalog";
import { areaAccent, areaSoft, type Area, type AreaId } from "@/data/ecep/areas";
import { conteoPorArea } from "@/data/bank";
import { dominio, marcarFicha, useProgreso } from "@/lib/progress";

export const Route = createFileRoute("/biblioteca")({
  validateSearch: (search: {
    especialidad?: string | undefined;
    eje?: AreaId | undefined;
    ficha?: string | undefined;
  }): {
    especialidad?: string | undefined;
    eje?: AreaId | undefined;
    ficha?: string | undefined;
  } => ({
    ...specialtySearch(search),
    eje: texto(search.eje),
    ficha: texto(search.ficha),
  }),
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, follow" },
      { title: "Estudiar — DeProfe!" },
      {
        name: "description",
        content:
          "Fichas de estudio por eje temático con lo esencial de cada contenido que evalúa la ECEP.",
      },
      { property: "og:title", content: "Estudiar — DeProfe!" },
      {
        property: "og:description",
        content: "Resúmenes claros por eje, con las reglas y fórmulas que más se preguntan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BibliotecaPage,
});

function BibliotecaPage() {
  const buscado = Route.useSearch();
  const { eje, ficha } = useHidratado() ? buscado : ({} as typeof buscado);
  const c = useContenido();
  const { specialty, areas } = c;
  if (c.cargando) return <Cargando tipo="estudiar" />;
  if (!areas.length) return <ContentEmpty name={specialty?.name ?? "esta especialidad"} />;
  if (!c.hayFichas) return <SinFichas c={c} />;
  const actual = areas.find((a) => a.id === eje);
  return actual ? <Eje area={actual} fichaAbierta={ficha} /> : <Indice c={c} />;
}

/** Especialidades que aún no tienen fichas: se aprende practicando con las pruebas oficiales. */
function SinFichas({ c }: { c: Contenido }) {
  const progreso = useProgreso();
  const preguntas = conteoPorArea(c.puntuables, c.areas);
  const todas = c.puntuables.length || 1;
  const ejes = c.areas.map((a) => {
    const ids = c.puntuables.filter((q) => q.a === a.id).map((q) => q.id);
    const d = dominio(progreso, ids);
    return {
      area: a,
      d,
      falladas: d.respondidas - d.acertadas,
      peso: Math.round(((preguntas[a.id] ?? 0) / todas) * 100),
    };
  });
  // Dónde conviene empezar: el eje con más preguntas falladas; si no hay, el de menor avance y mayor peso.
  const recomendado = [...ejes].sort(
    (x, y) =>
      y.falladas - x.falladas ||
      x.d.respondidas / (x.d.total || 1) - y.d.respondidas / (y.d.total || 1) ||
      y.peso - x.peso,
  )[0];
  const empezando = ejes.every((e) => e.d.respondidas === 0);

  return (
    <div className="max-w-5xl space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl sm:text-5xl">Estudiar</h1>
        <p className="max-w-[58ch] text-muted-foreground">
          Aquí se estudia practicando: cada pregunta oficial se corrige al instante y te muestra la
          respuesta correcta
          {c.hayExplicaciones ? ", con su explicación paso a paso" : ""}. Elige un eje.
        </p>
      </header>

      {recomendado && ejes.length > 1 && (
        <section
          aria-label="Por dónde empezar"
          className="flex flex-col gap-4 rounded-2xl bg-sky p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
        >
          <div className="min-w-0">
            <p className="text-sm font-semibold text-muted-foreground">Por dónde empezar</p>
            <p className="mt-0.5 font-serif text-2xl font-medium leading-snug">
              {recomendado.area.nombre}
            </p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {recomendado.falladas > 0
                ? `Tienes ${recomendado.falladas} ${recomendado.falladas === 1 ? "pregunta fallada" : "preguntas falladas"} aquí: repásalas primero.`
                : empezando
                  ? `Es el eje que más pesa: ${recomendado.peso}% de las preguntas de la prueba.`
                  : "Es el eje donde llevas menos avance."}
            </p>
          </div>
          <Button asChild variant="highlight" className="h-12 w-full shrink-0 sm:w-auto">
            <Link to="/practicar" search={{ eje: recomendado.area.id }}>
              Practicar este eje
            </Link>
          </Button>
        </section>
      )}

      <ul className="space-y-3">
        {ejes.map(({ area: a, d, peso }) => {
          const Icono = ICONOS[a.icono];
          const avance = d.total ? (d.respondidas / d.total) * 100 : 0;
          return (
            <li key={a.id}>
              <Link
                to="/practicar"
                search={{ eje: a.id }}
                className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:bg-highlight-soft sm:items-center sm:p-5"
              >
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: areaSoft(a.hue), color: areaAccent(a.hue) }}
                >
                  <Icono className="h-6 w-6" />
                </span>
                <span className="grid min-w-0 flex-1 gap-x-8 gap-y-3 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-center">
                  <span className="block min-w-0">
                    <span className="block font-serif text-xl font-medium leading-snug">
                      {a.nombre}
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                      {a.descripcion}
                    </span>
                  </span>
                  <span className="block space-y-1.5">
                    <span className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                      <span>
                        {preguntas[a.id] ?? 0} preguntas · {peso}% de la prueba
                      </span>
                    </span>
                    <span className="block h-1.5 overflow-hidden rounded-full bg-border">
                      <span
                        className="block h-full rounded-full transition-[width] duration-700"
                        style={{ width: `${avance}%`, background: areaAccent(a.hue) }}
                      />
                    </span>
                    <span className="flex items-center justify-between gap-3 text-xs">
                      <span className="text-muted-foreground">
                        {d.respondidas === 0
                          ? "Aún no empiezas"
                          : `${d.respondidas} respondidas · ${Math.round((d.acertadas / d.respondidas) * 100)}% de aciertos`}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-base font-bold text-highlight">
                        Practicar
                        <ArrowRight
                          className="h-5 w-5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <section aria-labelledby="peso-titulo" className="space-y-3">
        <div>
          <h2 id="peso-titulo" className="text-2xl sm:text-3xl">
            Qué pesa más en la prueba
          </h2>
          <p className="mt-1 max-w-[60ch] text-sm leading-6 text-muted-foreground">
            Cuántas preguntas de cada eje salieron en cada año. Mientras más oscura la casilla, más
            pesó ese eje: ahí conviene invertir tiempo.
          </p>
        </div>
        <MapaPeso c={c} />
      </section>
    </div>
  );
}

function Indice({ c }: { c: Contenido }) {
  const { areas } = c;
  const progreso = useProgreso();
  const preguntas = conteoPorArea(c.puntuables, c.areas);
  const total = areas.reduce((s, a) => s + a.fichas.length, 0);
  const vistas = areas.reduce(
    (s, a) => s + a.fichas.filter((f) => progreso.fichasVistas.includes(`${a.id}/${f.id}`)).length,
    0,
  );

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl sm:text-5xl">Estudiar</h1>
        <p className="text-muted-foreground">
          {areas.length} ejes, con lo esencial de cada uno. Lee una ficha, y después compruébalo
          practicando con preguntas reales.
        </p>
        <p className="text-sm font-semibold">
          {vistas} de {total} fichas leídas
        </p>
      </header>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map((a) => {
          const leidas = a.fichas.filter((f) =>
            progreso.fichasVistas.includes(`${a.id}/${f.id}`),
          ).length;
          return (
            <li key={a.id}>
              <Link
                to="/biblioteca"
                search={(prev) => ({ ...prev, eje: a.id, ficha: undefined })}
                className="group flex h-full flex-col gap-4 rounded-2xl p-5 transition-opacity hover:opacity-85"
                style={{ background: areaSoft(a.hue) }}
              >
                <span className="space-y-1">
                  <span className="block font-serif text-xl font-medium leading-snug">
                    {a.nombre}
                  </span>
                  <span className="block text-sm leading-6 text-muted-foreground">
                    {a.descripcion}
                  </span>
                </span>
                <span className="mt-auto space-y-2">
                  <span className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      {leidas} de {a.fichas.length} fichas
                    </span>
                    <span>{preguntas[a.id] ?? 0} preguntas</span>
                  </span>
                  <span className="block h-1.5 overflow-hidden rounded-full bg-card/70">
                    <span
                      className="block h-full rounded-full transition-[width] duration-700"
                      style={{
                        width: `${(leidas / a.fichas.length) * 100}%`,
                        background: areaAccent(a.hue),
                      }}
                    />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <section aria-labelledby="peso-titulo" className="space-y-3">
        <div>
          <h2 id="peso-titulo" className="text-2xl sm:text-3xl">
            Qué pesa más en la prueba
          </h2>
          <p className="mt-1 max-w-[60ch] text-sm leading-6 text-muted-foreground">
            Cuántas preguntas de cada eje salieron en cada año. Mientras más oscura la casilla, más
            pesó ese eje: ahí conviene invertir tiempo.
          </p>
        </div>
        <MapaPeso c={c} />
      </section>
    </div>
  );
}

function Eje({
  area,
  fichaAbierta,
}: {
  area: ReturnType<typeof getStudyContent>["areas"][number];
  fichaAbierta: string | undefined;
}) {
  const progreso = useProgreso();
  const navigate = Route.useNavigate();
  const [abierta, setAbierta] = useState<string | null>(fichaAbierta ?? area.fichas[0]?.id ?? null);
  const refs = useRef<Record<string, HTMLElement | null>>({});
  const Icono = ICONOS[area.icono];

  useEffect(() => {
    setAbierta(fichaAbierta ?? area.fichas[0]?.id ?? null);
  }, [area.id, fichaAbierta, area.fichas]);

  useEffect(() => {
    if (fichaAbierta)
      refs.current[fichaAbierta]?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [fichaAbierta]);

  const alternar = (id: string) => {
    const nueva = abierta === id ? null : id;
    setAbierta(nueva);
    navigate({ search: (prev) => ({ ...prev, ficha: nueva ?? undefined }), replace: true });
  };

  const leidas = area.fichas.filter((f) =>
    progreso.fichasVistas.includes(`${area.id}/${f.id}`),
  ).length;

  return (
    <div className="space-y-6">
      <Link
        to="/biblioteca"
        search={(prev) => ({ ...prev, eje: undefined, ficha: undefined })}
        className="text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        ← Todos los ejes
      </Link>

      <header className="space-y-2">
        <h1 className="text-3xl leading-tight sm:text-4xl">{area.nombre}</h1>
        <p className="max-w-[56ch] text-muted-foreground">{area.descripcion}</p>
        <p className="flex items-center gap-2 text-sm font-semibold">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full"
            style={{ background: areaAccent(area.hue) }}
          />
          {leidas} de {area.fichas.length} fichas leídas
        </p>
      </header>

      <ul className="space-y-3">
        {area.fichas.map((f, idx) => {
          const clave = `${area.id}/${f.id}`;
          const leida = progreso.fichasVistas.includes(clave);
          const on = abierta === f.id;
          return (
            <li
              key={f.id}
              ref={(el) => {
                refs.current[f.id] = el;
              }}
              className="scroll-mt-24 rounded-2xl bg-card px-4"
            >
              <button
                type="button"
                aria-expanded={on}
                onClick={() => alternar(f.id)}
                className="flex w-full items-center gap-3 py-4 text-left"
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] text-sm font-bold ${
                    leida
                      ? "border-success bg-success text-success-foreground"
                      : "border-foreground/40"
                  }`}
                >
                  {leida ? <Check className="h-4 w-4" aria-label="Leída" /> : idx + 1}
                </span>
                <span className="min-w-0 flex-1 font-bold leading-snug">{f.titulo}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform ${on ? "rotate-180" : ""}`}
                />
              </button>
              {on && (
                <div className="space-y-4 pb-6 pl-11">
                  <p className="max-w-[60ch] leading-7">{f.resumen}</p>
                  <ul className="space-y-2.5">
                    {f.puntos.map((p) => (
                      <li key={p} className="flex gap-3 leading-7">
                        <span
                          aria-hidden="true"
                          className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: areaAccent(area.hue) }}
                        />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  {f.recuerda && (
                    <p
                      className="max-w-[60ch] border-l-[3px] pl-4 text-sm font-semibold leading-6"
                      style={{ borderColor: areaAccent(area.hue) }}
                    >
                      <span className="block text-xs font-bold text-muted-foreground">
                        Para recordar
                      </span>
                      {f.recuerda}
                    </p>
                  )}
                  <Button
                    variant={leida ? "outline" : "default"}
                    className="h-11"
                    disabled={leida}
                    onClick={() => marcarFicha(clave)}
                  >
                    {leida ? (
                      <>
                        <Check /> Ficha leída
                      </>
                    ) : (
                      "Entendido (+5 XP)"
                    )}
                  </Button>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-sky p-5 sm:flex-row sm:items-center">
        <div>
          <p className="font-bold">¿Listo para comprobarlo?</p>
          <p className="text-sm text-muted-foreground">
            Practica este eje con preguntas reales de la ECEP.
          </p>
        </div>
        <Button asChild variant="highlight" className="h-12 w-full sm:w-auto">
          <Link
            to="/practicar"
            search={(prev) => ({ especialidad: prev.especialidad, eje: area.id })}
          >
            Practicar este eje
          </Link>
        </Button>
      </section>
    </div>
  );
}
