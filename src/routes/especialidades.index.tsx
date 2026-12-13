import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Search } from "lucide-react";
import { useState } from "react";
import { NivelArte } from "@/components/NivelArte";
import { Bienvenida } from "@/components/Bienvenida";
import { PORTADA } from "@/data/portada";
import { conBase } from "@/lib/base";
import { Button } from "@/components/ui/button";
import { getStudyContent } from "@/data/catalog";
import { useHidratado } from "@/hooks/use-hidratado";
import { NIVELES, nivelPorId, PROXIMAMENTE, type Nivel, type NivelId } from "@/data/niveles";
import { SPECIALTIES } from "@/data/specialties";
import { elegirEspecialidad, useEspecialidadElegida } from "@/lib/especialidad";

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
      { title: "Especialidades docentes — DeProfe!" },
      {
        name: "description",
        content:
          "Encuentra tu especialidad y accede a sus temarios, ejercicios y ensayos en DeProfe!.",
      },
      { property: "og:title", content: "Especialidades docentes — DeProfe!" },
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
  // El HTML estático es el de la lista de niveles: el navegador la dibuja primero al hidratar y
  // pasa a la vista del nivel enseguida, para que ambos coincidan.
  const hidratado = useHidratado();
  const nivel = hidratado && nivelId ? nivelPorId(nivelId) : undefined;
  return nivel ? <VistaNivel key={nivel.id} nivel={nivel} /> : <Niveles />;
}

/** Franja de bienvenida con foto. Solo aparece cuando hay una foto cargada en `PORTADA`. */
function Portada() {
  if (!PORTADA.foto) return null;
  return (
    <section
      aria-label="Bienvenida"
      className="overflow-hidden rounded-2xl bg-[#0d2448] text-white md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
    >
      <div className="flex flex-col justify-center p-6 sm:p-8 xl:p-12">
        {/* El titular se ajusta al ancho de su columna para no partirse en tres líneas. */}
        <div className="flex flex-col gap-4 xl:gap-5" style={{ containerType: "inline-size" }}>
          <p
            className="font-serif font-medium leading-[1.04] tracking-[-0.025em]"
            style={{ fontSize: "clamp(2.5rem, 14.5cqi, 4.5rem)" }}
          >
            <span className="block whitespace-nowrap">Hoy la clase</span>
            <span className="block whitespace-nowrap">es para ti.</span>
          </p>
          <p className="max-w-[42ch] text-[1.0625rem] leading-[1.65] text-white/90 xl:text-xl xl:leading-[1.6]">
            Practica con preguntas de ediciones anteriores de la ECEP, rinde ensayos con reloj y lee
            la explicación de cada respuesta.
          </p>
        </div>
      </div>
      <div className="relative h-44 sm:h-56 md:h-auto md:min-h-[16rem] xl:min-h-[19rem]">
        <img
          src={conBase(PORTADA.foto)}
          alt={PORTADA.alt}
          decoding="async"
          style={PORTADA.enfoque ? { objectPosition: PORTADA.enfoque } : undefined}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0d2448] via-[#0d2448]/20 to-transparent md:bg-[linear-gradient(to_right,#0d2448_0%,rgba(13,36,72,0)_30%)]"
        />
      </div>
    </section>
  );
}

function Niveles() {
  return (
    <div className="animate-in space-y-8 duration-300 fade-in">
      <Bienvenida />
      <Portada />
      <header className="space-y-2">
        <h1 className="text-4xl sm:text-5xl xl:text-6xl">Elige qué vas a estudiar</h1>
        <p className="max-w-[64ch] text-muted-foreground xl:text-lg">
          Primero el nivel donde enseñas o quieres enseñar; después, tu especialidad. Cada una tiene
          sus propias preguntas, ensayos y progreso: lo que avances en una no se mezcla con la otra.
        </p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
        {NIVELES.map((n) => {
          const { disponibles, proximas } = delNivel(n.id);
          return (
            <li key={n.id}>
              <Link
                to="/especialidades"
                search={{ nivel: n.id }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
              >
                <span className={`block h-40 overflow-hidden xl:h-52 2xl:h-60 ${n.tono}`}>
                  {n.foto ? (
                    <img
                      src={conBase(n.foto)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={n.fotoEnfoque ? { objectPosition: n.fotoEnfoque } : undefined}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <NivelArte
                      id={n.id}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </span>
                <span className="flex flex-1 flex-col gap-3 p-4 xl:p-6">
                  <span className="block">
                    <span className="block font-serif text-xl font-medium leading-snug xl:text-2xl">
                      {n.nombre}
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-muted-foreground xl:text-base xl:leading-7">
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
  const actual = useEspecialidadElegida();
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
    <div className="mx-auto max-w-5xl animate-in space-y-8 duration-300 fade-in slide-in-from-right-4">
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
              {proximas.length > 0 && (
                <span className="rounded-full bg-card/70 px-2.5 py-1 text-muted-foreground">
                  {proximas.length} próximamente
                </span>
              )}
            </p>
          </div>
          {nivel.foto ? (
            <img
              src={conBase(nivel.foto)}
              alt=""
              loading="lazy"
              decoding="async"
              style={nivel.fotoEnfoque ? { objectPosition: nivel.fotoEnfoque } : undefined}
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
          <ul className="divide-y divide-border overflow-hidden rounded-2xl bg-card">
            {disponibles.map((s) => {
              const c = getStudyContent(s.id);
              const esActual = s.id === actual;
              const n = s.resumen?.preguntas ?? c.puntuables.length;
              const ejes = s.resumen?.ejes ?? c.areas.length;
              return (
                <li
                  key={s.id}
                  className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5"
                >
                  <div className="min-w-0">
                    <h3 className="text-xl leading-snug">{s.name}</h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {s.level} · {n} preguntas · {ejes} ejes
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    {esActual && (
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-highlight">
                        <Check className="h-4 w-4" aria-hidden="true" /> Estudiando
                      </span>
                    )}
                    <Button
                      variant={esActual ? "outline" : "highlight"}
                      className="h-10 rounded-xl px-4"
                      onClick={() => estudiar(s.id)}
                    >
                      {esActual ? "Seguir" : "Estudiar"} <ArrowRight />
                    </Button>
                  </div>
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
