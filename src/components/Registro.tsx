import {
  ArrowLeft,
  Bell,
  CalendarDays,
  Check,
  Loader2,
  MessageCircle,
  School,
  Search,
} from "lucide-react";
import { useEffect, useId, useMemo, useState, type ReactNode } from "react";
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
  REGISTRO_URL,
  useRegistroActivo,
  registrar,
  reintentarEnvio,
  useRegistro,
  useRegistroAbierto,
  whatsappInternacional,
  digitosCelular,
  type Registro,
} from "@/lib/registro";
import { useProgreso } from "@/lib/progress";

const boton =
  "inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-highlight px-5 text-sm font-bold text-highlight-foreground transition-colors hover:bg-highlight/90 disabled:cursor-not-allowed disabled:opacity-40";
const botonSuave =
  "inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-foreground/40";
const campo =
  "h-11 w-full rounded-xl border border-input bg-card px-3.5 text-base text-foreground outline-hidden transition-colors placeholder:text-muted-foreground focus-visible:border-highlight focus-visible:ring-2 focus-visible:ring-highlight/30";

const fechaLarga = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("es-CL", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

/** Montada una vez en la app: reintenta envíos pendientes y contiene el formulario. */
export function RegistroGlobal() {
  const abierto = useRegistroAbierto();
  const activo = useRegistroActivo();
  useEffect(() => {
    void reintentarEnvio();
  }, []);
  if (!activo) return null;
  return (
    <Dialog open={abierto !== null} onOpenChange={(o) => !o && cerrarRegistro()}>
      <DialogContent className="max-h-[92dvh] gap-0 overflow-y-auto border-0 bg-card p-0 shadow-none max-sm:bottom-0 max-sm:left-0 max-sm:top-auto max-sm:max-w-none max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-t-3xl sm:rounded-3xl">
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
      {!REGISTRO_URL && (
        <p className="mb-4 rounded-xl bg-sun px-3.5 py-2.5 text-xs font-semibold leading-5 text-sun-ink">
          Vista previa: los datos se quedan en este dispositivo y no se envían a nadie.
        </p>
      )}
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
  const [dir, setDir] = useState<Directorio | null>(null);
  const [falla, setFalla] = useState(false);
  const [q, setQ] = useState("");
  const [aMano, setAMano] = useState(Boolean(manual) && !colegio);
  const id = useId();

  useEffect(() => {
    let vivo = true;
    cargarDirectorio()
      .then((d) => vivo && setDir(d))
      .catch(() => vivo && setFalla(true));
    return () => {
      vivo = false;
    };
  }, []);

  const hallado = useMemo(() => (dir ? buscar(dir, q) : null), [dir, q]);
  const manualOk = manual.trim().length >= 3;

  return (
    <div>
      <Encabezado
        icono={<School className="h-5 w-5" />}
        titulo="¿En qué colegio trabajas?"
        texto="Así sabemos desde dónde nos usan y mejoramos las preguntas para tu realidad."
      />

      {colegio ? (
        <div className="mt-6 rounded-2xl bg-mint p-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success text-white">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-serif text-lg font-medium leading-snug">{colegio.nombre}</p>
              <p className="mt-0.5 text-sm text-mint-ink">
                {colegio.comuna} · {colegio.dependencia} · RBD {rbdConDigito(colegio)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setColegio(null);
              setQ("");
            }}
            className="mt-3 text-sm font-semibold text-foreground underline underline-offset-4"
          >
            No es este colegio
          </button>
        </div>
      ) : aMano ? (
        <div className="mt-6">
          <label className="block text-sm font-semibold" htmlFor={`${id}-manual`}>
            Nombre de tu colegio
          </label>
          <input
            id={`${id}-manual`}
            value={manual}
            onChange={(e) => setManual(e.target.value)}
            maxLength={120}
            placeholder="Ej. Liceo Bicentenario de Penco"
            className={`${campo} mt-2`}
          />
          <button
            type="button"
            onClick={() => setAMano(false)}
            className="mt-2 text-sm font-semibold underline underline-offset-4"
          >
            Volver a buscar por RBD o nombre
          </button>
        </div>
      ) : (
        <div className="mt-6">
          <label className="block text-sm font-semibold" htmlFor={`${id}-q`}>
            Busca por RBD o por nombre
          </label>
          <div className="relative mt-2">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              id={`${id}-q`}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              inputMode="search"
              autoComplete="off"
              placeholder="Ej. 4821 o liceo técnico Penco"
              className={`${campo} pl-10`}
            />
          </div>

          <div aria-live="polite" className="mt-3 min-h-16">
            {falla && (
              <p className="text-sm text-muted-foreground">
                No pudimos cargar el listado de colegios. Puedes escribir el nombre a mano.
              </p>
            )}
            {!dir && !falla && (
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Cargando el listado oficial…
              </p>
            )}
            {hallado?.dvIncorrecto && (
              <p className="text-sm text-destructive">
                El RBD {hallado.dvIncorrecto.rbd} existe, pero el dígito después del guion no
                coincide. Revísalo o busca por nombre.
              </p>
            )}
            {hallado && hallado.resultados.length > 0 && (
              <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border">
                {hallado.resultados.map((e) => (
                  <li key={e.rbd}>
                    <button
                      type="button"
                      onClick={() => setColegio(e)}
                      className="block w-full px-4 py-3 text-left transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-hidden"
                    >
                      <span className="block text-sm font-semibold leading-snug">{e.nombre}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {e.comuna} · {e.dependencia} · RBD {rbdConDigito(e)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {dir &&
              q.trim().length >= 2 &&
              hallado?.resultados.length === 0 &&
              !hallado.dvIncorrecto && (
                <p className="text-sm text-muted-foreground">No encontramos ese colegio.</p>
              )}
          </div>
          <button
            type="button"
            onClick={() => setAMano(true)}
            className="mt-1 text-sm font-semibold underline underline-offset-4"
          >
            No lo encuentro
          </button>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-2 sm:flex-row-reverse">
        <button
          type="button"
          className={boton}
          disabled={!colegio && !(aMano && manualOk)}
          onClick={alSeguir}
        >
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
      className="flex flex-col gap-4 rounded-2xl bg-lilac p-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-card text-lilac-ink"
        >
          <Bell className="h-5 w-5" />
        </span>
        <div>
          <h2 className="font-serif text-xl font-medium leading-tight">
            ¿Cuándo rindes la prueba?
          </h2>
          <p className="mt-1 max-w-[52ch] text-sm leading-6 text-lilac-ink">
            Déjanos tu WhatsApp y te escribimos el día antes con un repaso corto, y después para
            saber cómo te fue.
          </p>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button type="button" className={boton} onClick={() => abrirRegistro(origen)}>
          Avísame
        </button>
        <button
          type="button"
          className="inline-flex h-11 items-center rounded-xl px-3 text-sm font-semibold text-lilac-ink hover:underline"
          onClick={() => descartarInvitacion(hoyLocal())}
        >
          Ahora no
        </button>
      </div>
    </section>
  );
}
