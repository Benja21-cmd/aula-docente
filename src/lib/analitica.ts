/**
 * Analítica de uso (visitas, personas conectadas, recorridos). Sin clave no hace nada: no descarga
 * nada ni envía nada. Se activa al definir VITE_POSTHOG_KEY (ver docs/analitica.md).
 *
 * Privacidad: sin cookies (usa el almacenamiento del navegador), sin grabar pantallas, sin captura
 * automática de clics ni textos, sin guardar la IP y respetando "No rastrear". Los eventos llevan solo
 * datos de uso (especialidad, aciertos); nunca nombre, WhatsApp ni colegio.
 */
const CLAVE: string = import.meta.env["VITE_POSTHOG_KEY"] ?? "";
const SERVIDOR: string = import.meta.env["VITE_POSTHOG_HOST"] || "https://us.i.posthog.com";

type Datos = Record<string, string | number | boolean | null>;
type Cliente = {
  capture: (nombre: string, datos?: Datos) => void;
  register: (datos: Datos) => void;
};

let cliente: Cliente | null = null;
let cargando = false;
const pendientes: [string, Datos | undefined][] = [];
let propiedades: Datos | null = null;

/** Quien abre el sitio con ?sinanalitica=1 deja de medirse en ese navegador (para probar sin ensuciar los datos). */
const CLAVE_EXCLUIR = "deprofe.sinAnalitica.v1";
function excluido(): boolean {
  try {
    const p = new URLSearchParams(window.location.search).get("sinanalitica");
    if (p === "1") localStorage.setItem(CLAVE_EXCLUIR, "1");
    if (p === "0") localStorage.removeItem(CLAVE_EXCLUIR);
    return localStorage.getItem(CLAVE_EXCLUIR) === "1";
  } catch {
    return false;
  }
}

/** Datos que acompañan a todos los eventos siguientes (por ejemplo, la especialidad que se estudia). */
export function contexto(datos: Datos) {
  if (!CLAVE) return;
  propiedades = { ...propiedades, ...datos };
  try {
    cliente?.register(propiedades);
  } catch {
    /* ignorar */
  }
}

function cargar() {
  if (cargando || !CLAVE || typeof window === "undefined" || excluido()) return;
  cargando = true;
  const iniciar = () =>
    import("posthog-js")
      .then(({ default: posthog }) => {
        posthog.init(CLAVE, {
          api_host: SERVIDOR,
          autocapture: false,
          capture_heatmaps: false,
          capture_pageview: false,
          capture_pageleave: true,
          disable_session_recording: true,
          // Errores de la página y velocidad real de carga en los dispositivos de la gente.
          capture_exceptions: true,
          capture_performance: { web_vitals: true },
          person_profiles: "identified_only",
          persistence: "localStorage",
          respect_dnt: true,
          ip: false,
        });
        cliente = posthog;
        if (propiedades) posthog.register(propiedades);
        pendientes.splice(0).forEach(([n, d]) => posthog.capture(n, d));
      })
      .catch(() => {
        /* sin conexión o bloqueado por el navegador: la app sigue igual */
      });
  // Después de que la página ya esté usable, para no restarle velocidad.
  if ("requestIdleCallback" in window) window.requestIdleCallback(iniciar, { timeout: 4000 });
  else setTimeout(iniciar, 2000);
}

/** Registra un evento de uso. Nunca lanza errores ni frena la app. */
export function evento(nombre: string, datos?: Datos) {
  if (!CLAVE) return;
  try {
    if (cliente) cliente.capture(nombre, datos);
    else if (pendientes.length < 50) {
      pendientes.push([nombre, datos]);
      cargar();
    }
  } catch {
    /* la analítica jamás debe romper la página */
  }
}

/** Visita a una página (se llama en cada cambio de ruta). */
export function vistaPagina(ruta: string) {
  evento("$pageview", { $current_url: window.location.href, ruta });
}
