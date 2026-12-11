import {
  ArrowLeft,
  Bell,
  CalendarDays,
  Check,
  Gift,
  Loader2,
  MessageCircle,
  School,
  Search,
} from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useEspecialidadActiva } from "@/lib/especialidad";
import {
  buscar,
  cargarDirectorio,
  rbdConDigito,
  type Directorio,
  type Establecimiento,
} from "@/lib/establecimientos";
import {
  abrirRegistro,
  borrarRegistro,
  celularValido,
  cerrarRegistro,
  descartarInvitacion,
  diasHasta,
  enviarBaja,
  formatoCelular,
  hoyLocal,
  invitar,
  nombreValido,
  useRegistroActivo,
  registrar,
  reintentarEnvio,
  useRegistro,
  useRegistroAbierto,
  whatsappInternacional,
  digitosCelular,
  type Registro,
} from "@/lib/registro";
import { useSinEleccion } from "@/lib/especialidad";
import { useProgreso } from "@/lib/progress";
import { reintentarReportes } from "@/lib/reportes";
import { ColegioBuscador } from "@/components/ColegioBuscador";
import { boton, botonSuave, campo } from "@/components/estilosRegistro";

const fechaLarga = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("es-CL", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

/** Ventana que en el celular sube desde abajo (como una hoja) y en pantallas grandes va al centro. */
const HOJA =
  "max-h-[92dvh] gap-0 overflow-y-auto border-0 bg-card p-0 shadow-none max-sm:bottom-0 max-sm:left-0 max-sm:top-auto max-sm:max-w-none max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-t-3xl max-sm:data-[state=open]:slide-in-from-bottom-full max-sm:data-[state=open]:zoom-in-100 max-sm:data-[state=closed]:slide-out-to-bottom-full max-sm:data-[state=closed]:zoom-out-100 sm:rounded-3xl";

/** Aviso del beneficio por dejar los datos. */
export function OfertaDescuento({ className = "" }: { className?: string }) {
  return (
    <p
      className={`flex items-start gap-2.5 rounded-xl bg-highlight-soft px-3.5 py-3 text-sm font-semibold leading-5 ${className}`}
    >
      <Gift className="mt-0.5 h-4 w-4 shrink-0 text-highlight" aria-hidden="true" />
      Completa estos datos y recibe un descuento especial en tu plan mensual o anual.
    </p>
  );
}

/** Montada una vez en la app: reintenta envíos pendientes y contiene el formulario. */
export function RegistroGlobal() {
  const abierto = useRegistroAbierto();
  const activo = useRegistroActivo();
  useEffect(() => {
    void reintentarEnvio();
    void reintentarReportes();
  }, []);
  if (!activo) return null;
  return (
    <Dialog open={abierto !== null} onOpenChange={(o) => !o && cerrarRegistro()}>
      <DialogContent
        // El foco no salta al campo de fecha: en el celular abría el selector y el teclado de golpe
        // y la pantalla se movía.
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          (e.currentTarget as HTMLElement).focus({ preventScroll: true });
        }}
        className={HOJA}
      >
        {abierto && <Contenido origen={abierto.origen} />}
      </DialogContent>
    </Dialog>
  );
}

type Vista = "form" | "listo" | "datos";

function Contenido({ origen }: { origen: string }) {
  const { registro } = useRegistro();
  const [vista, setVista] = useState<Vista>(registro ? "datos" : "form");
  const [editando, setEditando] = useState(false);
  const titulo =
    vista === "listo" ? "Listo" : vista === "datos" ? "Tu recordatorio" : "Avísame de mi prueba";

  return (
    <div className="p-5 sm:p-7">
      <DialogTitle className="sr-only">{titulo}</DialogTitle>
      <DialogDescription className="sr-only">
        Recibe un mensaje de WhatsApp antes y después de tu prueba.
      </DialogDescription>
      {vista === "form" && <OfertaDescuento className="mb-4" />}
      {vista === "form" && (
        <Formulario
          origen={origen}
          inicial={editando ? registro : null}
          alTerminar={() => setVista("listo")}
        />
      )}
      {vista === "listo" && registro && <Listo r={registro} />}
      {vista === "datos" && registro && (
        <Datos
          r={registro}
          alEditar={() => {
            setEditando(true);
            setVista("form");
          }}
        />
      )}
    </div>
  );
}

function Pasos({ paso }: { paso: number }) {
  return (
    <div className="flex items-center gap-3" aria-label={`Paso ${paso} de 3`}>
      <div className="flex flex-1 gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={`h-1.5 flex-1 rounded-full transition-colors ${n <= paso ? "bg-highlight" : "bg-muted"}`}
          />
        ))}
      </div>
      <span className="text-xs font-semibold tabular-nums text-muted-foreground">{paso} de 3</span>
    </div>
  );
}

function Encabezado({
  titulo,
  texto,
  icono,
}: {
  titulo: string;
  texto: ReactNode;
  icono: ReactNode;
}) {
  return (
    <div className="mt-5 flex items-start gap-3.5">
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky text-sky-ink"
      >
        {icono}
      </span>
      <div>
        <h2 className="font-serif text-2xl font-medium leading-tight">{titulo}</h2>
        <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{texto}</p>
      </div>
    </div>
  );
}

function Formulario({
  origen,
  inicial,
  alTerminar,
}: {
  origen: string;
  inicial: Registro | null;
  alTerminar: () => void;
}) {
  const especialidad = useEspecialidadActiva();
  const [paso, setPaso] = useState<1 | 2 | 3>(1);
  const [fecha, setFecha] = useState(inicial?.fechaPrueba ?? "");
  const [colegio, setColegio] = useState<Establecimiento | null>(
    inicial?.rbd
      ? {
          rbd: inicial.rbd,
          dv: inicial.rbdDigito,
          nombre: inicial.colegio,
          comuna: inicial.comuna,
          region: inicial.region,
          dependencia: inicial.dependencia,
        }
      : null,
  );
  const [manual, setManual] = useState(inicial && !inicial.rbd ? inicial.colegio : "");
  const [nombre, setNombre] = useState(inicial?.nombre ?? "");
  const [celular, setCelular] = useState(inicial ? formatoCelular(inicial.whatsapp) : "");
  const [acepto, setAcepto] = useState(false);
  const [trampa, setTrampa] = useState("");
  const [enviando, setEnviando] = useState(false);
  const hoy = hoyLocal();

  const puedeEnviar = nombreValido(nombre) && celularValido(celular) && acepto && !enviando;

  async function enviar() {
    if (!puedeEnviar) return;
    setEnviando(true);
    // Un robot rellena el campo escondido: se simula el éxito sin guardar nada.
    if (trampa) {
      alTerminar();
      return;
    }
    await registrar({
      v: 1,
      nombre: nombre.trim(),
      whatsapp: whatsappInternacional(celular),
      rbd: colegio?.rbd ?? null,
      rbdDigito: colegio?.dv ?? "",
      colegio: colegio?.nombre ?? manual.trim(),
      comuna: colegio?.comuna ?? "",
      region: colegio?.region ?? "",
      dependencia: colegio?.dependencia ?? "",
      fechaPrueba: fecha,
      especialidad,
      origen,
      creado: new Date().toISOString(),
    });
    alTerminar();
  }

  return (
    <div>
      <div className="flex items-center gap-3">
        {paso > 1 && (
          <button
            type="button"
            onClick={() => setPaso((p) => (p === 3 ? 2 : 1))}
            aria-label="Paso anterior"
            className="-ml-1 flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <div className="flex-1 pr-8">
          <Pasos paso={paso} />
        </div>
      </div>

      {paso === 1 && (
        <div>
          <Encabezado
            icono={<CalendarDays className="h-5 w-5" />}
            titulo="¿Cuándo rindes la prueba?"
            texto="Te escribimos por WhatsApp el día antes con un repaso corto, y pasada la prueba para saber cómo te fue. Nada más."
          />
          <label className="mt-6 block text-sm font-semibold" htmlFor="rg-fecha">
            Fecha de tu prueba
          </label>
          <input
            id="rg-fecha"
            type="date"
            min={hoy}
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            className={`${campo} mt-2`}
          />
          <div className="mt-6 flex flex-col gap-2 sm:flex-row-reverse">
            <button type="button" className={boton} disabled={!fecha} onClick={() => setPaso(2)}>
              Continuar
            </button>
            <button
              type="button"
              className={botonSuave}
              onClick={() => {
                setFecha("");
                setPaso(2);
              }}
            >
              Aún no sé la fecha
            </button>
          </div>
        </div>
      )}

      {paso === 2 && (
        <PasoColegio
          colegio={colegio}
          setColegio={setColegio}
          manual={manual}
          setManual={setManual}
          alSeguir={() => setPaso(3)}
        />
      )}

      {paso === 3 && (
        <div>
          <Encabezado
            icono={<MessageCircle className="h-5 w-5" />}
            titulo="¿A qué número te escribimos?"
            texto="Solo usamos tu nombre y tu WhatsApp para estos mensajes. No los compartimos con nadie."
          />
          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-semibold" htmlFor="rg-nombre">
                Tu nombre
              </label>
              <input
                id="rg-nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                autoComplete="given-name"
                maxLength={60}
                placeholder="Como te llaman en el colegio"
                className={`${campo} mt-2`}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold" htmlFor="rg-wsp">
                WhatsApp
              </label>
              <div className="mt-2 flex">
                <span className="flex h-11 items-center rounded-l-xl border border-r-0 border-input bg-muted px-3 text-sm font-semibold text-muted-foreground">
                  +56
                </span>
                <input
                  id="rg-wsp"
                  value={celular}
                  onChange={(e) => setCelular(formatoCelular(e.target.value))}
                  inputMode="tel"
                  autoComplete="tel-national"
                  placeholder="9 1234 5678"
                  aria-invalid={digitosCelular(celular).length >= 9 && !celularValido(celular)}
                  className={`${campo} rounded-l-none`}
                />
              </div>
              {digitosCelular(celular).length >= 9 && !celularValido(celular) && (
                <p className="mt-1.5 text-xs text-destructive">
                  Los celulares chilenos parten con 9.
                </p>
              )}
            </div>
            {/* Campo escondido para detectar robots. */}
            <input
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={trampa}
              onChange={(e) => setTrampa(e.target.value)}
              name="sitio"
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />
            <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-muted/60 p-3.5 text-sm leading-5">
              <input
                type="checkbox"
                checked={acepto}
                onChange={(e) => setAcepto(e.target.checked)}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--highlight)]"
              />
              <span>
                Acepto que KRENTIA me escriba por WhatsApp sobre mi prueba (máximo 3 mensajes).
                Puedo pedir que me borren cuando quiera.
              </span>
            </label>
          </div>
          <button
            type="button"
            className={`${boton} mt-6 w-full`}
            disabled={!puedeEnviar}
            onClick={() => void enviar()}
          >
            {enviando && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            Avísame
          </button>
        </div>
      )}
    </div>
  );
}

function PasoColegio({
  colegio,
  setColegio,
  manual,
  setManual,
  alSeguir,
}: {
  colegio: Establecimiento | null;
  setColegio: (e: Establecimiento | null) => void;
  manual: string;
  setManual: (t: string) => void;
  alSeguir: () => void;
}) {
  const manualOk = manual.trim().length >= 3;
  return (
    <div>
      <Encabezado
        icono={<School className="h-5 w-5" />}
        titulo="¿En qué colegio trabajas?"
        texto="Así sabemos desde dónde nos usan y mejoramos las preguntas para tu realidad."
      />
      <div className="mt-6">
        <ColegioBuscador
          colegio={colegio}
          setColegio={setColegio}
          manual={manual}
          setManual={setManual}
        />
      </div>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row-reverse">
        <button type="button" className={boton} disabled={!colegio && !manualOk} onClick={alSeguir}>
          Continuar
        </button>
        <button
          type="button"
          className={botonSuave}
          onClick={() => {
            setColegio(null);
            setManual("");
            alSeguir();
          }}
        >
          Omitir este paso
        </button>
      </div>
    </div>
  );
}

function Listo({ r }: { r: Registro }) {
  const dias = diasHasta(r.fechaPrueba);
  return (
    <div className="py-4 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-mint text-success">
        <Check className="h-7 w-7" aria-hidden="true" />
      </span>
      <h2 className="mt-5 font-serif text-3xl font-medium">Listo, {r.nombre}.</h2>
      <p className="mx-auto mt-2 max-w-[34ch] text-sm leading-6 text-muted-foreground">
        {r.fechaPrueba && dias !== null
          ? `Te escribimos al +56 ${formatoCelular(r.whatsapp)} el día antes de tu prueba, el ${fechaLarga(r.fechaPrueba)}.`
          : `Te escribimos al +56 ${formatoCelular(r.whatsapp)} cuando se acerque tu prueba.`}
      </p>
      <button type="button" className={`${boton} mt-6 w-full`} onClick={cerrarRegistro}>
        Seguir estudiando
      </button>
    </div>
  );
}

function Datos({ r, alEditar }: { r: Registro; alEditar: () => void }) {
  const [confirmar, setConfirmar] = useState(false);
  const dias = diasHasta(r.fechaPrueba);
  const filas: [string, string][] = [
    ["Nombre", r.nombre],
    ["WhatsApp", `+56 ${formatoCelular(r.whatsapp)}`],
    [
      "Colegio",
      r.colegio ? `${r.colegio}${r.rbd ? ` · RBD ${r.rbd}-${r.rbdDigito}` : ""}` : "Sin indicar",
    ],
    ["Tu prueba", r.fechaPrueba ? fechaLarga(r.fechaPrueba) : "Fecha por confirmar"],
  ];
  return (
    <div>
      <Encabezado
        icono={<Bell className="h-5 w-5" />}
        titulo="Tu recordatorio está activo"
        texto={
          dias !== null
            ? dias === 0
              ? "Tu prueba es hoy. ¡Mucho éxito!"
              : `Faltan ${dias} ${dias === 1 ? "día" : "días"} para tu prueba.`
            : "Te escribiremos cuando se acerque tu prueba."
        }
      />
      <dl className="mt-6 divide-y divide-border rounded-2xl border border-border">
        {filas.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:gap-4">
            <dt className="text-xs font-semibold text-muted-foreground sm:w-24 sm:pt-0.5">{k}</dt>
            <dd className="text-sm font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      {confirmar ? (
        <div className="mt-5 rounded-2xl bg-rose p-4">
          <p className="text-sm leading-6 text-rose-ink">
            Vamos a borrar tus datos de este dispositivo y avisar que no te escribamos.
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              className={botonSuave}
              onClick={async () => {
                await enviarBaja(r);
                borrarRegistro();
                cerrarRegistro();
              }}
            >
              Sí, borrar
            </button>
            <button type="button" className={botonSuave} onClick={() => setConfirmar(false)}>
              Cancelar
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-5 flex flex-col gap-2 sm:flex-row-reverse">
          <button type="button" className={boton} onClick={alEditar}>
            Cambiar mis datos
          </button>
          <button type="button" className={botonSuave} onClick={() => setConfirmar(true)}>
            Borrar mis datos
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Invitación discreta a registrarse. Aparece solo cuando ya hubo estudio (no en la primera visita),
 * y si la persona dice "ahora no" no vuelve a aparecer en dos semanas.
 */
export function InvitacionRegistro({
  origen,
  exigirProgreso = true,
}: {
  origen: string;
  exigirProgreso?: boolean;
}) {
  const e = useRegistro();
  const p = useProgreso();
  const activo = useRegistroActivo();
  const [listo, setListo] = useState(false);
  useEffect(() => setListo(true), []);
  if (!activo || !listo) return null;
  if (exigirProgreso && p.xp === 0) return null;
  if (!invitar(e, hoyLocal())) return null;
  return (
    <section
      aria-label="Recordatorio de tu prueba"
      className="flex flex-col gap-4 rounded-2xl bg-highlight-soft p-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-card text-highlight"
        >
          <Bell className="campana h-5 w-5" />
        </span>
        <div>
          <h2 className="font-serif text-xl font-medium leading-tight">
            Cuéntanos cómo te va en la prueba
          </h2>
          <p className="mt-1 max-w-[52ch] text-sm leading-6 text-foreground/75">
            Déjanos tus datos y el día que rindes y recibe un descuento especial en tu plan mensual
            o anual. Te escribimos para saber cómo te fue y mejorar la plataforma.
          </p>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button type="button" className={boton} onClick={() => abrirRegistro(origen)}>
          Dejar mis datos
        </button>
        <button
          type="button"
          className="inline-flex h-11 items-center rounded-xl px-3 text-sm font-semibold text-foreground/75 hover:underline"
          onClick={() => descartarInvitacion(hoyLocal())}
        >
          Ahora no
        </button>
      </div>
    </section>
  );
}

const CLAVE_SESION = "krentia.invitacion.sesion";

/**
 * En el celular (donde no hay campanita en la barra) la invitación aparece sola, una vez por visita,
 * después de unos segundos y nunca encima de una práctica o un ensayo. Si la persona la cierra, se le
 * avisa que no volverá a salir por 14 días y dónde puede dejar sus datos cuando quiera.
 */
export function InvitacionAutomatica() {
  const e = useRegistro();
  const abierto = useRegistroAbierto();
  const sinEleccion = useSinEleccion();
  const pathname = useRouterState({ select: (st) => st.location.pathname });
  const [fase, setFase] = useState<"cerrada" | "invita" | "oculta">("cerrada");
  const ahora = useRef({ e, abierto, sinEleccion, pathname });
  ahora.current = { e, abierto, sinEleccion, pathname };

  useEffect(() => {
    if (!window.matchMedia("(max-width: 1279px)").matches) return;
    try {
      if (sessionStorage.getItem(CLAVE_SESION)) return;
    } catch {
      /* sin almacenamiento: puede repetirse al recargar */
    }
    const inicio = Date.now();
    const t = window.setInterval(() => {
      if (Date.now() - inicio < 15_000) return;
      const r = ahora.current;
      if (r.abierto || r.sinEleccion) return;
      if (/\/(ensayo|practicar|especialidades)(\/|$)/.test(r.pathname)) return;
      window.clearInterval(t);
      if (!invitar(r.e, hoyLocal())) return;
      try {
        sessionStorage.setItem(CLAVE_SESION, "1");
      } catch {
        /* nada */
      }
      setFase("invita");
    }, 3000);
    return () => window.clearInterval(t);
  }, []);

  const ocultar = () => {
    descartarInvitacion(hoyLocal());
    setFase("oculta");
  };

  return (
    <Dialog
      open={fase !== "cerrada"}
      onOpenChange={(o) => {
        if (o) return;
        if (fase === "invita") ocultar();
        else setFase("cerrada");
      }}
    >
      <DialogContent
        onOpenAutoFocus={(ev) => {
          ev.preventDefault();
          (ev.currentTarget as HTMLElement).focus({ preventScroll: true });
        }}
        className={HOJA}
      >
        {fase === "invita" && (
          <div className="p-5 sm:p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-highlight-soft text-highlight">
              <Gift className="h-6 w-6" aria-hidden="true" />
            </span>
            <DialogTitle className="mt-4 text-2xl leading-tight">
              Cuéntanos cómo te va en la prueba
            </DialogTitle>
            <DialogDescription className="mt-2 text-sm leading-6 text-muted-foreground">
              Déjanos tus datos y el día que rindes y recibe un descuento especial en tu plan
              mensual o anual. Te escribimos para saber cómo te fue y mejorar la plataforma.
            </DialogDescription>
            <div className="mt-6 flex flex-col gap-2">
              <button
                type="button"
                className={boton}
                onClick={() => {
                  setFase("cerrada");
                  // Espera a que esta ventana termine de cerrarse antes de abrir el formulario.
                  window.setTimeout(() => abrirRegistro("automatico"), 300);
                }}
              >
                Dejar mis datos
              </button>
              <button type="button" className={botonSuave} onClick={ocultar}>
                Ahora no
              </button>
            </div>
          </div>
        )}
        {fase === "oculta" && (
          <div className="p-5 sm:p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-mint-ink">
              <Check className="h-6 w-6" aria-hidden="true" />
            </span>
            <DialogTitle className="mt-4 text-2xl leading-tight">
              Te lo mostraremos en 14 días
            </DialogTitle>
            <DialogDescription className="mt-2 text-sm leading-6 text-muted-foreground">
              Este aviso se oculta por 14 días. Si quieres dejar tus datos antes, puedes hacerlo
              cuando quieras desde estos dos lugares:
            </DialogDescription>
            <ul className="mt-4 space-y-2 text-sm font-semibold">
              <li className="flex items-center gap-3 rounded-xl bg-muted px-3.5 py-3">
                <Bell className="h-4 w-4 shrink-0 text-highlight" aria-hidden="true" />
                <span>En el menú (☰ arriba a la derecha), en «Recordatorio de mi prueba»</span>
              </li>
              <li className="flex items-center gap-3 rounded-xl bg-muted px-3.5 py-3">
                <CalendarDays className="h-4 w-4 shrink-0 text-highlight" aria-hidden="true" />
                <span>
                  En{" "}
                  <Link
                    to="/datos"
                    onClick={() => setFase("cerrada")}
                    className="underline underline-offset-2"
                  >
                    Mis datos
                  </Link>
                </span>
              </li>
            </ul>
            <button
              type="button"
              className={`${boton} mt-6 w-full`}
              onClick={() => setFase("cerrada")}
            >
              Entendido
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
