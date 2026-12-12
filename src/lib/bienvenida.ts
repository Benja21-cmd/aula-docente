const CLAVE = "deprofe.bienvenida.v1";

/** Verdadero si este dispositivo ya vio el mensaje de bienvenida. */
export function bienvenidaVista(): boolean {
  try {
    return localStorage.getItem(CLAVE) !== null;
  } catch {
    // Sin almacenamiento no se puede recordar: se muestra una sola vez por visita (ver el componente).
    return false;
  }
}

export function marcarBienvenidaVista() {
  try {
    localStorage.setItem(CLAVE, "1");
  } catch {
    // Sin almacenamiento disponible: el componente igual la muestra una sola vez por carga.
  }
}
