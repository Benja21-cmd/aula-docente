import { conBase } from "@/lib/base";

/**
 * Cada logo se dibuja dos veces: la versión clara y una para fondo oscuro (nombre en blanco,
 * globo en un azul más vivo). Solo una se ve a la vez, según el modo.
 */

/** Isotipo de DeProfe! (el globo de diálogo con la admiración). `size` es el alto en px. */
export function Logo({ size = 40, className = "" }: { size?: number; className?: string }) {
  const comun = {
    height: size,
    width: Math.round(size * 0.888),
    decoding: "async" as const,
    style: { height: size, width: "auto" },
  };
  return (
    <>
      <img
        src={conBase("/deprofe-isotipo.svg")}
        alt="DeProfe!"
        {...comun}
        className={`${className} dark:hidden`}
      />
      <img
        src={conBase("/deprofe-isotipo-oscuro.svg")}
        alt="DeProfe!"
        {...comun}
        className={`${className} hidden dark:block`}
      />
    </>
  );
}

/** Logotipo completo de DeProfe! (isotipo + nombre). `alto` es el alto en px. */
export function LogoCompleto({ alto = 32, className = "" }: { alto?: number; className?: string }) {
  const comun = {
    height: alto,
    width: Math.round(alto * 5.17),
    decoding: "async" as const,
    style: { height: alto, width: "auto" },
  };
  return (
    <>
      <img
        src={conBase("/deprofe-logo.svg")}
        alt="DeProfe!"
        {...comun}
        className={`${className} dark:hidden`}
      />
      <img
        src={conBase("/deprofe-logo-oscuro.svg")}
        alt="DeProfe!"
        {...comun}
        className={`${className} hidden dark:block`}
      />
    </>
  );
}
