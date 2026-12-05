import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import brandIcon from "@/assets/krentia-icon.png.asset.json";

const NAV_ITEMS = [
  { to: "/" as const, label: "Inicio" },
  { to: "/especialidades" as const, label: "Especialidades" },
  { to: "/biblioteca" as const, label: "Biblioteca" },
  { to: "/temario" as const, label: "Temario" },
  { to: "/practicar" as const, label: "Ejercicios" },
  { to: "/ensayo" as const, label: "Ensayo" },
];

const BRAND_FEATURES = [
  "Estudio por especialidad",
  "Retroalimentación inmediata",
  "Ensayos cronometrados",
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background">
        <div className="mx-auto grid h-20 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 sm:px-6 xl:flex xl:justify-between">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-3"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src={brandIcon.url}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 rounded-lg"
            />
            <div className="min-w-0 leading-tight">
              <span className="block font-display text-xl font-bold tracking-[0.12em] text-foreground">
                KRENTIA
              </span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.13em] text-muted-foreground">
                Práctica y aprendizaje ágil
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Navegación principal">
            {NAV_ITEMS.map(({ to, label }) => {
              const active = to === "/" ? pathname === to : pathname.startsWith(to);
              return (
                <Link
                  key={to}
                  to={to}
                  className={`whitespace-nowrap border-b-2 px-2.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 xl:block">
            <Button asChild variant="highlight" className="h-10 shrink-0 px-5">
              <Link to="/practicar">
                <ArrowRight className="h-4 w-4" />
                Empezar a practicar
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-foreground xl:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {menuOpen && (
          <nav
            aria-label="Menú móvil"
            className="border-t border-border bg-surface px-4 py-4 xl:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map(({ to, label }) => {
                const active = to === "/" ? pathname === to : pathname.startsWith(to);
                return (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-md px-4 py-2.5 text-sm font-medium ${
                      active ? "bg-primary-soft text-primary" : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
              <Button asChild variant="highlight" className="mt-2 h-11">
                <Link to="/practicar" onClick={() => setMenuOpen(false)}>
                  <ArrowRight className="h-4 w-4" />
                  Empezar a practicar
                </Link>
              </Button>
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 md:py-10">
        {children}
      </main>

      <footer className="border-t-4 border-foreground bg-background">
        <div className="mx-auto max-w-6xl px-4 pb-7 pt-12 sm:px-6 sm:pt-14">
          <div className="grid gap-12 md:grid-cols-2 md:gap-x-12 lg:grid-cols-[1.1fr_0.85fr_1fr] lg:gap-16">
            <div>
              <Link to="/" className="inline-flex items-center gap-3" aria-label="KRENTIA, inicio">
                <img
                  src={brandIcon.url}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-lg"
                />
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
                  Revisa las fichas por eje temático y consulta los temarios y pruebas ECEP de
                  2018 a 2024.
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
    </div>
  );
}
