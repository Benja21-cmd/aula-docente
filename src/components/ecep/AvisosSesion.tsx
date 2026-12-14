import { WifiOff, X } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useEnLinea } from "@/hooks/use-en-linea";

/** Aparece solo cuando se cae el internet: lo que se responda sigue guardándose en este dispositivo. */
export function AvisoSinConexion() {
  const enLinea = useEnLinea();
  if (enLinea) return null;
  return (
    <p
      role="status"
      className="flex items-start gap-2 rounded-lg border border-ambar bg-ambar-soft px-3 py-2 text-sm font-semibold leading-5 text-ambar-ink"
    >
      <WifiOff className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>
        Sin conexión. Puedes seguir: tus respuestas se guardan en este dispositivo. Si recargas la
        página sin internet, puede que no abra.
      </span>
    </p>
  );
}

/** Pregunta antes de salir de un ensayo o una ronda: lo avanzado queda guardado para continuar. */
export function ConfirmarSalida({
  titulo,
  texto,
  seguir,
  salir,
  alSeguir,
  alSalir,
}: {
  titulo: string;
  texto: string;
  seguir: string;
  salir: string;
  alSeguir: () => void;
  alSalir: () => void;
}) {
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && alSeguir();
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [alSeguir]);
  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 sm:items-center sm:p-4"
      role="alertdialog"
      aria-modal="true"
      aria-label={titulo}
    >
      <div className="w-full max-w-lg rounded-t-lg bg-card p-5 sm:rounded-lg sm:p-7">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-extrabold">{titulo}</h2>
          <button
            type="button"
            onClick={alSeguir}
            aria-label="Cerrar"
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="text-sm leading-6">{texto}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Button variant="highlight" className="h-12" onClick={alSeguir} autoFocus>
            {seguir}
          </Button>
          <Button variant="outline" className="h-12" onClick={alSalir}>
            {salir}
          </Button>
        </div>
      </div>
    </div>
  );
}
