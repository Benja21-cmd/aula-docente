import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, ChevronDown, Flame, Home, Target, Timer, TrendingUp, Zap } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { PILOT_ID, SPECIALTIES } from "@/data/specialties";
import { useEspecialidadActiva } from "@/lib/especialidad";
import { nivelDe, rachaDias, useProgreso } from "@/lib/progress";

const PRINCIPALES = [
  { to: "/" as const, label: "Inicio", icon: Home },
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

/** Llama y puntos: solo aparecen cuando ya hay algo que mostrar, para no mostrar ceros sin sentido. */
function Insignias() {
  const p = useProgreso();
  // El progreso vive en el dispositivo: se muestra tras hidratar para no desfasar el HTML.
  const [listo, setListo] = useState(false);
  useEffect(() => setListo(true), []);
  const racha = rachaDias(p.dias);
  if (!listo || (racha === 0 && p.xp === 0)) return null;
  const nivel = nivelDe(p.xp);
  return (
    <Link
      to="/progreso"
      className="flex items-center gap-3 text-sm font-bold tabular-nums"
      aria-label={`Racha de ${racha} días, ${p.xp} puntos, nivel ${nivel.nivel}`}
    >
      <span
        className={`flex items-center gap-1 ${racha > 0 ? "text-highlight" : "text-muted-foreground"}`}
      >
        <Flame className="h-4 w-4" aria-hidden="true" />
        {racha}
      </span>
      <span className="flex items-center gap-1 text-foreground">
        <Zap className="h-4 w-4" aria-hidden="true" />
        {p.xp}
      </span>
    </Link>
  );
}

/** Especialidad que se está estudiando; al tocarla se llega a la lista para cambiarla. */
function SelectorEspecialidad() {
  const activa = useEspecialidadActiva();
  useEffect(() => {
    document.documentElement.dataset["hid"] = "1";
  }, []);
  const actual =
    SPECIALTIES.find((e) => e.id === activa) ?? SPECIALTIES.find((e) => e.id === PILOT_ID);
  if (!actual) return null;
  return (
    <Link
      to="/especialidades"
      data-selector-esp
      aria-label={`Especialidad: ${actual.name}. Cambiar`}
      className="flex h-9 items-center gap-1 rounded-md border border-border px-2.5 text-sm font-semibold text-foreground transition-colors hover:border-foreground/60"
    >
      <span className="max-w-[7.5rem] truncate">{actual.short ?? actual.name}</span>
      <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // En ensayos y rondas de práctica solo queda la pregunta: sin barra inferior ni pie de página.
  const enEnsayo = pathname.startsWith("/ensayo");
  const enPractica = pathname.startsWith("/practicar");

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 xl:h-16">
          <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="KRENTIA, inicio">
            <Logo size={34} className="shrink-0" />
            <span className="font-display text-lg font-extrabold tracking-[0.08em] text-foreground max-[359px]:hidden">
              KRENTIA
            </span>
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Navegación principal">
            {PRINCIPALES.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                aria-current={activa(pathname, to) ? "page" : undefined}
                className={`whitespace-nowrap border-b-2 px-3 py-2 text-sm font-semibold transition-colors ${
                  activa(pathname, to)
                    ? "border-highlight text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex min-w-0 items-center gap-3">
            <Insignias />
            <SelectorEspecialidad />
          </div>
        </div>
      </header>

      <main
        className={`mx-auto w-full max-w-6xl flex-1 px-4 py-5 sm:px-6 ${
          enEnsayo || enPractica ? "md:py-5" : "md:py-10"
        } ${enEnsayo ? "" : "pb-28 xl:pb-10"}`}
      >
        {children}
      </main>

      {!enEnsayo && !enPractica && (
        <footer className="border-t border-border bg-background">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 pb-28 pt-8 text-sm text-muted-foreground sm:px-6 xl:flex-row xl:items-center xl:justify-between xl:pb-8">
            <p className="max-w-[60ch] leading-6">
              Material de estudio, ejercicios y ensayos para preparar la Evaluación de Conocimientos
              Específicos y Pedagógicos. Plataforma independiente del Ministerio de Educación.
            </p>
            <p className="text-xs">© {new Date().getFullYear()} KRENTIA</p>
          </div>
        </footer>
      )}

      {!enEnsayo && (
        <nav
          aria-label="Navegación inferior"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] xl:hidden"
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
