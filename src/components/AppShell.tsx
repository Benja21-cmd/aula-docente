import { Link, useRouterState } from "@tanstack/react-router";
import type { MouseEvent } from "react";
import {
  ClipboardCheck,
  BookOpen,
  CalendarDays,
  GraduationCap,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Share2,
  Moon,
  Newspaper,
  Settings2,
  Sun,
  UserRound,
  MoreHorizontal,
  Pencil,
  Timer,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { BotonCompartir } from "@/components/Compartir";
import { Llama } from "@/components/Llama";
import { contexto, vistaPagina } from "@/lib/analitica";
import { Logo, LogoCompleto } from "@/components/Logo";
import { EncuestaEcep } from "@/components/EncuestaEcep";
import { MensajeEcep } from "@/components/MensajeEcep";
import { RegistroGlobal } from "@/components/Registro";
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
import { IconoWhatsApp } from "@/components/Compartir";
import { compartirDesdeCelular, compartirPorWhatsApp } from "@/lib/compartirSitio";
import { useEspecialidadElegida, useSinEleccion } from "@/lib/especialidad";
import { useEnExamen } from "@/lib/modoExamen";
import { nivelDe, rachaDias, useProgreso } from "@/lib/progress";
import { useTema } from "@/lib/tema";
import { abrirRegistro, diasHasta, useRegistro, useRegistroActivo } from "@/lib/registro";

const PRINCIPALES = [
  { to: "/" as const, label: "Resumen", icon: LayoutDashboard },
  { to: "/biblioteca" as const, label: "Estudiar", icon: BookOpen },
  { to: "/practicar" as const, label: "Practicar", icon: Pencil },
  { to: "/ensayo" as const, label: "Ensayo", icon: Timer },
  { to: "/progreso" as const, label: "Progreso", icon: TrendingUp },
];

/** Solo en la barra lateral del computador: la barra inferior del celular queda con las cinco principales. */
const LATERALES = [...PRINCIPALES, { to: "/news" as const, label: "Dp news", icon: Newspaper }];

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

/** Llama y puntos siempre a la vista en la barra superior de pantallas chicas (ya no van dentro del menú). */
function Insignias() {
  const { racha, xp, nivel, listo } = useLogros();
  const guardia = useGuardia();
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
      <span className="flex items-center gap-1 text-foreground">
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
      className="group flex items-center overflow-hidden rounded-xl border border-border px-3.5 py-2.5 transition-colors hover:border-foreground/40 hover:bg-accent lat-min:border-transparent lat-min:px-px"
    >
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-highlight-soft text-highlight"
      >
        <GraduationCap className="h-[22px] w-[22px]" />
      </span>
      <span className="lat-txt min-w-0 flex-1">
        {/* Ancho fijo: el texto no se re-acomoda (ni cambia de alto) mientras el menú se abre o se cierra. */}
        <span className="block w-[9.5rem] whitespace-normal">
          <span className="block text-sm text-muted-foreground">
            {actual ? "Estás preparando" : "Sin especialidad"}
          </span>
          <span className="line-clamp-2 text-base font-semibold leading-snug">
            {actual ? (actual.short ?? actual.name) : "Elige la tuya"}
          </span>
        </span>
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
  if (pathname.startsWith("/news")) return "Dp news";
  if (pathname.startsWith("/datos")) return "Mis datos";
  if (pathname.startsWith("/especialidades")) return "Elegir especialidad";
  return "DeProfe!";
}

/**
 * Abre el registro cuando el menú de donde se tocó ya terminó de cerrarse: si los dos están a la vez,
 * pelean por el foco y el bloqueo del scroll, y la pantalla se mueve.
 */
function abrirDespues(origen: string, ms: number) {
  window.setTimeout(() => abrirRegistro(origen), ms);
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
  const Icono = registro && dias !== null ? CalendarDays : ClipboardCheck;
  return (
    <button
      type="button"
      onClick={() => (sinEleccion ? avisarEleccion() : abrirRegistro("barra"))}
      aria-label={registro ? `Tu recordatorio: ${texto}` : "Avísame de mi prueba por WhatsApp"}
      title={registro ? texto : "Avísame de mi prueba"}
      className={`relative flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg border text-sm font-semibold transition-colors ${
        registro
          ? "border-transparent bg-sun px-3 text-sun-ink hover:bg-sun/70"
          : "w-10 border-border bg-card text-foreground hover:border-highlight hover:bg-highlight-soft"
      }`}
    >
      <Icono className={registro ? "h-5 w-5" : "aviso-prueba h-6 w-6"} aria-hidden="true" />
      {registro && <span>{texto}</span>}
      {!registro && (
        <span aria-hidden="true" className="absolute -right-1 -top-1 flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full rounded-full bg-highlight opacity-70 motion-safe:animate-ping" />
          <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-card bg-highlight" />
        </span>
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
          <Link to="/ensayo" onClick={guardia}>
            Hacer un ensayo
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
              onSelect={() => (sinEleccion ? avisarEleccion() : abrirDespues("menu", 150))}
            >
              Recordatorio de mi prueba
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Modo claro/oscuro en el encabezado del teléfono. */
function TemaMovil({ chico = false }: { chico?: boolean }) {
  const { oscuro, alternar } = useTema();
  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={oscuro ? "Activar modo claro" : "Activar modo oscuro"}
      className={`flex items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-foreground/40 ${chico ? "h-9 w-9" : "h-10 w-10"}`}
    >
      {oscuro ? (
        <Sun className={chico ? "h-4 w-4" : "h-5 w-5"} aria-hidden="true" />
      ) : (
        <Moon className={chico ? "h-4 w-4" : "h-5 w-5"} aria-hidden="true" />
      )}
    </button>
  );
}

/** Celda "Más" de la barra inferior del teléfono: abre hacia arriba especialidad y accesos que no caben. */
function MasMovil() {
  const actual = useActual();
  const activo = useRegistroActivo();
  const guardia = useGuardia();
  const sinEleccion = useSinEleccion();
  const { registro } = useRegistro();
  const dias = registro ? diasHasta(registro.fechaPrueba) : null;
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const [abierto, setAbierto] = useState(false);
  const enMas = ["/progreso", "/temario", "/datos"].some((r) => pathname.startsWith(r));
  const [copiado, setCopiado] = useState(false);
  useEffect(() => setAbierto(false), [pathname]);
  useEffect(() => {
    if (!abierto) return;
    const alTecla = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", alTecla);
    return () => window.removeEventListener("keydown", alTecla);
  }, [abierto]);
  useEffect(() => {
    if (!copiado) return;
    const t = setTimeout(() => setCopiado(false), 2000);
    return () => clearTimeout(t);
  }, [copiado]);
  const enlace =
    "flex min-h-12 items-center rounded-xl px-3 text-base font-semibold text-foreground transition-colors hover:bg-accent";
  return (
    <li>
      <button
        type="button"
        aria-label="Más opciones"
        aria-expanded={abierto}
        onClick={() => setAbierto((v) => !v)}
        className={`relative flex w-full flex-col items-center gap-0.5 rounded-full px-1 py-2 text-[11px] font-semibold transition-colors ${
          abierto || enMas
            ? "bg-highlight-soft text-highlight"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <MoreHorizontal className="h-5 w-5" aria-hidden="true" />
        Más
        {activo && !registro && (
          <span
            aria-hidden="true"
            className="absolute right-3 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-highlight"
          />
        )}
      </button>
      <div
        aria-hidden="true"
        onClick={() => setAbierto(false)}
        className={`pointer-events-auto fixed inset-0 z-50 bg-black/50 transition-opacity duration-150 ${
          abierto ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        role="dialog"
        aria-label="Más opciones"
        inert={!abierto}
        className={`pointer-events-auto fixed inset-x-0 bottom-0 z-50 flex max-h-[85vh] flex-col gap-5 overflow-y-auto overscroll-contain rounded-t-3xl border-t bg-background p-6 pb-8 shadow-lg transition-[transform,visibility] duration-200 ease-out ${
          abierto ? "translate-y-0" : "invisible translate-y-full"
        }`}
      >
        <div className="flex items-center justify-center">
          <LogoCompleto alto={46} className="shrink-0" />
        </div>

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
        </Link>

        <nav aria-label="Más opciones" className="-mx-1 flex flex-col">
          <Link to="/progreso" onClick={guardia} className={enlace}>
            Ver mi progreso
          </Link>
          <Link to="/temario" onClick={guardia} className={enlace}>
            Mapa de la prueba
          </Link>
          <Link to="/datos" onClick={guardia} className={enlace}>
            Mis datos
          </Link>
          <button
            type="button"
            onClick={compartirPorWhatsApp}
            className={`${enlace} justify-between text-left`}
          >
            <span className="flex items-center gap-2.5">
              <IconoWhatsApp className="h-4 w-4" />
              Compartir por WhatsApp
            </span>
          </button>
          <button
            type="button"
            onClick={() =>
              void compartirDesdeCelular().then((r) => r === "copiado" && setCopiado(true))
            }
            className={`${enlace} justify-between text-left`}
          >
            <span className="flex items-center gap-2.5">
              <Share2 className="h-4 w-4" aria-hidden="true" />
              {copiado ? "¡Enlace copiado!" : "Otras apps o copiar enlace"}
            </span>
          </button>
          {activo && (
            <button
              type="button"
              onClick={() => {
                setAbierto(false);
                if (sinEleccion) avisarEleccion();
                else abrirDespues("menu", 350);
              }}
              className={`${enlace} justify-between text-left`}
            >
              <span className="flex items-center gap-2.5">
                <ClipboardCheck
                  className={`h-4 w-4 ${registro ? "" : "aviso-prueba"}`}
                  aria-hidden="true"
                />
                Recordatorio de mi prueba
              </span>
              {registro && dias !== null && (
                <span className="text-sm font-bold text-flame">
                  {dias === 0 ? "Hoy" : `${dias} d`}
                </span>
              )}
            </button>
          )}
        </nav>
      </div>
    </li>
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
          enEnsayo ? "max-w-6xl" : "max-w-6xl xl:max-w-none xl:px-10 xl:lat-min:px-12"
        }`}
      >
        <Link
          to="/"
          className={`flex min-w-0 items-center ${enEnsayo ? "" : "xl:hidden"}`}
          aria-label="DeProfe!, inicio"
        >
          <LogoCompleto alto={32} className="shrink-0" />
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

        <div
          className={`flex min-w-0 items-center gap-2.5 ${enEnsayo ? "md:hidden" : "xl:hidden"}`}
        >
          <Insignias />
          <TemaMovil />
        </div>

        {/* En un ensayo, en computador, la barra conserva el formato de escritorio (sin el menú de celular). */}
        {enEnsayo && (
          <div className="hidden items-center gap-2.5 md:flex">
            <Pildoras />
            <TemaMovil chico />
            <MenuMas />
          </div>
        )}

        {!enEnsayo && (
          <div className="hidden items-center gap-2.5 xl:flex">
            <BotonRecordatorio />
            <BotonCompartir />
            <Pildoras />
            <Link
              to="/practicar"
              onClick={guardia}
              className="flex h-9 items-center gap-2 whitespace-nowrap rounded-lg bg-highlight px-4 text-sm font-bold text-highlight-foreground transition-colors hover:bg-highlight/90"
            >
              <Pencil className="h-4 w-4" aria-hidden="true" />
              Practicar ahora
            </Link>
            <MenuMas />
          </div>
        )}
      </div>
    </header>
  );
}

const CLAVE_LATERAL = "deprofe.lateral.v1";

function BarraLateral({ pathname }: { pathname: string }) {
  const guardia = useGuardia();
  const { oscuro, alternar: alternarTema } = useTema();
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
    <aside className="sticky top-0 hidden h-screen flex-col overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-r border-border bg-card xl:flex">
      <Link
        to="/"
        className="lat-cabecera relative flex h-[4.25rem] shrink-0 items-center justify-center border-b border-transparent px-5 lat-min:h-16 lat-min:border-border"
        aria-label="DeProfe!, inicio"
      >
        <LogoCompleto alto={38} className="lat-logo-completo shrink-0" />
        <Logo
          size={36}
          className="lat-logo-simbolo absolute left-[1.3rem] top-1/2 -translate-y-1/2"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-3">
        <SelectorLateral />

        <nav aria-label="Navegación principal" className="flex flex-1 flex-col gap-0.5">
          {LATERALES.map(({ to, label, icon: Icon }) => {
            const on = activa(pathname, to);
            return (
              <Link
                key={to}
                to={to}
                onClick={guardia}
                aria-current={on ? "page" : undefined}
                title={min ? label : undefined}
                className={`flex items-center whitespace-nowrap rounded-lg px-3 py-2.5 text-[0.95rem] font-semibold transition-colors ${
                  on
                    ? "bg-primary-soft text-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <Icon
                  className={`h-5 w-5 shrink-0 ${on ? "text-highlight" : ""}`}
                  aria-hidden="true"
                />
                <span className="lat-txt">{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-col gap-0.5 border-t border-border pt-3">
          <nav aria-label="Cuenta" className="flex flex-col gap-1">
            {SECUNDARIAS.map(({ to, label, icon: Icon }) => {
              const on = activa(pathname, to);
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={guardia}
                  aria-current={on ? "page" : undefined}
                  title={min ? label : undefined}
                  className={`flex items-center whitespace-nowrap rounded-lg px-3 py-2.5 text-[0.95rem] font-semibold transition-colors ${
                    on
                      ? "bg-primary-soft text-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 shrink-0 ${on ? "text-highlight" : ""}`}
                    aria-hidden="true"
                  />
                  <span className="lat-txt">{label}</span>
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={alternarTema}
            title={min ? (oscuro ? "Modo claro" : "Modo oscuro") : undefined}
            className="flex items-center whitespace-nowrap rounded-lg px-3 py-2.5 text-[0.95rem] font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            {oscuro ? (
              <Sun className="h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <Moon className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}
            <span className="lat-txt">{oscuro ? "Modo claro" : "Modo oscuro"}</span>
          </button>

          <button
            type="button"
            onClick={alternar}
            aria-expanded={!min}
            aria-label={min ? "Expandir menú lateral" : "Contraer menú lateral"}
            title={min ? "Expandir menú" : undefined}
            className="flex items-center whitespace-nowrap rounded-lg px-3 py-2.5 text-[0.95rem] font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            {min ? (
              <PanelLeftOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}
            <span className="lat-txt">Contraer menú</span>
          </button>
        </div>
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
  const espActual = useActual();
  useEffect(() => contexto({ esp: espActual?.id ?? null }), [espActual?.id]);
  useEffect(() => vistaPagina(pathname), [pathname]);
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
          className={`ancho-contenido mx-auto w-full flex-1 px-4 py-6 sm:px-6 xl:px-10 xl:lat-min:px-12 ${
            enEnsayo || enPractica ? "md:py-6" : "md:py-10"
          } ${enEnsayo ? "" : "pb-28 xl:pb-10"}`}
        >
          {bloqueada ? <EligeEspecialidad /> : children}
        </main>

        {!enEnsayo && !enPractica && (
          <footer className="border-t border-border bg-card/60">
            <div className="ancho-contenido mx-auto flex flex-col gap-5 px-4 pb-28 pt-8 sm:px-6 xl:flex-row xl:items-center xl:justify-between xl:gap-12 xl:px-10 xl:pb-8 xl:lat-min:px-12">
              <div className="flex max-w-[74ch] flex-col gap-3">
                <LogoCompleto alto={30} className="shrink-0" />
                <p className="text-[0.95rem] leading-7 text-foreground/75">
                  Material de estudio, ejercicios y ensayos para preparar la Evaluación de
                  Conocimientos Específicos y Pedagógicos. Plataforma independiente del Ministerio
                  de Educación.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm xl:flex-col xl:items-end xl:gap-2">
                <Link
                  to="/datos"
                  className="font-semibold text-foreground underline decoration-2 underline-offset-4"
                >
                  Mis datos
                </Link>
                <span className="text-foreground/65">© {new Date().getFullYear()} DeProfe!</span>
              </div>
            </div>
          </footer>
        )}
      </div>

      <RegistroGlobal />
      <MensajeEcep />
      <EncuestaEcep />
      <AvisoEleccion />

      {!enEnsayo && (
        <nav
          aria-label="Navegación inferior"
          className="pointer-events-none fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-4 xl:hidden"
        >
          <ul className="pointer-events-auto grid w-full max-w-md grid-cols-5 gap-1 rounded-full border border-border/70 bg-card p-1.5 shadow-[0_4px_14px_-4px_rgb(15_30_80/0.25)]">
            {PRINCIPALES.filter((p) => p.to !== "/progreso").map(({ to, label, icon: Icon }) => {
              const on = activa(pathname, to);
              return (
                <li key={to}>
                  <Link
                    to={to}
                    onClick={guardia}
                    className={`flex flex-col items-center gap-0.5 rounded-full px-1 py-2 text-[11px] font-semibold transition-colors ${
                      on
                        ? "bg-highlight-soft text-highlight"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    aria-current={on ? "page" : undefined}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              );
            })}
            <MasMovil />
          </ul>
        </nav>
      )}
    </div>
  );
}
