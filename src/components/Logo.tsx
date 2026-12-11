import { conBase } from "@/lib/base";

/** Isotipo de DeProfe! (el globo de diálogo con la admiración). `size` es el alto en px. */
export function Logo({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <img
      src={conBase("/deprofe-isotipo.svg")}
      alt="DeProfe!"
      height={size}
      width={Math.round(size * 0.888)}
      decoding="async"
      style={{ height: size, width: "auto" }}
      className={className}
    />
  );
}

/** Logotipo completo de DeProfe! (isotipo + nombre). `alto` es el alto en px. */
export function LogoCompleto({ alto = 32, className = "" }: { alto?: number; className?: string }) {
  return (
    <img
      src={conBase("/deprofe-logo.svg")}
      alt="DeProfe!"
      height={alto}
      width={Math.round(alto * 5.17)}
      decoding="async"
      style={{ height: alto, width: "auto" }}
      className={className}
    />
  );
}

/**
 * Marca con eslogan ("Hoy la clase es para ti."). `ancho` es el ancho en px; bajo ~180 px
 * el eslogan se vuelve difícil de leer, así que en espacios chicos se usa LogoCompleto.
 */
export function LogoEslogan({
  ancho = 220,
  className = "",
}: {
  ancho?: number;
  className?: string;
}) {
  return (
    <img
      src={conBase("/deprofe-eslogan.svg")}
      alt="DeProfe! Hoy la clase es para ti."
      width={ancho}
      height={Math.round(ancho / 3.46)}
      decoding="async"
      style={{ width: ancho, height: "auto" }}
      className={className}
    />
  );
}
