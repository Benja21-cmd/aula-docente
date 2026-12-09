import { useEffect, useSyncExternalStore } from "react";

/**
 * Mientras se rinde un ensayo solo queda la pregunta: el menú y la barra inferior se esconden.
 * La portada y los resultados del ensayo sí conservan el menú.
 */
let activo = false;
const oyentes = new Set<() => void>();

function fijar(valor: boolean) {
  if (activo === valor) return;
  activo = valor;
  oyentes.forEach((f) => f());
}

function suscribir(f: () => void) {
  oyentes.add(f);
  return () => {
    oyentes.delete(f);
  };
}

export function useEnExamen(): boolean {
  return useSyncExternalStore(
    suscribir,
    () => activo,
    () => false,
  );
}

/** Se llama desde la pantalla que rinde el ensayo; al salir de ella el menú vuelve. */
export function useMarcarExamen() {
  useEffect(() => {
    fijar(true);
    return () => fijar(false);
  }, []);
}
