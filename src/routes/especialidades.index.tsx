import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, GraduationCap, Search } from "lucide-react";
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
  const navigate = useNavigate();
  const [busca, setBusca] = useState("");
  const q = plano(busca.trim());
  // Búsqueda sobre todas las especialidades de todos los niveles.
  const encontradas = q
    ? SPECIALTIES.filter((s) => plano(s.name).includes(q)).map((s) => ({
        s,
        nivel: nivelPorId(s.nivel),
      }))
    : [];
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

      <section aria-label="Buscar especialidad" className="space-y-3">
        <label className="relative block w-full sm:max-w-md">
          <span className="sr-only">Buscar tu especialidad en todos los niveles</span>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-highlight"
            aria-hidden="true"
          />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar especialidad (ej. electricidad, enfermería)"
            className="h-12 w-full rounded-xl border-2 border-highlight/40 bg-highlight-soft pl-12 pr-4 text-base font-semibold text-foreground outline-none placeholder:font-medium placeholder:text-highlight/70 hover:border-highlight focus-visible:border-highlight focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-highlight/30"
          />
        </label>
        {q &&
          (encontradas.length === 0 ? (
            <p className="text-sm text-muted-foreground">Ninguna especialidad coincide.</p>
          ) : (
            <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
              {encontradas.map(({ s, nivel }) => (
                <li key={s.id}>
                  {s.active ? (
                    <button
                      type="button"
                      onClick={() => {
                        elegirEspecialidad(s.id);
                        void navigate({ to: "/" });
                      }}
                      className="flex w-full items-center justify-between gap-3 p-4 text-left hover:bg-highlight-soft/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-highlight"
                    >
                      <span>
                        <span className="block font-serif text-xl font-medium">{s.name}</span>
                        <span className="block text-sm text-muted-foreground">{nivel?.nombre}</span>
                      </span>
                      <ArrowRight className="h-5 w-5 shrink-0 text-highlight" aria-hidden="true" />
                    </button>
                  ) : (
                    <div className="p-4">
                      <span className="block font-serif text-xl font-medium">{s.name}</span>
                      <span className="block text-sm text-muted-foreground">
                        {nivel?.nombre} · próximamente
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ))}
      </section>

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
  const [buscaEsp, setBuscaEsp] = useState("");
  const { disponibles, proximas } = delNivel(nivel.id);
  const q = plano(busca.trim());
  const verProx = proximas.filter((t) => !q || plano(t).includes(q));
  const qEsp = plano(buscaEsp.trim());
  const verDisponibles = disponibles.filter((s) => !qEsp || plano(s.name).includes(qEsp));
  // Sin buscar, la lista larga muestra solo las primeras para no alargar la pantalla.
  const LIMITE = 18;
  const recorta = !q && !todas && verProx.length > LIMITE;
  const conBuscador = proximas.length > 12;
  const total = disponibles.reduce((t, s) => t + (s.resumen?.preguntas ?? 0), 0);

  const estudiar = (id: string) => {
    elegirEspecialidad(id);
    void navigate({ to: "/" });
  };

  return (
    <div className="animate-in space-y-10 duration-300 fade-in slide-in-from-right-4">
      <div className="space-y-6">
        <Link
          to="/especialidades"
          search={{}}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Todos los niveles
        </Link>

        <header className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] xl:gap-14">
          <div className="space-y-5">
            <h1 className="text-5xl leading-[1.02] sm:text-6xl xl:text-7xl">{nivel.nombre}</h1>
            <p className="max-w-[46ch] text-lg leading-8 text-muted-foreground xl:text-xl">
              {nivel.detalle}
            </p>
            <dl className="flex flex-wrap gap-x-8 gap-y-3">
              <div>
                <dd className="font-serif text-4xl font-medium leading-none text-highlight">
                  {disponibles.length}
                </dd>
                <dt className="mt-1 text-sm text-muted-foreground">
                  {disponibles.length === 1 ? "especialidad lista" : "especialidades listas"}
                </dt>
              </div>
              {total > 0 && (
                <div>
                  <dd className="font-serif text-4xl font-medium leading-none text-highlight">
                    {total.toLocaleString("es-CL")}
                  </dd>
                  <dt className="mt-1 text-sm text-muted-foreground">preguntas oficiales</dt>
                </div>
              )}
              {proximas.length > 0 && (
                <div>
                  <dd className="font-serif text-4xl font-medium leading-none text-ambar">
                    {proximas.length}
                  </dd>
                  <dt className="mt-1 text-sm text-muted-foreground">por llegar</dt>
                </div>
              )}
            </dl>
          </div>

          {/* La foto lleva la esquina inferior izquierda recta, como el globo de diálogo del logo. */}
          <div className="relative">
            <div className="aspect-[16/10] overflow-hidden rounded-[2rem] rounded-bl-md bg-highlight-soft">
              {nivel.foto ? (
                <img
                  src={conBase(nivel.foto)}
                  alt=""
                  decoding="async"
                  style={nivel.fotoEnfoque ? { objectPosition: nivel.fotoEnfoque } : undefined}
                  className="h-full w-full object-cover"
                />
              ) : (
                <NivelArte id={nivel.id} className="h-full w-full" />
              )}
            </div>
            <span
              aria-hidden="true"
              className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full bg-ambar font-serif text-xl font-semibold text-marino"
            >
              !
            </span>
          </div>
        </header>
      </div>

      <section aria-labelledby="disp-titulo" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="disp-titulo" className="text-3xl">
            Elige tu especialidad
          </h2>
          {disponibles.length > 3 && (
            <label className="relative block w-full sm:w-80">
              <span className="sr-only">Buscar tu especialidad</span>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-highlight"
                aria-hidden="true"
              />
              <input
                type="search"
                value={buscaEsp}
                onChange={(e) => setBuscaEsp(e.target.value)}
                placeholder="Buscar especialidad"
                className="h-12 w-full rounded-xl border-2 border-highlight/40 bg-highlight-soft pl-12 pr-4 text-base font-semibold text-foreground outline-none placeholder:font-medium placeholder:text-highlight/70 hover:border-highlight focus-visible:border-highlight focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-highlight/30"
              />
            </label>
          )}
        </div>
        {disponibles.length === 0 ? (
          <p className="rounded-2xl border border-border bg-card p-5 text-sm leading-6 text-muted-foreground">
            Este nivel todavía no tiene banco de preguntas. Las asignaturas de más abajo llegan
            pronto.
          </p>
        ) : verDisponibles.length === 0 ? (
          <p className="rounded-2xl border border-border bg-card p-5 text-sm leading-6 text-muted-foreground">
            Ninguna especialidad coincide con tu búsqueda.
          </p>
        ) : (
          <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
            {verDisponibles.map((s) => {
              const c = getStudyContent(s.id);
              const esActual = s.id === actual;
              const n = s.resumen?.preguntas ?? c.puntuables.length;
              const ejes = s.resumen?.ejes ?? c.areas.length;
              const desde = s.resumen?.desde;
              const hasta = s.resumen?.hasta;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => estudiar(s.id)}
                    className="group flex w-full items-start gap-4 p-5 text-left transition-colors hover:bg-highlight-soft/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-highlight sm:items-center sm:gap-5 sm:p-6"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-highlight-soft text-highlight">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-serif text-2xl font-medium leading-snug">
                          {s.name}
                        </span>
                        {esActual && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-highlight px-2.5 py-0.5 text-xs font-bold text-highlight-foreground">
                            <Check className="h-3 w-3" aria-hidden="true" /> Estudiando
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-sm tabular-nums text-muted-foreground">
                        {n.toLocaleString("es-CL")} preguntas · {ejes} ejes
                        {desde && hasta ? ` · ECEP ${desde}–${hasta}` : ""}
                      </span>
                      {c.areas.length > 0 && (
                        <span className="mt-2 line-clamp-2 hidden text-sm leading-6 text-foreground/70 sm:block">
                          {c.areas.map((a) => a.nombre).join(" · ")}
                        </span>
                      )}
                    </span>
                    <span className="hidden h-11 shrink-0 items-center gap-2 rounded-xl bg-highlight px-5 text-sm font-bold text-highlight-foreground transition-colors group-hover:bg-highlight/90 sm:inline-flex">
                      {esActual ? "Seguir" : "Estudiar"}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <ArrowRight
                      className="mt-3 h-5 w-5 shrink-0 text-highlight sm:hidden"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {proximas.length > 0 && (
        <section aria-labelledby="prox-titulo" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="prox-titulo" className="text-3xl">
              Próximamente
            </h2>
            {conBuscador && (
              <label className="relative block w-full sm:w-80">
                <span className="sr-only">Buscar entre las que llegan pronto</span>
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-highlight"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  placeholder="Buscar"
                  className="h-12 w-full rounded-xl border-2 border-highlight/40 bg-highlight-soft pl-12 pr-4 text-base font-semibold text-foreground outline-none placeholder:font-medium placeholder:text-highlight/70 hover:border-highlight focus-visible:border-highlight focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-highlight/30"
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
                  className="flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-muted-foreground"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ambar" />
                  {t}
                </li>
              ))}
              {recorta && (
                <li>
                  <button
                    type="button"
                    onClick={() => setTodas(true)}
                    className="px-1 py-1.5 text-sm font-semibold text-highlight underline underline-offset-4 hover:decoration-2"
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
