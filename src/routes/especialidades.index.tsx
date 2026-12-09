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
  const verDisp = disponibles.filter((s) => !q || plano(s.name).includes(q));
  const verProx = proximas.filter((t) => !q || plano(t).includes(q));
  // Sin buscar, la lista larga muestra solo las primeras para no alargar la pantalla.
  const LIMITE = 12;
  const recorta = !q && !todas && verProx.length > LIMITE;
  const conBuscador = disponibles.length + proximas.length > 8;

  const estudiar = (id: string) => {
    elegirEspecialidad(id);
    void navigate({ to: "/" });
  };

  return (
    <div className="animate-in space-y-8 duration-300 fade-in slide-in-from-right-4">
      <Link
        to="/especialidades"
        search={{}}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Todos los niveles
      </Link>

      <header
        className={`grid items-center gap-4 overflow-hidden rounded-2xl p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_16rem] ${nivel.tono}`}
      >
        <div className="space-y-3">
          <h1 className="text-4xl leading-[1.05] sm:text-5xl">{nivel.nombre}</h1>
          <p className="max-w-[46ch] text-base leading-7 text-foreground/75">{nivel.detalle}</p>
          <p className={`text-sm font-semibold ${nivel.tinta}`}>
            {disponibles.length} {disponibles.length === 1 ? "disponible" : "disponibles"} ahora,{" "}
            {proximas.length} próximamente
          </p>
        </div>
        {nivel.foto ? (
          <img src={nivel.foto} alt="" className="h-40 w-full rounded-xl object-cover" />
        ) : (
          <NivelArte id={nivel.id} className="hidden h-40 w-full md:block" />
        )}
      </header>

      {conBuscador && (
        <label className="relative block max-w-md">
          <span className="sr-only">Buscar especialidad</span>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar especialidad"
            className="h-11 w-full rounded-xl border border-border bg-card pl-10 pr-3 text-sm outline-none focus-visible:border-highlight focus-visible:ring-2 focus-visible:ring-highlight/30"
          />
        </label>
      )}

      <section aria-labelledby="disp-titulo" className="space-y-4">
        <h2 id="disp-titulo" className="text-2xl sm:text-3xl">
          Disponibles ahora
        </h2>
        {verDisp.length === 0 ? (
          <p className="rounded-2xl bg-card p-5 text-sm leading-6 text-muted-foreground">
            {disponibles.length === 0
              ? "Este nivel todavía no tiene banco de preguntas. Las asignaturas de más abajo llegan pronto."
              : "Ninguna especialidad disponible coincide con tu búsqueda."}
          </p>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {verDisp.map((s) => {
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
                  className={`flex flex-col gap-5 rounded-2xl border-2 p-6 ${
                    esActual ? "border-highlight bg-highlight-soft" : "border-transparent bg-card"
                  }`}
                >
                  <div className="space-y-1">
                    <h3 className="text-2xl leading-tight sm:text-3xl">{s.name}</h3>
                    <p className="text-sm text-muted-foreground">{s.level}</p>
                  </div>
                  <p className="text-sm leading-6">
                    {resumen.preguntas} preguntas oficiales de las pruebas {resumen.desde} a{" "}
                    {resumen.hasta}, en {resumen.ejes} ejes.
                    {c.hayFichas ? " Con fichas de estudio y explicación de cada pregunta." : ""}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center gap-4">
                    <Button
                      variant={esActual ? "outline" : "highlight"}
                      className="h-11 rounded-xl"
                      onClick={() => estudiar(s.id)}
                    >
                      {esActual ? "Seguir con esta" : "Estudiar esta especialidad"} <ArrowRight />
                    </Button>
                    {esActual && (
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                        <Check className="h-4 w-4" aria-hidden="true" /> La estás estudiando
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {verProx.length > 0 && (
        <section aria-labelledby="prox-titulo" className="space-y-4">
          <h2 id="prox-titulo" className="text-2xl sm:text-3xl">
            Próximamente
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {(recorta ? verProx.slice(0, LIMITE) : verProx).map((t) => (
              <li
                key={t}
                className="rounded-xl bg-card px-4 py-3 text-sm font-semibold text-muted-foreground"
              >
                {t}
              </li>
            ))}
          </ul>
          {recorta && (
            <Button
              variant="outline"
              className="h-11 rounded-xl bg-card"
              onClick={() => setTodas(true)}
            >
              Ver las {verProx.length - LIMITE} restantes
            </Button>
          )}
        </section>
      )}
    </div>
  );
}
