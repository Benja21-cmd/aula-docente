import { Check } from "lucide-react";
import { useState } from "react";
import { ColegioBuscador } from "@/components/ColegioBuscador";
import { boton, botonSuave, campo } from "@/components/estilosRegistro";
import type { Establecimiento } from "@/lib/establecimientos";
import { useEspecialidadActiva } from "@/lib/especialidad";
import {
  borrarRegistro,
  celularValido,
  digitosCelular,
  enviarBaja,
  formatoCelular,
  hoyLocal,
  nombreValido,
  REGISTRO_URL,
  registrar,
  whatsappInternacional,
  type Registro,
} from "@/lib/registro";

/** Colegio guardado, reconstruido para mostrarlo en el buscador. */
function colegioGuardado(r: Registro | null): Establecimiento | null {
  if (!r?.rbd) return null;
  return {
    rbd: r.rbd,
    dv: r.rbdDigito,
    nombre: r.colegio,
    comuna: r.comuna,
    region: r.region,
    dependencia: r.dependencia,
  };
}

/**
 * Formulario de "Mis datos": colegio (RBD), nombre, WhatsApp y fecha de la prueba, todo a la vista.
 * Sirve para dejar los datos por primera vez y para corregirlos después.
 */
export function PerfilForm({ registro }: { registro: Registro | null }) {
  const especialidad = useEspecialidadActiva();
  const [colegio, setColegio] = useState<Establecimiento | null>(colegioGuardado(registro));
  const [manual, setManual] = useState(registro && !registro.rbd ? registro.colegio : "");
  const [nombre, setNombre] = useState(registro?.nombre ?? "");
  const [celular, setCelular] = useState(registro ? formatoCelular(registro.whatsapp) : "");
  const [fecha, setFecha] = useState(registro?.fechaPrueba ?? "");
  const [acepto, setAcepto] = useState(Boolean(registro));
  const [guardando, setGuardando] = useState(false);
  const [guardado, setGuardado] = useState(false);
  const [confirmar, setConfirmar] = useState(false);
  const [trampa, setTrampa] = useState("");

  const celularMalo = digitosCelular(celular).length >= 9 && !celularValido(celular);
  const puede = nombreValido(nombre) && celularValido(celular) && acepto && !guardando;
  const cambia =
    <T,>(f: (v: T) => void) =>
    (v: T) => {
      setGuardado(false);
      f(v);
    };

  async function guardar() {
    if (!puede) return;
    setGuardando(true);
    if (!trampa) {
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
        origen: registro?.origen ?? "datos",
        creado: registro?.creado ?? new Date().toISOString(),
      });
    }
    setGuardando(false);
    setGuardado(true);
  }

  async function borrar() {
    if (registro) await enviarBaja(registro);
    borrarRegistro();
    setColegio(null);
    setManual("");
    setNombre("");
    setCelular("");
    setFecha("");
    setAcepto(false);
    setConfirmar(false);
    setGuardado(false);
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void guardar();
      }}
      className="space-y-6"
    >
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold">Tu colegio</legend>
        <p className="text-sm leading-6 text-muted-foreground">
          Escribe el RBD o el nombre: lo buscamos en el Directorio Oficial del Mineduc y te
          mostramos cuál es.
        </p>
        <ColegioBuscador
          colegio={colegio}
          setColegio={cambia(setColegio)}
          manual={manual}
          setManual={cambia(setManual)}
          conEjemplos
        />
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold" htmlFor="pf-nombre">
            Tu nombre
          </label>
          <input
            id="pf-nombre"
            value={nombre}
            onChange={(e) => cambia(setNombre)(e.target.value)}
            autoComplete="given-name"
            maxLength={60}
            placeholder="Como te llaman en el colegio"
            className={`${campo} mt-2`}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold" htmlFor="pf-wsp">
            WhatsApp
          </label>
          <div className="mt-2 flex">
            <span className="flex h-11 items-center rounded-l-xl border border-r-0 border-input bg-muted px-3 text-sm font-semibold text-muted-foreground">
              +56
            </span>
            <input
              id="pf-wsp"
              value={celular}
              onChange={(e) => cambia(setCelular)(formatoCelular(e.target.value))}
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="9 1234 5678"
              aria-invalid={celularMalo}
              className={`${campo} rounded-l-none`}
            />
          </div>
          {celularMalo && (
            <p className="mt-1.5 text-xs text-destructive">Los celulares chilenos parten con 9.</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold" htmlFor="pf-fecha">
          Fecha de tu prueba <span className="font-normal text-muted-foreground">(opcional)</span>
        </label>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <input
            id="pf-fecha"
            type="date"
            min={hoyLocal()}
            value={fecha}
            onChange={(e) => cambia(setFecha)(e.target.value)}
            className={`${campo} sm:max-w-[14rem]`}
          />
          {fecha && (
            <button
              type="button"
              onClick={() => cambia(setFecha)("")}
              className="text-sm font-semibold underline underline-offset-4"
            >
              Aún no sé la fecha
            </button>
          )}
        </div>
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

      {!registro && (
        <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-muted/60 p-3.5 text-sm leading-5">
          <input
            type="checkbox"
            checked={acepto}
            onChange={(e) => setAcepto(e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--highlight)]"
          />
          <span>
            Acepto que me escriban por WhatsApp sobre mi prueba (máximo 3 mensajes). Puedo pedir que
            me borren cuando quiera.
          </span>
        </label>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className={boton} disabled={!puede}>
          {registro ? "Guardar cambios" : "Guardar mis datos"}
        </button>
        {guardado && (
          <span
            role="status"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-success"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            {REGISTRO_URL ? "Guardado y enviado" : "Guardado en este dispositivo"}
          </span>
        )}
        {registro &&
          (confirmar ? (
            <span className="flex items-center gap-2">
              <button type="button" className={botonSuave} onClick={() => void borrar()}>
                Sí, borrar mis datos
              </button>
              <button type="button" className={botonSuave} onClick={() => setConfirmar(false)}>
                Cancelar
              </button>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmar(true)}
              className="text-sm font-semibold text-muted-foreground underline underline-offset-4 hover:text-destructive"
            >
              Borrar mis datos
            </button>
          ))}
      </div>
    </form>
  );
}
