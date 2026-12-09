import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Search } from "lucide-react";
import { useState } from "react";
import { NivelArte } from "@/components/NivelArte";
import { Button } from "@/components/ui/button";
import { getStudyContent } from "@/data/catalog";
import { NIVELES, nivelPorId, PROXIMAMENTE, type Nivel, type NivelId } from "@/data/niveles";
import { SPECIALTIES } from "@/data/specialties";
import { elegirEspecialidad, useEspecialidadActiva } from "@/lib/especialidad";

export const Route = createFileRoute("/especialidades/")({
  validateSearch: (
    s: Record<string, unknown>,
  ): {
    nivel?: NivelId | undefined;
    especialidad?: string | undefined;
  } => ({
    nivel: NIVELES.find((n) => n.id === s["nivel"])?.id,
    especialidad: typeof s["especialidad"] === "string" ? s["especialidad"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Especialidades docentes — KRENTIA" },
      {
        name: "description",
        content:
          "Encuentra tu especialidad y accede a sus temarios, ejercicios y ensayos en KRENTIA.",
      },
      { property: "og:title", content: "Especialidades docentes — KRENTIA" },
      { property: "og:description", content: "Preparación por especialidad y nivel educativo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SpecialtiesPage,
});

/** Sin tildes ni mayúsculas, para que el buscador no dependa de cómo se escriba. */
const plano = (t: string) =>
  t
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** Lo que hay en un nivel: especialidades con banco listo y las que llegan después. */
function delNivel(id: NivelId) {
  const todas = SPECIALTIES.filter((s) => s.nivel === id);
  return {
    disponibles: todas.filter((s) => s.active),
    proximas: [...todas.filter((s) => !s.active).map((s) => s.name), ...PROXIMAMENTE[id]],
  };
}

function SpecialtiesPage() {
  const { nivel: nivelId } = Route.useSearch();
  const nivel = nivelId ? nivelPorId(nivelId) : undefined;
  return nivel ? <VistaNivel key={nivel.id} nivel={nivel} /> : <Niveles />;
}

function Niveles() {
  return (
    <div className="animate-in space-y-8 duration-300 fade-in">
      <header className="space-y-2">
        <h1 className="text-4xl sm:text-5xl">Elige qué vas a estudiar</h1>
        <p className="max-w-[56ch] text-muted-foreground">
          Primero el nivel donde enseñas o quieres enseñar; después, tu especialidad. Cada una tiene
          sus propias preguntas, ensayos y progreso: lo que avances en una no se mezcla con la otra.
        </p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {NIVELES.map((n) => {
          const { disponibles, proximas } = delNivel(n.id);
          return (
            <li key={n.id}>
              <Link
                to="/especialidades"
                search={{ nivel: n.id }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
              >
                <span className={`block h-40 overflow-hidden ${n.tono}`}>
                  {n.foto ? (
                    <img src={n.foto} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <NivelArte
                      id={n.id}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </span>
                <span className="flex flex-1 flex-col gap-3 p-4">
                  <span className="block">
                    <span className="block font-serif text-xl font-medium leading-snug">
                      {n.nombre}
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                      {n.detalle}
                    </span>
                  </span>
                  <span className="mt-auto flex items-center justify-between gap-2 text-sm font-semibold">
                    {disponibles.length > 0 ? (
                      <span className="rounded-full bg-mint px-2.5 py-1 text-xs text-mint-ink">
                        {disponibles.length}{" "}
                        {disponibles.length === 1 ? "disponible" : "disponibles"}
                      </span>
                    ) : (
                      <span className="rounded-full bg-surface px-2.5 py-1 text-xs text-muted-foreground">
                        {proximas.length} próximamente
                      </span>
                    )}
                    <ArrowRight
                      className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function VistaNivel({ nivel }: { nivel: Nivel }) {
  const actual = useEspecialidadActiva();
  const navigate = useNavigate();
  const [busca, setBusca] = useState("");
  const [todas, setTodas] = useState(false);
  const { disponibles, proximas } = delNivel(nivel.id);
  const q = plano(busca.trim());
  const verProx = proximas.filter((t) => !q || plano(t).includes(q));
  // Sin buscar, la lista larga muestra solo las primeras para no alargar la pantalla.
  const LIMITE = 18;
  const recorta = !q && !todas && verProx.length > LIMITE;
  const conBuscador = proximas.length > 12;

  const estudiar = (id: string) => {
    elegirEspecialidad(id);
    void navigate({ to: "/" });
  };

  return (
    <div className="animate-in space-y-8 duration-300 fade-in slide-in-from-right-4">
      <div className="space-y-4">
        <Link
          to="/especialidades"
          search={{}}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Todos los niveles
        </Link>

        <header
          className={`flex items-center justify-between gap-6 overflow-hidden rounded-2xl px-5 py-4 sm:px-7 ${nivel.tono}`}
        >
          <div className="space-y-2.5 py-1">
            <h1 className="text-3xl leading-tight sm:text-4xl">{nivel.nombre}</h1>
            <p className="max-w-[46ch] text-sm leading-6 text-foreground/75">{nivel.detalle}</p>
            <p className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-card px-2.5 py-1 text-mint-ink">
                {disponibles.length} {disponibles.length === 1 ? "disponible" : "disponibles"}
              </span>
              <span className="rounded-full bg-card/70 px-2.5 py-1 text-muted-foreground">
                {proximas.length} próximamente
              </span>
            </p>
          </div>
          {nivel.foto ? (
            <img
              src={nivel.foto}
              alt=""
              className="hidden h-28 w-44 rounded-xl object-cover md:block"
            />
          ) : (
            <NivelArte id={nivel.id} className="hidden h-28 w-44 shrink-0 md:block" />
          )}
        </header>
      </div>

      <section aria-labelledby="disp-titulo" className="space-y-4">
        <h2 id="disp-titulo" className="text-2xl">
          Disponibles ahora
        </h2>
        {disponibles.length === 0 ? (
          <p className="rounded-2xl bg-card p-5 text-sm leading-6 text-muted-foreground">
            Este nivel todavía no tiene banco de preguntas. Las asignaturas de más abajo llegan
            pronto.
          </p>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {disponibles.map((s) => {
              const c = getStudyContent(s.id);
              const esActual = s.id === actual;
              const resumen = s.resumen ?? {
                preguntas: c.puntuables.length,
                desde: c.anios[0] ?? 0,
                hasta: c.anios[c.anios.length - 1] ?? 0,
                ejes: c.areas.length,
              };
              return (
                <li
                  key={s.id}
                  className={`flex flex-col gap-5 rounded-2xl border-2 bg-card p-5 sm:p-6 ${
                    esActual ? "border-highlight" : "border-transparent"
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-2xl leading-tight">{s.name}</h3>
                      {esActual && (
                        <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-highlight-soft px-2.5 py-1 text-xs font-bold text-highlight">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" /> Estudiando
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{s.level}</p>
                  </div>

                  <dl className="grid grid-cols-3 gap-2">
                    {(
                      [
                        [String(resumen.preguntas), "preguntas"],
                        [String(resumen.ejes), "ejes"],
                        [`${resumen.desde}–${resumen.hasta}`, "pruebas"],
                      ] as const
                    ).map(([valor, etiqueta]) => (
                      <div key={etiqueta} className="rounded-xl bg-surface px-3 py-2.5">
                        <dd className="whitespace-nowrap font-serif text-lg font-medium tabular-nums leading-none sm:text-xl">
                          {valor}
                        </dd>
                        <dt className="mt-1 text-xs text-muted-foreground">{etiqueta}</dt>
                      </div>
                    ))}
                  </dl>

                  {c.hayFichas && (
                    <p className="text-sm leading-6 text-muted-foreground">
                      Con fichas de estudio y explicación paso a paso de cada pregunta.
                    </p>
                  )}

                  <Button
                    variant={esActual ? "outline" : "highlight"}
                    className="mt-auto h-11 w-full rounded-xl"
                    onClick={() => estudiar(s.id)}
                  >
                    {esActual ? "Seguir con esta" : "Estudiar esta especialidad"} <ArrowRight />
                  </Button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {proximas.length > 0 && (
        <section aria-labelledby="prox-titulo" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="prox-titulo" className="text-2xl">
              Próximamente
            </h2>
            {conBuscador && (
              <label className="relative block w-full sm:w-64">
                <span className="sr-only">Buscar entre las que llegan pronto</span>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  placeholder="Buscar"
                  className="h-10 w-full rounded-xl border border-border bg-card pl-10 pr-3 text-sm outline-none focus-visible:border-highlight focus-visible:ring-2 focus-visible:ring-highlight/30"
                />
              </label>
            )}
          </div>
          {verProx.length === 0 ? (
            <p className="text-sm text-muted-foreground">Ninguna coincide con tu búsqueda.</p>
          ) : (
            <ul className="flex flex-wrap gap-2">
              {(recorta ? verProx.slice(0, LIMITE) : verProx).map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-muted-foreground"
                >
                  {t}
                </li>
              ))}
              {recorta && (
                <li>
                  <button
                    type="button"
                    onClick={() => setTodas(true)}
                    className="px-1 py-1.5 text-sm font-semibold underline underline-offset-4 hover:decoration-highlight hover:decoration-2"
                  >
                    Ver las {verProx.length - LIMITE} restantes
                  </button>
                </li>
              )}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
