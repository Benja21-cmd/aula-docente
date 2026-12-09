import { conBase } from "@/lib/base";

/**
 * Marca de KRENTIA (la «K» con matraz). Se usa el archivo original del favicon, de 64 px:
 * conviene reemplazar /public/favicon.png por una versión de mayor resolución (y con fondo transparente).
 */
export function Logo({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <img
      src={conBase("/favicon.png")}
      alt="KRENTIA"
      width={size}
      height={size}
      decoding="async"
      className={`rounded-lg ${className}`}
    />
  );
}
