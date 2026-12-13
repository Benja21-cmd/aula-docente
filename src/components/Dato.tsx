import type { ReactNode } from "react";

/** Tarjeta de un dato: el primero de la fila puede ir oscuro (`oscuro`), el resto sobre blanco. */
export function Dato({
  icono,
  tono,
  etiqueta,
  valor,
  nota,
  oscuro = false,
}: {
  icono: ReactNode;
  tono: string;
  etiqueta: string;
  valor: ReactNode;
  nota: string;
  oscuro?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-3 rounded-2xl p-4 ${
        oscuro
          ? "bg-primary text-primary-foreground dark:bg-highlight-soft dark:text-foreground"
          : "bg-card"
      }`}
    >
      <span className="flex items-center gap-2.5 text-sm font-semibold">
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-lg ${
            oscuro ? "bg-white/15 text-primary-foreground dark:text-foreground" : tono
          }`}
          aria-hidden="true"
        >
          {icono}
        </span>
        {etiqueta}
      </span>
      <span className="font-serif text-4xl font-medium leading-none tabular-nums">{valor}</span>
      <span
        className={`text-xs ${
          oscuro ? "text-primary-foreground/75 dark:text-muted-foreground" : "text-muted-foreground"
        }`}
      >
        {nota}
      </span>
    </div>
  );
}
