import { conBase } from "@/lib/base";

/**
 * Cada logo se dibuja dos veces, una sobre la otra: la versión clara y una para fondo oscuro
 * (nombre en blanco, globo en un azul más vivo). Al cambiar de modo una se funde con la otra.
 */
const CLARO =
  "col-start-1 row-start-1 opacity-100 transition-opacity duration-[400ms] dark:opacity-0";
const OSCURO =
  "col-start-1 row-start-1 opacity-0 transition-opacity duration-[400ms] dark:opacity-100";

/** Isotipo de DeProfe! (el globo de diálogo con la admiración). `size` es el alto en px. */
export function Logo({ size = 40, className = "" }: { size?: number; className?: string }) {
  const comun = {
    height: size,
    width: Math.round(size * 0.888),
    decoding: "async" as const,
    style: { height: size, width: "auto" },
  };
  return (
    <span className={`inline-grid ${className}`}>
      <img src={conBase("/deprofe-isotipo.svg")} alt="DeProfe!" {...comun} className={CLARO} />
      <img
        src={conBase("/deprofe-isotipo-oscuro.svg")}
        alt=""
        aria-hidden="true"
        {...comun}
        className={OSCURO}
      />
    </span>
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
    <span className={`inline-grid ${className}`}>
      <img src={conBase("/deprofe-logo.svg")} alt="DeProfe!" {...comun} className={CLARO} />
      <img
        src={conBase("/deprofe-logo-oscuro.svg")}
        alt=""
        aria-hidden="true"
        {...comun}
        className={OSCURO}
      />
    </span>
  );
}
