import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Flame,
  Home,
  ListChecks,
  Menu,
  Target,
  Timer,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { nivelDe, rachaDias, useProgreso } from "@/lib/progress";

const PRINCIPALES = [
  { to: "/" as const, label: "Inicio", icon: Home },
  { to: "/biblioteca" as const, label: "Estudiar", icon: BookOpen },
  { to: "/practicar" as const, label: "Practicar", icon: Target },
  { to: "/ensayo" as const, label: "Ensayo", icon: Timer },
  { to: "/progreso" as const, label: "Progreso", icon: TrendingUp },
];

const SECUNDARIAS = [
  { to: "/temario" as const, label: "Temario", icon: ListChecks },
  { to: "/especialidades" as const, label: "Especialidades", icon: Home },
];

const NAV_ITEMS = [...PRINCIPALES, ...SECUNDARIAS];

const BRAND_FEATURES = [
  "Estudio por eje temático",
  "Retroalimentación inmediata",
  "Ensayos cronometrados",
];

function activa(pathname: string, to: string) {
  return to === "/" ? pathname === "/" : pathname.startsWith(to);
}

function Insignias() {
  const p = useProgreso();
  // El progreso vive en el dispositivo: se muestra tras hidratar para no desfasar el HTML.
  const [listo, setListo] = useState(false);
  useEffect(() => setListo(true), []);
  if (!listo) return <div className="h-9 w-[7.5rem]" aria-hidden="true" />;
  const racha = rachaDias(p.dias);
  const nivel = nivelDe(p.xp);
  return (
    <Link
      to="/progreso"
      className="flex items-center gap-1 rounded-full border border-border bg-card p-1 text-xs font-bold shadow-sm"
      aria-label={`Racha de ${racha} días, ${p.xp} puntos, nivel ${nivel.nivel}`}
    >
      <span
        className={`flex items-center gap-1 rounded-full px-2.5 py-1.5 ${
          racha > 0 ? "bg-highlight-soft text-highlight-foreground" : "text-muted-foreground"
        }`}
      >
        <Flame className="h-3.5 w-3.5" aria-hidden="true" />
        {racha}
      </span>
      <span className="flex items-center gap-1 rounded-full bg-primary-soft px-2.5 py-1.5 text-primary">
        <Zap className="h-3.5 w-3.5" aria-hidden="true" />
        {p.xp}
      </span>
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  // En pruebas y ensayos en curso la barra inferior estorba: la ruta de ensayo la oculta.
  const enEnsayo = pathname.startsWith("/ensayo");

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 xl:h-20">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-3"
            onClick={() => setMenuOpen(false)}
          >
            <Logo size={38} className="shrink-0" />
            <div className="min-w-0 leading-tight">
              <span className="block font-display text-lg font-bold tracking-[0.12em] text-foreground">
                KRENTIA
              </span>
              <span className="mt-0.5 hidden text-[9px] font-semibold uppercase tracking-[0.13em] text-muted-foreground sm:block">
                Práctica y aprendizaje ágil
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Navegación principal">
            {NAV_ITEMS.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`whitespace-nowrap border-b-2 px-2.5 py-2 text-sm font-medium transition-colors ${
                  activa(pathname, to)
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Insignias />
            <div className="hidden xl:block">
              <Button asChild variant="highlight" className="h-10 shrink-0 px-5">
                <Link to="/practicar">
                  <ArrowRight className="h-4 w-4" />
                  Practicar ahora
                </Link>
              </Button>
            </div>
            <Button
              variant="outline"
              size="icon"
              type="button"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="h-10 w-10 xl:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {menuOpen && (
          <nav
            aria-label="Menú móvil"
            className="border-t border-border bg-surface px-4 py-4 xl:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1.5">
              {NAV_ITEMS.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-md px-4 py-3 text-sm font-medium ${
                    activa(pathname, to)
                      ? "bg-primary-soft text-primary"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main
        className={`mx-auto w-full max-w-6xl flex-1 px-4 py-5 sm:px-6 md:py-10 ${
          enEnsayo ? "" : "pb-28 xl:pb-10"
        }`}
      >
        {children}
      </main>

      <footer className="border-t-4 border-foreground bg-background">
        <div className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pt-14 xl:pb-7">
          <div className="grid gap-12 md:grid-cols-2 md:gap-x-12 lg:grid-cols-[1.1fr_0.85fr_1fr] lg:gap-16">
            <div>
              <Link to="/" className="inline-flex items-center gap-3" aria-label="KRENTIA, inicio">
                <Logo size={48} />
                <span>
                  <span className="block font-display text-xl font-bold tracking-[0.16em] text-foreground">
                    KRENTIA
                  </span>
                  <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Práctica y aprendizaje ágil
                  </span>
                </span>
              </Link>
              <p className="mt-6 max-w-sm text-sm leading-7 text-muted-foreground">
                Material de estudio, ejercicios y ensayos para preparar la Evaluación de
                Conocimientos Específicos y Pedagógicos.
              </p>
              <ul className="mt-6 space-y-3">
                {BRAND_FEATURES.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.13em] text-muted-foreground"
                  >
                    <span aria-hidden="true" className="h-px w-4 shrink-0 bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label="Navegación del pie de página">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
                Navegación
              </h2>
              <div className="mt-4 border-t border-border">
                {NAV_ITEMS.map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    className="block border-b border-border py-3 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </nav>

            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
                Material de estudio
              </h2>
              <div className="mt-4 border-t border-border pt-5">
                <p className="text-sm leading-7 text-muted-foreground">
                  Fichas por eje temático y pruebas ECEP de 2017 a 2024 con su explicación paso a
                  paso.
                </p>
                <Button asChild variant="outline" className="mt-5 h-11 px-5">
                  <Link to="/biblioteca">
                    Abrir biblioteca <ArrowRight />
                  </Link>
                </Button>
              </div>
              <div className="mt-8 border-t border-border pt-5">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Especialidad disponible
                </h3>
                <Link
                  to="/especialidades/$especialidad"
                  params={{ especialidad: "logistica-tp" }}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary"
                >
                  Logística · Educación Media TP <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-6 text-center text-xs leading-6 text-muted-foreground">
            <p>© {new Date().getFullYear()} KRENTIA · Todos los derechos reservados.</p>
            <p>Plataforma independiente del Ministerio de Educación.</p>
          </div>
        </div>
      </footer>

      {!enEnsayo && (
        <nav
          aria-label="Navegación inferior"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur xl:hidden"
        >
          <ul className="mx-auto grid max-w-lg grid-cols-5">
            {PRINCIPALES.map(({ to, label, icon: Icon }) => {
              const on = activa(pathname, to);
              return (
                <li key={to}>
                  <Link
                    to={to}
                    className={`flex flex-col items-center gap-0.5 px-1 pb-2 pt-2.5 text-[11px] font-semibold transition-colors ${
                      on ? "text-primary" : "text-muted-foreground"
                    }`}
                    aria-current={on ? "page" : undefined}
                  >
                    <span
                      className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                        on ? "bg-primary-soft" : ""
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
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
