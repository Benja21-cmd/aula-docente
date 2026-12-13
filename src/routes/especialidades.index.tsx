import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  GraduationCap,
  ListChecks,
  Search,
  Timer,
} from "lucide-react";
import { useState } from "react";
import { NivelArte } from "@/components/NivelArte";
import { Bienvenida } from "@/components/Bienvenida";
import { PORTADA } from "@/data/portada";
import { conBase } from "@/lib/base";
import { Button } from "@/components/ui/button";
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
      className="overflow-hidden rounded-2xl bg-marino text-white md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
    >
      <div className="flex flex-col justify-center p-6 sm:p-8 xl:p-12">
        {/* El titular se ajusta al ancho de su columna para no partirse en tres líneas. */}
        <div className="flex flex-col gap-4 xl:gap-5" style={{ containerType: "inline-size" }}>
          <span aria-hidden="true" className="h-1.5 w-14 rounded-full bg-ambar" />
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
          <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm font-semibold text-white/90">
            {[
              { icon: BookOpen, t: "Preguntas reales 2017–2024" },
              { icon: Timer, t: "Ensayos con reloj" },
              { icon: ListChecks, t: "Explicación paso a paso" },
            ].map(({ icon: Icon, t }) => (
              <li key={t} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-ambar" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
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
          className="absolute inset-0 bg-gradient-to-b from-marino via-marino/20 to-transparent md:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden md:block"
          style={{ background: "linear-gradient(to right, var(--marino) 0%, transparent 35%)" }}
        />
      </div>
    </section>
  );
}

/** Cifras de la plataforma: niveles, especialidades con banco listo y preguntas oficiales. */
function cifras() {
  const activas = SPECIALTIES.filter((s) => s.active);
  const preguntas = activas.reduce((t, s) => t + (s.resumen?.preguntas ?? 0), 0);
  return { activas: activas.length, preguntas };
}

const fmt = (n: number) => n.toLocaleString("es-CL");

/** Tarjeta de cierre de la cuadrícula: lleva a la especialidad que ya se estudia o invita a elegir. */
function TarjetaTuEspecialidad() {
  const hidratado = useHidratado();
  const actual = useEspecialidadElegida();
  const esp = hidratado && actual ? SPECIALTIES.find((s) => s.id === actual) : undefined;
  return (
    <li>
      <div className="flex h-full min-h-60 flex-col justify-between gap-6 rounded-2xl bg-marino p-5 text-white xl:p-7">
        <div className="space-y-3">
          <span aria-hidden="true" className="block h-1.5 w-12 rounded-full bg-ambar" />
          <p className="font-serif text-2xl font-medium leading-snug xl:text-3xl">
            {esp ? "Sigues con" : "Tu especialidad"}
          </p>
          <p className="text-base leading-7 text-white/85">
            {esp
              ? esp.name
              : "Elige un nivel, busca tu asignatura y empieza a practicar con preguntas reales de la ECEP."}
          </p>
        </div>
        {esp ? (
          <Link
            to="/"
            className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-xl bg-white px-5 text-sm font-bold text-marino transition-colors hover:bg-white/90"
          >
            Seguir estudiando <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <p className="text-sm font-semibold text-ambar">Elige uno de los niveles</p>
        )}
      </div>
    </li>
  );
}

function Niveles() {
  const { activas, preguntas } = cifras();
  return (
    <div className="animate-in space-y-8 duration-300 fade-in">
      <Bienvenida />
      <Portada />
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl xl:text-5xl">Elige qué vas a estudiar</h1>
          <p className="max-w-[64ch] text-muted-foreground xl:text-lg">
            Primero el nivel donde enseñas o quieres enseñar; después, tu especialidad. Cada una
            tiene sus propias preguntas, ensayos y progreso.
          </p>
        </div>
        <dl className="flex shrink-0 gap-3 text-sm">
          {[
            { v: String(NIVELES.length), t: "niveles" },
            { v: String(activas), t: "especialidades" },
            { v: fmt(preguntas), t: "preguntas" },
          ].map((c) => (
            <div key={c.t} className="min-w-24 rounded-xl border border-border bg-card px-4 py-2.5">
              <dd className="font-serif text-2xl font-medium leading-none text-highlight">{c.v}</dd>
              <dt className="mt-1 text-xs font-semibold text-muted-foreground">{c.t}</dt>
            </div>
          ))}
        </dl>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
        {NIVELES.map((n) => {
          const { disponibles, proximas } = delNivel(n.id);
          const hay = disponibles.length > 0;
          return (
            <li key={n.id}>
              <Link
                to="/especialidades"
                search={{ nivel: n.id }}
                className="group flex h-full overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight sm:flex-col"
              >
                <span
                  className={`relative block w-32 shrink-0 overflow-hidden sm:h-48 sm:w-auto xl:h-52 2xl:h-60 ${n.tono}`}
                >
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
                  <span
                    className={`absolute left-3 top-3 hidden rounded-full px-2.5 py-1 text-xs font-bold sm:block ${
                      hay ? "bg-white text-marino" : "bg-ambar text-marino"
                    }`}
                  >
                    {hay
                      ? `${disponibles.length} ${disponibles.length === 1 ? "disponible" : "disponibles"}`
                      : `${proximas.length} próximamente`}
                  </span>
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-3 p-4 xl:p-5">
                  <span className="block">
                    <span className="block font-serif text-xl font-medium leading-snug transition-colors group-hover:text-highlight xl:text-2xl">
                      {n.nombre}
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-muted-foreground xl:text-base xl:leading-7">
                      {n.detalle}
                    </span>
                  </span>
                  <span className="mt-auto flex items-center justify-between gap-2 text-sm font-bold">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs sm:hidden ${
                        hay ? "bg-highlight-soft text-highlight" : "bg-ambar-soft text-ambar-ink"
                      }`}
                    >
                      {hay ? `${disponibles.length} disp.` : `${proximas.length} pronto`}
                    </span>
                    <span className="hidden text-highlight sm:inline">
                      {hay ? "Ver especialidades" : "Ver qué llega"}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-highlight text-highlight-foreground transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
        <TarjetaTuEspecialidad />
      </ul>
    </div>
  );
}

const INCLUYE = [
  {
    icon: BookOpen,
    titulo: "Mapa de la prueba",
    texto: "Los ejes del temario oficial y cuántas preguntas salieron de cada uno.",
  },
  {
    icon: ListChecks,
    titulo: "Práctica por eje",
    texto: "Rondas de 10 preguntas reales, con la explicación de cada respuesta.",
  },
  {
    icon: Timer,
    titulo: "Ensayos con reloj",
    texto: "Una prueba completa con tiempo, para llegar sabiendo cómo te va.",
  },
];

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
  const total = disponibles.reduce((t, s) => t + (s.resumen?.preguntas ?? 0), 0);
  const unica = disponibles.length === 1;
  // Con pocas especialidades el panel "Qué incluye" va debajo en una fila; con muchas, a un lado.
  const lateral = disponibles.length > 4;

  const estudiar = (id: string) => {
    elegirEspecialidad(id);
    void navigate({ to: "/" });
  };

  return (
    <div className="animate-in space-y-6 duration-300 fade-in slide-in-from-right-4">
      <Link
        to="/especialidades"
        search={{}}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Todos los niveles
      </Link>

      <header className="overflow-hidden rounded-2xl bg-marino text-white md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,34rem)]">
        <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 xl:p-10">
          <span aria-hidden="true" className="h-1.5 w-12 rounded-full bg-ambar" />
          <h1 className="text-4xl leading-tight sm:text-5xl">{nivel.nombre}</h1>
          <p className="max-w-[48ch] text-base leading-7 text-white/85 xl:text-lg">
            {nivel.detalle}
          </p>
          <p className="flex flex-wrap gap-2 text-sm font-semibold">
            <span className="rounded-full bg-white px-3 py-1 text-marino">
              {disponibles.length} {disponibles.length === 1 ? "disponible" : "disponibles"}
            </span>
            {total > 0 && (
              <span className="rounded-full bg-white/15 px-3 py-1">{fmt(total)} preguntas</span>
            )}
            {proximas.length > 0 && (
              <span className="rounded-full bg-ambar px-3 py-1 text-marino">
                {proximas.length} próximamente
              </span>
            )}
          </p>
        </div>
        <div className="relative hidden min-h-48 md:block">
          {nivel.foto ? (
            <img
              src={conBase(nivel.foto)}
              alt=""
              loading="lazy"
              decoding="async"
              style={nivel.fotoEnfoque ? { objectPosition: nivel.fotoEnfoque } : undefined}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <NivelArte id={nivel.id} className="absolute inset-0 h-full w-full" />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: "linear-gradient(to right, var(--marino) 0%, transparent 40%)" }}
          />
        </div>
      </header>

      <div
        className={`grid items-start gap-8 ${lateral ? "xl:grid-cols-[minmax(0,1fr)_21rem]" : ""}`}
      >
        <section aria-labelledby="disp-titulo" className="space-y-4">
          <h2 id="disp-titulo" className="text-2xl">
            Disponibles ahora
          </h2>
          {disponibles.length === 0 ? (
            <p className="rounded-2xl border border-border bg-card p-5 text-sm leading-6 text-muted-foreground">
              Este nivel todavía no tiene banco de preguntas. Las asignaturas de más abajo llegan
              pronto.
            </p>
          ) : (
            <ul className={`grid gap-4 ${unica ? "" : "md:grid-cols-2"}`}>
              {disponibles.map((s) => {
                const esActual = s.id === actual;
                const n = s.resumen?.preguntas ?? 0;
                const ejes = s.resumen?.ejes ?? 0;
                const rango =
                  s.resumen && s.resumen.desde !== s.resumen.hasta
                    ? `${s.resumen.desde}–${s.resumen.hasta}`
                    : String(s.resumen?.hasta ?? "");
                return (
                  <li
                    key={s.id}
                    className={`flex flex-col gap-5 rounded-2xl border bg-card p-5 ${
                      unica ? "lg:flex-row lg:items-center lg:justify-between lg:gap-8" : ""
                    } ${esActual ? "border-highlight ring-1 ring-highlight" : "border-border"}`}
                  >
                    <div className="min-w-0 space-y-4">
                      <div className="flex items-start gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-highlight-soft text-highlight">
                          <GraduationCap className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-xl leading-snug">{s.name}</h3>
                          <p className="text-sm text-muted-foreground">{s.level}</p>
                        </div>
                      </div>
                      <dl className="grid grid-cols-3 divide-x divide-border rounded-xl bg-background py-2.5 text-center">
                        {[
                          { v: fmt(n), t: "preguntas" },
                          { v: String(ejes), t: "ejes" },
                          { v: rango, t: "años ECEP" },
                        ].map((c) => (
                          <div key={c.t} className="px-2">
                            <dd className="font-serif text-lg font-medium leading-tight text-highlight">
                              {c.v}
                            </dd>
                            <dt className="text-xs text-muted-foreground">{c.t}</dt>
                          </div>
                        ))}
                      </dl>
                    </div>
                    <div className={`flex items-center gap-3 ${unica ? "lg:shrink-0" : "mt-auto"}`}>
                      {esActual && (
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-highlight">
                          <Check className="h-4 w-4" aria-hidden="true" /> Estudiando
                        </span>
                      )}
                      <Button
                        variant={esActual ? "outline" : "highlight"}
                        className={`h-11 rounded-xl px-5 ${unica ? "flex-1 lg:flex-none" : "flex-1"}`}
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

        <aside
          aria-labelledby="incluye-titulo"
          className={`space-y-4 rounded-2xl border border-border bg-card p-5 ${lateral ? "xl:sticky xl:top-24" : ""}`}
        >
          <h2 id="incluye-titulo" className="text-xl">
            Qué incluye cada especialidad
          </h2>
          <ul className={`grid gap-4 sm:grid-cols-3 ${lateral ? "xl:grid-cols-1" : ""}`}>
            {INCLUYE.map(({ icon: Icon, titulo, texto }) => (
              <li key={titulo} className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ambar-soft text-ambar-ink">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="block">
                  <span className="block font-semibold leading-snug">{titulo}</span>
                  <span className="mt-0.5 block text-sm leading-6 text-muted-foreground">
                    {texto}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {proximas.length > 0 && (
        <section
          aria-labelledby="prox-titulo"
          className="space-y-4 rounded-2xl border border-border bg-card p-5 sm:p-6"
        >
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
                  className="h-10 w-full rounded-xl border border-border bg-background pl-10 pr-3 text-sm outline-none focus-visible:border-highlight focus-visible:ring-2 focus-visible:ring-highlight/30"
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
                  className="flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1.5 text-sm text-muted-foreground"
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
