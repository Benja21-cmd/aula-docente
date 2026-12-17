import { BookOpenCheck, Flag, RefreshCw, Sprout } from "lucide-react";
import { useEffect, useState } from "react";
import { LogoCompleto } from "@/components/Logo";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const CLAVE = "deprofe.avisoPracticar.v1";

function yaVisto(): boolean {
  try {
    return localStorage.getItem(CLAVE) === "1";
  } catch {
    return false;
  }
}

/**
 * Aviso que se muestra una sola vez al entrar a Practicar: las explicaciones se mejoran y amplían
 * todo el tiempo, y los reportes de cada pregunta nos dicen por dónde seguir.
 */
export function AvisoPracticar() {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    if (yaVisto()) return;
    const t = window.setTimeout(() => setAbierto(true), 500);
    return () => window.clearTimeout(t);
  }, []);

  function cerrar() {
    try {
      localStorage.setItem(CLAVE, "1");
    } catch {
      // Sin almacenamiento: volverá a salir la próxima vez, no pasa nada.
    }
    setAbierto(false);
  }

  return (
    <Dialog open={abierto} onOpenChange={(o) => !o && cerrar()}>
      <DialogContent
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          (e.currentTarget as HTMLElement).focus();
        }}
        overlayClassName="bg-[#142344]/[0.47] backdrop-blur-[1px]"
        className="max-h-[calc(100dvh-32px)] w-[92vw] max-w-[440px] gap-0 overflow-y-auto rounded-[20px] border-0 bg-card p-0 shadow-xl outline-none focus:outline-none focus-visible:outline-none sm:max-w-[440px] sm:rounded-[20px]"
      >
        <div className="space-y-4 p-5 sm:p-6">
          <div className="flex justify-center pt-1">
            <LogoCompleto alto={28} />
          </div>

          <div className="text-center">
            <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-highlight-soft">
              <Sprout className="h-6 w-6 text-highlight" aria-hidden="true" />
            </span>
            <DialogTitle className="text-xl leading-tight sm:text-2xl">
              Mejoramos día tras día para ti
            </DialogTitle>
            <DialogDescription className="mt-2 text-[13px] leading-5 text-muted-foreground">
              DeProfe! está en constante crecimiento, pensado para que estudies mejor.
            </DialogDescription>
          </div>

          <ul className="space-y-2 rounded-xl bg-highlight-soft p-3.5 text-[13px] font-semibold leading-5">
            <li className="flex items-start gap-2.5">
              <BookOpenCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-highlight"
                aria-hidden="true"
              />
              Las explicaciones se revisan y se amplían todo el tiempo
            </li>
            <li className="flex items-start gap-2.5">
              <RefreshCw className="mt-0.5 h-4 w-4 shrink-0 text-highlight" aria-hidden="true" />
              Lo que hoy lees puede estar aún mejor mañana
            </li>
            <li className="flex items-start gap-2.5">
              <Flag className="mt-0.5 h-4 w-4 shrink-0 text-highlight" aria-hidden="true" />
              Cada reporte tuyo nos muestra qué mejorar primero
            </li>
          </ul>

          <p className="text-center text-sm leading-6">
            Si una explicación no te queda clara o ves un error, toca{" "}
            <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-ambar bg-ambar-soft px-2.5 py-0.5 align-middle text-xs font-bold">
              <Flag className="h-3.5 w-3.5 text-ambar-ink" aria-hidden="true" />
              Reportar error
            </span>{" "}
            en la pregunta. <strong>Gracias por estudiar con nosotros</strong>, profe.
          </p>

          <button
            type="button"
            onClick={cerrar}
            className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-highlight px-5 text-[15px] font-bold text-highlight-foreground transition-colors hover:bg-highlight/90"
          >
            ¡Vamos a practicar!
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
