import { useSyncExternalStore } from "react";

/** Aviso «primero elige tu especialidad»: lo muestra cualquier acceso bloqueado del menú. */
let visible = false;
const oyentes = new Set<() => void>();
let temporizador: ReturnType<typeof setTimeout> | undefined;

function emitir() {
  oyentes.forEach((f) => f());
}

export function avisarEleccion() {
  visible = true;
  clearTimeout(temporizador);
  temporizador = setTimeout(cerrarAviso, 7000);
  emitir();
}

export function cerrarAviso() {
  clearTimeout(temporizador);
  if (!visible) return;
  visible = false;
  emitir();
}

export function useAvisoEleccion(): boolean {
  return useSyncExternalStore(
    (f) => {
      oyentes.add(f);
      return () => {
        oyentes.delete(f);
      };
    },
    () => visible,
    () => false,
  );
}
