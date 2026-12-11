import { Link, useRouterState } from "@tanstack/react-router";
import type { MouseEvent } from "react";
import {
  Bell,
  BookOpen,
  CalendarDays,
  ChevronsUpDown,
  GraduationCap,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  Settings2,
  UserRound,
  Target,
  Timer,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Llama } from "@/components/Llama";
import { Logo } from "@/components/Logo";
import { RegistroGlobal } from "@/components/Registro";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AvisoEleccion,
  EligeEspecialidad,
  RUTAS_CON_ESPECIALIDAD,
} from "@/components/EligeEspecialidad";
import { SPECIALTIES } from "@/data/specialties";
import { avisarEleccion } from "@/lib/avisoEleccion";
import { useEspecialidadElegida, useSinEleccion } from "@/lib/especialidad";
import { useEnExamen } from "@/lib/modoExamen";
import { nivelDe, rachaDias, useProgreso } from "@/lib/progress";
import { abrirRegistro, diasHasta, useRegistro, useRegistroActivo } from "@/lib/registro";

const PRINCIPALES = [
  { to: "/" as const, label: "Resumen", icon: LayoutDashboard },
  { to: "/biblioteca" as const, label: "Estudiar", icon: BookOpen },
  { to: "/practicar" as const, label: "Practicar", icon: Target },
  { to: "/ensayo" as const, label: "Ensayo", icon: Timer },
  { to: "/progreso" as const, label: "Progreso", icon: TrendingUp },
];

/** Fuera del menú principal para no recargar la barra inferior del celular. */
const SECUNDARIAS = [{ to: "/datos" as const, label: "Mis datos", icon: UserRound }];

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
  return { racha, xp, nivel: nivelDe(xp), listo };
}

/** Llama y puntos en la barra superior de pantallas chicas; aparecen cuando hay algo que mostrar. */
function Insignias() {
  const { racha, xp, nivel, listo } = useLogros();
  const guardia = useGuardia();
  if (racha === 0 && xp === 0) return null;
  return (
    <Link
      to="/progreso"
      onClick={guardia}
      className="flex items-center gap-3 text-sm font-bold tabular-nums"
      aria-label={`Racha de ${racha} días, ${xp} puntos, nivel ${nivel.nivel}`}
    >
      <span className="flex items-center gap-1">
        <Llama racha={racha} listo={listo} />
        <span className={racha > 0 ? "text-flame" : "text-muted-foreground"}>{racha}</span>
      </span>
      <span className="flex items-center gap-1 text-foreground max-[419px]:hidden">
        <Zap className="h-4 w-4" aria-hidden="true" />
        {xp}
      </span>
    </Link>
  );
}

/** Especialidad elegida; undefined mientras no haya elegido ninguna (no hay una por defecto). */
function useActual() {
  const id = useEspecialidadElegida();
  useEffect(() => {
    document.documentElement.dataset["hid"] = "1";
  }, []);
  return SPECIALTIES.find((e) => e.id === id);
}

/**
 * Sin especialidad elegida no se puede entrar a las páginas que dependen de ella: el toque no
 * navega y muestra un aviso que lleva a elegir.
 */
function useGuardia() {
  const sinEleccion = useSinEleccion();
  return (e: MouseEvent) => {
    if (!sinEleccion) return;
    e.preventDefault();
    avisarEleccion();
  };
}

/** Tarjeta de la barra lateral: qué especialidad se prepara y cómo cambiarla. */
function SelectorLateral() {
  const actual = useActual();
  return (
    <Link
      to="/especialidades"
      data-selector-esp
      title={actual?.name}
      aria-label={actual ? `Especialidad: ${actual.name}. Cambiar` : "Elegir especialidad"}
      className="group flex items-center gap-3 rounded-xl border border-border px-3 py-2.5 transition-colors hover:border-foreground/40 hover:bg-accent lat-min:justify-center lat-min:border-transparent lat-min:px-0"
    >
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-highlight-soft text-highlight"
      >
        <GraduationCap className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1 lat-min:hidden">
        <span className="block text-xs text-muted-foreground">
          {actual ? "Estás preparando" : "Aún sin especialidad"}
        </span>
        <span className="line-clamp-2 text-sm font-semibold leading-snug">
          {actual ? (actual.short ?? actual.name) : "Elige la tuya"}
        </span>
      </span>
      <ChevronsUpDown
        className="h-4 w-4 shrink-0 text-muted-foreground lat-min:hidden"
        aria-hidden="true"
      />
    </Link>
  );
}

function RachaLateral() {
  const { racha, xp, nivel, listo } = useLogros();
  const guardia = useGuardia();
  return (
    <Link
      to="/progreso"
      onClick={guardia}
      title={racha === 1 ? "1 día de racha" : `${racha} días de racha`}
      className="flex items-center gap-2 rounded-lg bg-sun px-3 py-2 text-sun-ink transition-colors hover:bg-sun/70 lat-min:flex-col lat-min:gap-0.5 lat-min:px-0 lat-min:py-2.5"
      aria-label={`Racha de ${racha} días, ${xp} puntos, nivel ${nivel.nivel}`}
    >
      <Llama racha={racha} listo={listo} apagada="text-sun-ink" />
      <span className="text-sm font-bold tabular-nums text-foreground">{racha}</span>
      <span className="text-xs font-semibold lat-min:hidden">
        {racha === 1 ? "día de racha" : "días de racha"}
      </span>
    </Link>
  );
}

/** Nombre de la sección que se está viendo, para la barra superior de escritorio. */
function seccion(pathname: string): string {
  if (pathname === "/") return "Resumen";
  if (pathname.startsWith("/biblioteca") || pathname.startsWith("/temario")) return "Estudiar";
  if (pathname.startsWith("/practicar")) return "Practicar";
  if (pathname.startsWith("/ensayo")) return "Ensayo";
  if (pathname.startsWith("/progreso")) return "Progreso";
  if (pathname.startsWith("/datos")) return "Mis datos";
  if (pathname.startsWith("/especialidades")) return "Elegir especialidad";
  return "KRENTIA";
}

/** Abre el registro "avísame de mi prueba"; muestra la cuenta regresiva si ya dejó la fecha. */
function BotonRecordatorio() {
  const { registro } = useRegistro();
  const activo = useRegistroActivo();
  const sinEleccion = useSinEleccion();
  if (!activo) return null;
  const dias = registro ? diasHasta(registro.fechaPrueba) : null;
  const texto = !registro
    ? "Avísame de mi prueba"
    : dias === null
      ? "Recordatorio activo"
      : dias === 0
        ? "Tu prueba es hoy"
        : `Faltan ${dias} ${dias === 1 ? "día" : "días"}`;
  const Icono = registro && dias !== null ? CalendarDays : Bell;
  return (
    <button
      type="button"
      onClick={() => (sinEleccion ? avisarEleccion() : abrirRegistro("barra"))}
      aria-label={registro ? `Tu recordatorio: ${texto}` : "Avísame de mi prueba por WhatsApp"}
      className={`relative flex h-9 items-center gap-2 whitespace-nowrap rounded-lg border text-sm font-semibold transition-colors ${
        registro
          ? "border-transparent bg-sun text-sun-ink hover:bg-sun/70"
          : "border-border bg-card text-foreground hover:border-foreground/40"
      } px-3`}
    >
      <Icono className="h-4 w-4" aria-hidden="true" />
      {registro ? (
        <span>{texto}</span>
      ) : (
        <>
          <span className="2xl:hidden">Avísame</span>
          <span className="hidden 2xl:inline">{texto}</span>
        </>
      )}
      {!registro && (
        <span
          aria-hidden="true"
          className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-highlight"
        />
      )}
    </button>
  );
}

/** Racha y puntos como píldoras de color, con el mismo significado que en la barra lateral. */
function Pildoras() {
  const { racha, xp, listo } = useLogros();
  const guardia = useGuardia();
  return (
    <Link
      to="/progreso"
      onClick={guardia}
      aria-label={`Racha de ${racha} días y ${xp} puntos. Ver progreso`}
      className="flex items-center gap-1.5"
    >
      <span
        className={`flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-sm font-bold tabular-nums ${
          racha > 0 ? "bg-sun text-flame" : "bg-muted text-muted-foreground"
        }`}
      >
        <Llama racha={racha} listo={listo} apagada="" />
        {racha}
      </span>
      <span className="flex h-8 items-center gap-1.5 rounded-lg bg-sky px-2.5 text-sm font-bold tabular-nums text-sky-ink">
        <Zap className="h-4 w-4" aria-hidden="true" />
        {xp}
      </span>
    </Link>
  );
}

function MenuMas() {
  const actual = useActual();
  const activo = useRegistroActivo();
  const guardia = useGuardia();
  const sinEleccion = useSinEleccion();
  return (
    // Sin bloqueo de scroll: abrir el menú no mueve ni hace vibrar la página.
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Más opciones"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
        >
          <Settings2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60 rounded-xl p-1.5 shadow-none">
        <DropdownMenuLabel className="text-xs font-semibold text-muted-foreground">
          {actual?.name ?? "Aún sin especialidad"}
        </DropdownMenuLabel>
        <DropdownMenuItem asChild className="rounded-lg py-2 font-semibold">
          <Link to="/especialidades" search={{}}>
            {actual ? "Cambiar de especialidad" : "Elegir especialidad"}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="rounded-lg py-2 font-semibold">
          <Link to="/progreso" onClick={guardia}>
            Ver mi progreso
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="rounded-lg py-2 font-semibold">
          <Link to="/temario" onClick={guardia}>
            Mapa de la prueba
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="rounded-lg py-2 font-semibold">
          <Link to="/datos" onClick={guardia}>
            Mis datos
          </Link>
        </DropdownMenuItem>
        {activo && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="rounded-lg py-2 font-semibold"
              onSelect={() => (sinEleccion ? avisarEleccion() : abrirRegistro("menu"))}
            >
              Recordatorio de mi prueba
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Menú de pantallas chicas: especialidad, logros y accesos que no caben en la barra inferior. */
function MenuMovil() {
  const actual = useActual();
  const activo = useRegistroActivo();
  const guardia = useGuardia();
  const sinEleccion = useSinEleccion();
  const { registro } = useRegistro();
  const dias = registro ? diasHasta(registro.fechaPrueba) : null;
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const [abierto, setAbierto] = useState(false);
  useEffect(() => setAbierto(false), [pathname]);
  const enlace =
    "flex min-h-12 items-center rounded-xl px-3 text-base font-semibold text-foreground transition-colors hover:bg-accent";
  return (
    <Sheet open={abierto} onOpenChange={setAbierto}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Abrir menú"
          className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-foreground/40"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
          {activo && !registro && (
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-highlight"
            />
          )}
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-[19rem] max-w-[85vw] flex-col gap-6 p-5">
        <div className="flex items-center gap-3">
          <Logo size={32} className="shrink-0" />
          <SheetTitle className="font-display text-lg font-extrabold tracking-[0.08em]">
            KRENTIA
          </SheetTitle>
        </div>
        <SheetDescription className="sr-only">Especialidad, progreso y accesos</SheetDescription>

        <SheetClose asChild>
          <Link
            to="/especialidades"
            search={{}}
            data-selector-esp
            aria-label={actual ? `Especialidad: ${actual.name}. Cambiar` : "Elegir especialidad"}
            className="flex items-center gap-3 rounded-xl border border-border px-3 py-3 transition-colors hover:bg-accent"
          >
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-highlight-soft text-highlight"
            >
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs text-muted-foreground">
                {actual ? "Estás preparando" : "Aún sin especialidad"}
              </span>
              <span className="block text-sm font-semibold leading-snug">
                {actual?.name ?? "Elige la tuya"}
              </span>
            </span>
            <ChevronsUpDown className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          </Link>
        </SheetClose>

        {/* Un toque en las píldoras lleva a Progreso, así que también cierra el menú. */}
        <div onClick={() => setAbierto(false)}>
          <Pildoras />
        </div>

        <nav aria-label="Más opciones" className="-mx-1 flex flex-col">
          <SheetClose asChild>
            <Link to="/progreso" onClick={guardia} className={enlace}>
              Ver mi progreso
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link to="/temario" onClick={guardia} className={enlace}>
              Mapa de la prueba
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link to="/datos" onClick={guardia} className={enlace}>
              Mis datos
            </Link>
          </SheetClose>
          {activo && (
            <SheetClose asChild>
              <button
                type="button"
                onClick={() => (sinEleccion ? avisarEleccion() : abrirRegistro("menu"))}
                className={`${enlace} justify-between text-left`}
              >
                Recordatorio de mi prueba
                {registro && dias !== null && (
                  <span className="text-sm font-bold text-flame">
                    {dias === 0 ? "Hoy" : `${dias} d`}
                  </span>
                )}
              </button>
            </SheetClose>
          )}
        </nav>
      </SheetContent>
    </Sheet>
  );
}

/**
 * Barra superior. En escritorio acompaña a la barra lateral con la sección y todas las acciones;
 * en pantallas chicas es la marca con lo esencial (racha, recordatorio y especialidad).
 */
function BarraSuperior({ pathname, enEnsayo }: { pathname: string; enEnsayo: boolean }) {
  const actual = useActual();
  const guardia = useGuardia();
  return (
    <header className="sticky top-0 z-30 h-16 border-b border-border bg-card">
      <div
        className={`mx-auto flex h-full items-center justify-between gap-3 px-4 sm:px-6 ${
          enEnsayo ? "max-w-6xl" : "max-w-6xl xl:max-w-none xl:px-8"
        }`}
      >
        <Link
          to="/"
          className={`flex min-w-0 items-center gap-3 ${enEnsayo ? "" : "xl:hidden"}`}
          aria-label="KRENTIA, inicio"
        >
          <Logo size={32} className="shrink-0" />
          <span className="font-display text-lg font-extrabold tracking-[0.08em] max-[359px]:hidden">
            KRENTIA
          </span>
        </Link>

        {!enEnsayo && (
          <p className="hidden min-w-0 items-baseline gap-3 xl:flex">
            <span className="whitespace-nowrap font-serif text-2xl font-medium leading-none">
              {seccion(pathname)}
            </span>
            {actual && (
              <span
                data-selector-esp
                className="hidden truncate text-sm text-muted-foreground 2xl:inline"
              >
                {actual.short ?? actual.name}
              </span>
            )}
          </p>
        )}

        <div className={`flex min-w-0 items-center gap-2.5 ${enEnsayo ? "" : "xl:hidden"}`}>
          <Insignias />
          <MenuMovil />
        </div>

        {!enEnsayo && (
          <div className="hidden items-center gap-2.5 xl:flex">
            <BotonRecordatorio />
            <Pildoras />
            <Link
              to="/ensayo"
              onClick={guardia}
              className="flex h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-border bg-card px-3.5 text-sm font-semibold transition-colors hover:border-foreground/40"
            >
              <Timer className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              Hacer un ensayo
            </Link>
            <Link
              to="/practicar"
              onClick={guardia}
              className="flex h-9 items-center gap-2 whitespace-nowrap rounded-lg bg-highlight px-4 text-sm font-bold text-highlight-foreground transition-colors hover:bg-highlight/90"
            >
              <Target className="h-4 w-4" aria-hidden="true" />
              Practicar ahora
            </Link>
            <MenuMas />
          </div>
        )}
      </div>
    </header>
  );
}

const CLAVE_LATERAL = "krentia.lateral.v1";

function BarraLateral({ pathname }: { pathname: string }) {
  const guardia = useGuardia();
  // El script del <head> ya dejó puesto data-lat antes de pintar; aquí solo se lee y se alterna.
  const [min, setMin] = useState(false);
  useEffect(() => setMin(document.documentElement.getAttribute("data-lat") === "min"), []);
  const alternar = () => {
    const siguiente = !min;
    setMin(siguiente);
    if (siguiente) document.documentElement.setAttribute("data-lat", "min");
    else document.documentElement.removeAttribute("data-lat");
    try {
      if (siguiente) localStorage.setItem(CLAVE_LATERAL, "min");
      else localStorage.removeItem(CLAVE_LATERAL);
    } catch {
      /* sin almacenamiento: queda contraído solo mientras dure la visita */
    }
  };
  return (
    <aside className="sticky top-0 hidden h-screen flex-col overflow-y-auto overflow-x-hidden border-r border-border bg-card xl:flex">
      <Link
        to="/"
        className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-5 lat-min:justify-center lat-min:px-0"
        aria-label="KRENTIA, inicio"
      >
        <Logo size={36} className="shrink-0" />
        <span className="font-display text-lg font-extrabold tracking-[0.08em] lat-min:hidden">
          KRENTIA
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-6 p-4">
        <SelectorLateral />

        <nav aria-label="Navegación principal" className="flex flex-1 flex-col gap-1">
          {PRINCIPALES.map(({ to, label, icon: Icon }) => {
            const on = activa(pathname, to);
            return (
              <Link
                key={to}
                to={to}
                onClick={guardia}
                aria-current={on ? "page" : undefined}
                title={min ? label : undefined}
                className={`flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors lat-min:justify-center lat-min:px-0 ${
                  on
                    ? "bg-primary-soft text-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 ${on ? "text-highlight" : ""}`}
                  aria-hidden="true"
                />
                <span className="lat-min:hidden">{label}</span>
              </Link>
            );
          })}
        </nav>

        <nav aria-label="Cuenta" className="flex flex-col gap-1 border-t border-border pt-4">
          {SECUNDARIAS.map(({ to, label, icon: Icon }) => {
            const on = activa(pathname, to);
            return (
              <Link
                key={to}
                to={to}
                onClick={guardia}
                aria-current={on ? "page" : undefined}
                title={min ? label : undefined}
                className={`flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors lat-min:justify-center lat-min:px-0 ${
                  on
                    ? "bg-primary-soft text-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 ${on ? "text-highlight" : ""}`}
                  aria-hidden="true"
                />
                <span className="lat-min:hidden">{label}</span>
              </Link>
            );
          })}
        </nav>

        <RachaLateral />

        <button
          type="button"
          onClick={alternar}
          aria-expanded={!min}
          aria-label={min ? "Expandir menú lateral" : "Contraer menú lateral"}
          title={min ? "Expandir menú" : undefined}
          className="flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lat-min:justify-center lat-min:px-0"
        >
          {min ? (
            <PanelLeftOpen className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
          ) : (
            <PanelLeftClose className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
          )}
          <span className="lat-min:hidden">Contraer menú</span>
        </button>
      </div>
    </aside>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // En ensayos solo queda la pregunta: sin menú lateral, barra inferior ni pie de página.
  const rindiendo = useEnExamen();
  const enEnsayo = pathname.startsWith("/ensayo") && rindiendo;
  const enPractica = pathname.startsWith("/practicar");
  const guardia = useGuardia();
  const sinEleccion = useSinEleccion();
  // Sin especialidad elegida, las páginas que dependen de ella no se abren.
  const bloqueada = sinEleccion && RUTAS_CON_ESPECIALIDAD.some((r) => pathname.startsWith(r));

  return (
    <div
      className={`min-h-screen bg-background text-foreground ${
        enEnsayo ? "" : "rejilla-lateral xl:grid xl:grid-cols-[var(--lateral)_minmax(0,1fr)]"
      }`}
    >
      {!enEnsayo && <BarraLateral pathname={pathname} />}

      <div className="flex min-h-screen min-w-0 flex-col">
        <BarraSuperior pathname={pathname} enEnsayo={enEnsayo} />

        <main
          className={`mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 ${
            enEnsayo || enPractica ? "md:py-6" : "md:py-10"
          } ${enEnsayo ? "" : "pb-28 xl:pb-10"}`}
        >
          {bloqueada ? <EligeEspecialidad /> : children}
        </main>

        {!enEnsayo && !enPractica && (
          <footer className="border-t border-border">
            <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 pb-28 pt-6 text-sm text-muted-foreground sm:px-6 xl:flex-row xl:items-center xl:justify-between xl:pb-6">
              <p className="max-w-[60ch] leading-6">
                Material de estudio, ejercicios y ensayos para preparar la Evaluación de
                Conocimientos Específicos y Pedagógicos. Plataforma independiente del Ministerio de
                Educación.
              </p>
              <p className="flex items-center gap-4 text-xs">
                <Link to="/datos" className="font-semibold underline underline-offset-4">
                  Mis datos
                </Link>
                <span>© {new Date().getFullYear()} KRENTIA</span>
              </p>
            </div>
          </footer>
        )}
      </div>

      <RegistroGlobal />
      <AvisoEleccion />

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
                    onClick={guardia}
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
