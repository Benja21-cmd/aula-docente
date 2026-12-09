import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Baby,
  Backpack,
  BookOpen,
  Check,
  GraduationCap,
  HeartHandshake,
  Leaf,
  Search,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getStudyContent } from "@/data/catalog";
import { NIVELES, nivelPorId, PROXIMAMENTE, type Nivel, type NivelId } from "@/data/niveles";
import { SPECIALTIES, type Specialty } from "@/data/specialties";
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

const ICONOS: Record<NivelId, LucideIcon> = {
  parvularia: Baby,
  basica: Backpack,
  media: GraduationCap,
  especial: HeartHandshake,
  tp: Wrench,
  epja: BookOpen,
  indigena: Leaf,
};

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

/** Ficha de una especialidad lista para estudiar, con lo que trae y el botón para elegirla. */
function TarjetaEspecialidad({ s }: { s: Specialty }) {
  const actual = useEspecialidadActiva();
  const navigate = useNavigate();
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
        onClick={() => {
          elegirEspecialidad(s.id);
          void navigate({ to: "/" });
        }}
      >
        {esActual ? "Seguir con esta" : "Estudiar esta especialidad"} <ArrowRight />
      </Button>
    </li>
  );
}

/** Cuadrito con el ícono del nivel (o su foto, si la tiene). */
function MarcaNivel({ nivel, grande = false }: { nivel: Nivel; grande?: boolean }) {
  const Icono = ICONOS[nivel.id];
  const caja = grande ? "h-14 w-14 rounded-2xl" : "h-11 w-11 rounded-xl";
  if (nivel.foto) {
    return <img src={nivel.foto} alt="" className={`${caja} shrink-0 object-cover`} />;
  }
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center ${caja} ${nivel.tono} ${nivel.tinta}`}
    >
      <Icono className={grande ? "h-7 w-7" : "h-5 w-5"} />
    </span>
  );
}

function Niveles() {
  const listas = SPECIALTIES.filter((s) => s.active);
  return (
    <div className="animate-in space-y-10 duration-300 fade-in">
      <header className="space-y-2">
        <h1 className="text-4xl sm:text-5xl">Elige qué vas a estudiar</h1>
        <p className="max-w-[56ch] text-muted-foreground">
          Cada especialidad tiene sus propias preguntas, ensayos y progreso: lo que avances en una
          no se mezcla con la otra.
        </p>
      </header>

      {listas.length > 0 && (
        <section aria-labelledby="listas-titulo" className="space-y-4">
          <h2 id="listas-titulo" className="text-2xl">
            Listas para estudiar
          </h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {listas.map((s) => (
              <TarjetaEspecialidad key={s.id} s={s} />
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="niveles-titulo" className="space-y-4">
        <div>
          <h2 id="niveles-titulo" className="text-2xl">
            Explora por nivel
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Elige el nivel donde enseñas o quieres enseñar y mira qué asignaturas hay.
          </p>
        </div>
        <ul className="divide-y divide-border overflow-hidden rounded-2xl bg-card">
          {NIVELES.map((n) => {
            const { disponibles, proximas } = delNivel(n.id);
            return (
              <li key={n.id}>
                <Link
                  to="/especialidades"
                  search={{ nivel: n.id }}
                  className="group flex items-center gap-4 px-4 py-4 transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-hidden sm:px-5"
                >
                  <MarcaNivel nivel={n} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-lg font-medium leading-snug">
                      {n.nombre}
                    </span>
                    <span className="block text-sm leading-6 text-muted-foreground">
                      {n.detalle}
                    </span>
                  </span>
                  {disponibles.length > 0 ? (
                    <span className="hidden shrink-0 rounded-full bg-mint px-2.5 py-1 text-xs font-semibold text-mint-ink sm:inline">
                      {disponibles.length} {disponibles.length === 1 ? "disponible" : "disponibles"}
                    </span>
                  ) : (
                    <span className="hidden shrink-0 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-muted-foreground sm:inline">
                      {proximas.length} próximamente
                    </span>
                  )}
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

function VistaNivel({ nivel }: { nivel: Nivel }) {
  const [busca, setBusca] = useState("");
  const [todas, setTodas] = useState(false);
  const { disponibles, proximas } = delNivel(nivel.id);
  const q = plano(busca.trim());
  const verProx = proximas.filter((t) => !q || plano(t).includes(q));
  // Sin buscar, la lista larga muestra solo las primeras para no alargar la pantalla.
  const LIMITE = 18;
  const recorta = !q && !todas && verProx.length > LIMITE;
  const conBuscador = proximas.length > 12;

  return (
    <div className="animate-in space-y-8 duration-300 fade-in slide-in-from-right-4">
      <div className="space-y-5">
        <Link
          to="/especialidades"
          search={{}}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Todos los niveles
        </Link>

        <header className="flex items-start gap-4 sm:gap-5">
          <MarcaNivel nivel={nivel} grande />
          <div className="space-y-2">
            <h1 className="text-3xl leading-tight sm:text-4xl">{nivel.nombre}</h1>
            <p className="max-w-[52ch] text-muted-foreground">{nivel.detalle}</p>
          </div>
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
            {disponibles.map((s) => (
              <TarjetaEspecialidad key={s.id} s={s} />
            ))}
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
