import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ArrowRight } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import brandIcon from "@/assets/krentia-icon.png.asset.json";
import brandLogo from "@/assets/krentia-logo.png.asset.json";

const NAV_ITEMS = [
  { to: "/" as const, label: "Inicio" },
  { to: "/especialidades" as const, label: "Especialidades" },
  { to: "/biblioteca" as const, label: "Biblioteca" },
  { to: "/temario" as const, label: "Temario" },
  { to: "/practicar" as const, label: "Ejercicios" },
  { to: "/ensayo" as const, label: "Ensayo" },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background">
        <div className="mx-auto grid h-20 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 xl:flex xl:justify-between px-4 sm:px-6">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2.5"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src={brandIcon.url}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 rounded-md ring-1 ring-border"
            />
            <div className="min-w-0 leading-tight">
              <span className="block font-display text-xl font-semibold text-primary">
                KRENTIA
              </span>
              <span className="block text-[11px] font-medium text-muted-foreground">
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

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 md:py-12">{children}</main>

      <footer className="border-t-2 border-primary/25 bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 xl:flex-row xl:items-start xl:justify-between">
          <div className="space-y-3">
            <img
              src={brandLogo.url}
              alt="KRENTIA — Práctica y aprendizaje ágil"
              width={748}
              height={333}
              className="h-16 w-auto"
            />
            <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
              Preparación para la evaluación de conocimientos docentes. Plataforma independiente del
              Ministerio de Educación.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Inicio
            </Link>
            <Link to="/especialidades" className="hover:text-primary">
              Especialidades
            </Link>
            <Link to="/biblioteca" className="hover:text-primary">
              Biblioteca
            </Link>
            <Link to="/temario" className="hover:text-primary">
              Temario
            </Link>
            <Link to="/practicar" className="hover:text-primary">
              Ejercicios
            </Link>
            <Link to="/ensayo" className="hover:text-primary">
              Ensayo
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
