import { useSyncExternalStore } from "react";

const sinSuscripcion = () => () => {};

/**
 * `false` mientras se hidrata la página y `true` justo después, ya en el navegador.
 * Las páginas se generan como HTML estático con los parámetros por defecto; las que cambian
 * según el enlace (`?eje=…`, `?modo=…`) usan esto para mostrar primero lo mismo que el HTML
 * y aplicar los parámetros enseguida, sin errores de hidratación.
 */
export function useHidratado(): boolean {
  return useSyncExternalStore(
    sinSuscripcion,
    () => true,
    () => false,
  );
}
