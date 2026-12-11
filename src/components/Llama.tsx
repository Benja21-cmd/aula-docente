import { Flame } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * Llama de la racha. Cuando la racha sube mientras se usa la app (primer día, o el primer estudio
 * de hoy que suma un día más) la llama «se enciende»: salta, brilla y suelta unas chispas.
 * Al abrir la página con una racha ya hecha no se anima: solo ocurre al lograrla.
 */
export function Llama({
  racha,
  listo,
  className = "h-4 w-4",
  apagada = "text-muted-foreground",
}: {
  racha: number;
  /** Falso mientras se lee el progreso del dispositivo: la racha de ese instante no es real. */
  listo: boolean;
  className?: string;
  /** Color cuando no hay racha. */
  apagada?: string;
}) {
  const previa = useRef<number | null>(null);
  const [encendida, setEncendida] = useState(false);

  useEffect(() => {
    if (!listo) return;
    const antes = previa.current;
    previa.current = racha;
    if (antes === null || racha <= antes) return;
    setEncendida(true);
    const t = window.setTimeout(() => setEncendida(false), 1500);
    return () => window.clearTimeout(t);
  }, [racha, listo]);

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${
        racha > 0 ? "text-flame" : apagada
      }`}
    >
      {encendida && (
        <>
          <span aria-hidden="true" className="llama-brillo" />
          <span
            aria-hidden="true"
            className="llama-chispa"
            style={{ "--dx": "-9px", "--dy": "-13px" } as never}
          />
          <span
            aria-hidden="true"
            className="llama-chispa"
            style={{ "--dx": "8px", "--dy": "-16px", animationDelay: "60ms" } as never}
          />
          <span
            aria-hidden="true"
            className="llama-chispa"
            style={{ "--dx": "13px", "--dy": "-6px", animationDelay: "120ms" } as never}
          />
          <span
            aria-hidden="true"
            className="llama-chispa"
            style={{ "--dx": "-13px", "--dy": "-4px", animationDelay: "90ms" } as never}
          />
        </>
      )}
      <Flame
        aria-hidden="true"
        className={`${className} ${encendida ? "llama-encender" : racha > 0 ? "llama-viva" : ""}`}
        fill={racha > 0 ? "currentColor" : "none"}
        fillOpacity={racha > 0 ? 0.22 : 0}
      />
    </span>
  );
}
