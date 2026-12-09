import { useSyncExternalStore } from "react";

/**
 * Registro voluntario "avísame de mi prueba": nombre, WhatsApp, colegio (RBD) y fecha de la prueba.
 * No hay base de datos: se guarda en este dispositivo y se envía a la dirección configurada en
 * VITE_REGISTRO_URL (ver docs/registro-google-sheets.md). Sin esa dirección el registro queda solo aquí.
 */
export interface Registro {
  v: 1;
  nombre: string;
  /** Celular chileno en formato internacional, sin signos: 569XXXXXXXX. */
  whatsapp: string;
  rbd: number | null;
  rbdDigito: string;
  colegio: string;
  comuna: string;
  region: string;
  dependencia: string;
  /** Fecha de la prueba (AAAA-MM-DD) o vacío si aún no la sabe. */
  fechaPrueba: string;
  /** Especialidad que estaba preparando al registrarse. */
  especialidad: string;
  /** Desde dónde se registró: barra, resumen o ensayo. */
  origen: string;
  creado: string;
  enviado: boolean;
}

interface Estado {
  registro: Registro | null;
  /** Último día en que dijo "ahora no" a la invitación (AAAA-MM-DD). */
  descartado: string;
}

const CLAVE = "krentia.registro.v1";
const DIAS_SIN_INSISTIR = 14;
export const REGISTRO_URL: string = import.meta.env["VITE_REGISTRO_URL"] ?? "";
/** Mientras no haya adónde enviar los datos, el registro no se muestra: nadie recibiría el mensaje. */
export const REGISTRO_ACTIVO = REGISTRO_URL !== "";

/**
 * Vista previa para ver y probar el registro sin dirección de envío: se enciende abriendo el sitio
 * con ?registro=vista y se apaga con ?registro=off. Los datos se quedan en el dispositivo.
 */
const CLAVE_VISTA = "krentia.registro.vista";
function vistaPrevia(): boolean {
  try {
    return localStorage.getItem(CLAVE_VISTA) === "1";
  } catch {
    return false;
  }
}
if (typeof window !== "undefined") {
  try {
    const q = new URLSearchParams(window.location.search).get("registro");
    if (q === "vista") localStorage.setItem(CLAVE_VISTA, "1");
    else if (q === "off") localStorage.removeItem(CLAVE_VISTA);
  } catch {
    // Sin almacenamiento: no hay vista previa.
  }
}

/** ¿Se muestra el registro? En el HTML estático solo si hay dirección de envío; la vista previa llega al hidratar. */
export function useRegistroActivo(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => REGISTRO_ACTIVO || vistaPrevia(),
    () => REGISTRO_ACTIVO,
  );
}

const VACIO: Estado = { registro: null, descartado: "" };
let estado: Estado = VACIO;
let cargado = false;
const oyentes = new Set<() => void>();

function leer(): Estado {
  try {
    const crudo = localStorage.getItem(CLAVE);
    if (!crudo) return VACIO;
    const d = JSON.parse(crudo) as Partial<Estado>;
    return {
      registro: d.registro && d.registro.v === 1 ? d.registro : null,
      descartado: typeof d.descartado === "string" ? d.descartado : "",
    };
  } catch {
    return VACIO;
  }
}

function asegurar() {
  if (cargado || typeof localStorage === "undefined") return;
  cargado = true;
  estado = leer();
}

function fijar(nuevo: Estado) {
  estado = nuevo;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(nuevo));
  } catch {
    // Sin almacenamiento: el registro vale solo mientras la pestaña siga abierta.
  }
  oyentes.forEach((f) => f());
}

function suscribir(f: () => void) {
  oyentes.add(f);
  return () => {
    oyentes.delete(f);
  };
}

const instantanea = () => {
  asegurar();
  return estado;
};
const servidor = () => VACIO;

export function useRegistro(): Estado {
  return useSyncExternalStore(suscribir, instantanea, servidor);
}

export function guardarRegistro(r: Registro) {
  asegurar();
  fijar({ ...estado, registro: r });
}

export function borrarRegistro() {
  asegurar();
  fijar({ registro: null, descartado: estado.descartado });
}

export function descartarInvitacion(hoy: string) {
  asegurar();
  fijar({ ...estado, descartado: hoy });
}

/** ¿Conviene mostrar la invitación? No si ya se registró ni si dijo "ahora no" hace poco. */
export function invitar(e: Estado, hoy: string): boolean {
  if (e.registro) return false;
  if (!e.descartado) return true;
  const dias = (Date.parse(hoy) - Date.parse(e.descartado)) / 86_400_000;
  return Number.isNaN(dias) || dias >= DIAS_SIN_INSISTIR;
}

// ---- Validación y formato ------------------------------------------------------------------

/** Deja solo los 9 dígitos del celular ("+56 9 1234 5678" → "912345678"). */
export function digitosCelular(texto: string): string {
  let d = texto.replace(/\D/g, "");
  if (d.startsWith("56") && d.length > 9) d = d.slice(2);
  return d.slice(0, 9);
}

export const celularValido = (texto: string) => /^9\d{8}$/.test(digitosCelular(texto));

/** "912345678" → "9 1234 5678", mientras se escribe. */
export function formatoCelular(texto: string): string {
  const d = digitosCelular(texto);
  return [d.slice(0, 1), d.slice(1, 5), d.slice(5, 9)].filter(Boolean).join(" ");
}

export const whatsappInternacional = (texto: string) => `56${digitosCelular(texto)}`;

export function nombreValido(texto: string): boolean {
  const t = texto.trim();
  return t.length >= 2 && t.length <= 60 && /\p{L}/u.test(t);
}

/** Fecha de hoy en hora local, AAAA-MM-DD. */
export function hoyLocal(ahora = new Date()): string {
  const m = String(ahora.getMonth() + 1).padStart(2, "0");
  const d = String(ahora.getDate()).padStart(2, "0");
  return `${ahora.getFullYear()}-${m}-${d}`;
}

/** Días que faltan para la fecha (0 = hoy); null si no hay fecha o ya pasó. */
export function diasHasta(fecha: string, hoy = hoyLocal()): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return null;
  const dias = Math.round((Date.parse(fecha) - Date.parse(hoy)) / 86_400_000);
  return dias >= 0 ? dias : null;
}

// ---- Envío ---------------------------------------------------------------------------------

/**
 * Manda el registro a la hoja de cálculo. Con `no-cors` el navegador no deja leer la respuesta,
 * así que se da por enviado si la petición salió; ante un fallo de red queda pendiente y se
 * reintenta al abrir el sitio.
 */
export async function enviarRegistro(r: Registro): Promise<boolean> {
  if (!REGISTRO_URL) return false;
  try {
    await fetch(REGISTRO_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        accion: "registro",
        nombre: r.nombre,
        whatsapp: `+${r.whatsapp}`,
        rbd: r.rbd ?? "",
        digito: r.rbdDigito,
        colegio: r.colegio,
        comuna: r.comuna,
        region: r.region,
        dependencia: r.dependencia,
        fechaPrueba: r.fechaPrueba,
        especialidad: r.especialidad,
        origen: r.origen,
        creado: r.creado,
        consentimiento: "sí",
      }),
    });
    return true;
  } catch {
    return false;
  }
}

/** Avisa que la persona pidió borrar sus datos, para quitarla de la lista de mensajes. */
export async function enviarBaja(r: Registro): Promise<boolean> {
  if (!REGISTRO_URL) return false;
  try {
    await fetch(REGISTRO_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ accion: "baja", whatsapp: `+${r.whatsapp}` }),
    });
    return true;
  } catch {
    return false;
  }
}

/** Guarda y envía; devuelve el registro con el estado de envío ya actualizado. */
export async function registrar(r: Omit<Registro, "enviado">): Promise<Registro> {
  asegurar();
  const anterior = estado.registro;
  const pendiente: Registro = { ...r, enviado: false };
  guardarRegistro(pendiente);
  // Si cambió de número, el anterior ya no debe recibir mensajes.
  if (anterior && anterior.whatsapp !== r.whatsapp) void enviarBaja(anterior);
  const ok = await enviarRegistro(pendiente);
  const final = { ...pendiente, enviado: ok };
  if (ok) guardarRegistro(final);
  return final;
}

/** Reintenta el envío de un registro que quedó pendiente (sin conexión, por ejemplo). */
export async function reintentarEnvio() {
  asegurar();
  const r = estado.registro;
  if (!r || r.enviado || !REGISTRO_URL) return;
  if (await enviarRegistro(r)) guardarRegistro({ ...r, enviado: true });
}

// ---- Abrir el formulario desde cualquier parte ----------------------------------------------

let abierto: { origen: string } | null = null;
const oyentesAbierto = new Set<() => void>();

export function abrirRegistro(origen: string) {
  abierto = { origen };
  oyentesAbierto.forEach((f) => f());
}
export function cerrarRegistro() {
  abierto = null;
  oyentesAbierto.forEach((f) => f());
}
export function useRegistroAbierto() {
  return useSyncExternalStore(
    (f) => {
      oyentesAbierto.add(f);
      return () => {
        oyentesAbierto.delete(f);
      };
    },
    () => abierto,
    () => null,
  );
}

/** Solo para pruebas: vuelve al estado inicial. */
export function __reiniciar() {
  estado = VACIO;
  cargado = false;
  abierto = null;
}
