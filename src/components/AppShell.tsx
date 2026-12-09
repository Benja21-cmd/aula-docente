import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookOpen,
  ChevronsUpDown,
  Flame,
  LayoutDashboard,
  Target,
  Timer,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { PILOT_ID, SPECIALTIES } from "@/data/specialties";
import { useEspecialidadActiva } from "@/lib/especialidad";
import { useEnExamen } from "@/lib/modoExamen";
import { nivelDe, rachaDias, useProgreso } from "@/lib/progress";

const PRINCIPALES = [
  { to: "/" as const, label: "Resumen", icon: LayoutDashboard },
  { to: "/biblioteca" as const, label: "Estudiar", icon: BookOpen },
  { to: "/practicar" as const, label: "Practicar", icon: Target },
  { to: "/ensayo" as const, label: "Ensayo", icon: Timer },
  { to: "/progreso" as const, label: "Progreso", icon: TrendingUp },
];

/** El mapa de la prueba (Temario) vive dentro de Estudiar, por eso también la deja activa. */
const RUTAS_DE: Record<string, string[]> = {
  "/biblioteca": ["/biblioteca", "/temario"],
};

function activa(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  return (RUTAS_DE[to] ?? [to]).some((r) => pathname.startsWith(r));
}

/** Racha y puntos: el progreso vive en el dispositivo, así que se muestra tras hidratar. */
function useLogros() {
  const p = useProgreso();
  const [listo, setListo] = useState(false);
  useEffect(() => setListo(true), []);
  const racha = listo ? rachaDias(p.dias) : 0;
  const xp = listo ? p.xp : 0;
  return { racha, xp, nivel: nivelDe(xp) };
}

/** Llama y puntos en la barra superior de pantallas chicas; aparecen cuando hay algo que mostrar. */
function Insignias() {
  const { racha, xp, nivel } = useLogros();
  if (racha === 0 && xp === 0) return null;
  return (
    <Link
      to="/progreso"
      className="flex items-center gap-3 text-sm font-bold tabular-nums"
      aria-label={`Racha de ${racha} días, ${xp} puntos, nivel ${nivel.nivel}`}
    >
      <span
        className={`flex items-center gap-1 ${racha > 0 ? "text-highlight" : "text-muted-foreground"}`}
      >
        <Flame className="h-4 w-4" aria-hidden="true" />
        {racha}
      </span>
      <span className="flex items-center gap-1 text-foreground">
        <Zap className="h-4 w-4" aria-hidden="true" />
        {xp}
      </span>
    </Link>
  );
}

/** Especialidad que se está estudiando; al tocarla se llega a la lista para cambiarla. */
function useActual() {
  const id = useEspecialidadActiva();
  useEffect(() => {
    document.documentElement.dataset["hid"] = "1";
  }, []);
  return SPECIALTIES.find((e) => e.id === id) ?? SPECIALTIES.find((e) => e.id === PILOT_ID);
}

function SelectorCompacto() {
  const actual = useActual();
  if (!actual) return null;
  return (
    <Link
      to="/especialidades"
      data-selector-esp
      aria-label={`Especialidad: ${actual.name}. Cambiar`}
      className="flex h-9 items-center gap-1 rounded-lg border border-border bg-card px-2.5 text-sm font-semibold text-foreground transition-colors hover:border-foreground/40"
    >
      <span className="max-w-[7.5rem] truncate">{actual.short ?? actual.name}</span>
      <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
    </Link>
  );
}

/** Tarjeta de la barra lateral: qué especialidad se prepara y cómo cambiarla. */
function SelectorLateral() {
  const actual = useActual();
  if (!actual) return null;
  return (
    <Link
      to="/especialidades"
      data-selector-esp
      aria-label={`Especialidad: ${actual.name}. Cambiar`}
      className="group block rounded-xl bg-sky p-3.5 transition-colors hover:bg-sky/70"
    >
      <span className="block text-xs font-semibold text-sky-ink">Estás preparando</span>
      <span className="mt-1 flex items-start justify-between gap-2">
        <span className="font-serif text-lg font-medium leading-tight text-foreground">
          {actual.name}
        </span>
        <ChevronsUpDown className="mt-1 h-4 w-4 shrink-0 text-sky-ink" aria-hidden="true" />
      </span>
      <span className="mt-1 block text-xs text-muted-foreground">{actual.level}</span>
    </Link>
  );
}

function RachaLateral() {
  const { racha, xp, nivel } = useLogros();
  return (
    <Link
      to="/progreso"
      className="block rounded-xl bg-sun p-3.5 transition-colors hover:bg-sun/70"
      aria-label={`Racha de ${racha} días, ${xp} puntos, nivel ${nivel.nivel}`}
    >
      <span className="flex items-center gap-2">
        <Flame
          className={`h-5 w-5 ${racha > 0 ? "text-highlight" : "text-sun-ink"}`}
          aria-hidden="true"
        />
        <span className="font-serif text-2xl font-medium tabular-nums">{racha}</span>
        <span className="text-sm font-semibold text-sun-ink">
          {racha === 1 ? "día de racha" : "días de racha"}
        </span>
      </span>
      <span className="mt-1.5 block text-xs text-sun-ink">
        {racha > 0 ? `Nivel ${nivel.nivel}, ${xp} puntos.` : "Practica hoy y parte tu racha."}
      </span>
    </Link>
  );
}

function BarraLateral({ pathname }: { pathname: string }) {
  return (
    <aside className="sticky top-0 hidden h-screen flex-col gap-6 overflow-y-auto border-r border-border bg-card p-4 xl:flex">
      <Link to="/" className="flex items-center gap-3 px-1 pt-1" aria-label="KRENTIA, inicio">
        <Logo size={36} className="shrink-0" />
        <span className="font-display text-lg font-extrabold tracking-[0.08em]">KRENTIA</span>
      </Link>

      <SelectorLateral />

      <nav aria-label="Navegación principal" className="flex flex-1 flex-col gap-1">
        {PRINCIPALES.map(({ to, label, icon: Icon }) => {
          const on = activa(pathname, to);
          return (
            <Link
              key={to}
              to={to}
              aria-current={on ? "page" : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                on
                  ? "bg-primary-soft text-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              <Icon
                className={`h-[18px] w-[18px] ${on ? "text-highlight" : ""}`}
                aria-hidden="true"
              />
              {label}
            </Link>
          );
        })}
      </nav>

      <RachaLateral />
    </aside>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // En ensayos solo queda la pregunta: sin menú lateral, barra inferior ni pie de página.
  const rindiendo = useEnExamen();
  const enEnsayo = pathname.startsWith("/ensayo") && rindiendo;
  const enPractica = pathname.startsWith("/practicar");

  return (
    <div
      className={`min-h-screen bg-background text-foreground ${
        enEnsayo ? "" : "xl:grid xl:grid-cols-[17rem_minmax(0,1fr)]"
      }`}
    >
      {!enEnsayo && <BarraLateral pathname={pathname} />}

      <div className="flex min-h-screen min-w-0 flex-col">
        <header
          className={`sticky top-0 z-30 border-b border-border bg-card ${enEnsayo ? "" : "xl:hidden"}`}
        >
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
            <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="KRENTIA, inicio">
              <Logo size={32} className="shrink-0" />
              <span className="font-display text-lg font-extrabold tracking-[0.08em] max-[359px]:hidden">
                KRENTIA
              </span>
            </Link>
            <div className="flex min-w-0 items-center gap-3">
              <Insignias />
              <SelectorCompacto />
            </div>
          </div>
        </header>

        <main
          className={`mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 ${
            enEnsayo || enPractica ? "md:py-6" : "md:py-10"
          } ${enEnsayo ? "" : "pb-28 xl:pb-10"}`}
        >
          {children}
        </main>

        {!enEnsayo && !enPractica && (
          <footer className="border-t border-border">
            <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 pb-28 pt-6 text-sm text-muted-foreground sm:px-6 xl:flex-row xl:items-center xl:justify-between xl:pb-6">
              <p className="max-w-[60ch] leading-6">
                Material de estudio, ejercicios y ensayos para preparar la Evaluación de
                Conocimientos Específicos y Pedagógicos. Plataforma independiente del Ministerio de
                Educación.
              </p>
              <p className="text-xs">© {new Date().getFullYear()} KRENTIA</p>
            </div>
          </footer>
        )}
      </div>

      {!enEnsayo && (
        <nav
          aria-label="Navegación inferior"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] xl:hidden"
        >
          <ul className="mx-auto grid max-w-lg grid-cols-5">
            {PRINCIPALES.map(({ to, label, icon: Icon }) => {
              const on = activa(pathname, to);
              return (
                <li key={to}>
                  <Link
                    to={to}
                    className={`relative flex flex-col items-center gap-0.5 px-1 pb-2 pt-3 text-[11px] font-semibold transition-colors ${
                      on ? "text-foreground" : "text-muted-foreground"
                    }`}
                    aria-current={on ? "page" : undefined}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-5 top-0 h-[3px] origin-center rounded-b bg-highlight transition-transform duration-200 ${
                        on ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
