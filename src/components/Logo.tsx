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
