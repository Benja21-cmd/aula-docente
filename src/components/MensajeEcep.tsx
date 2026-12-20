import { useRouterState } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LogoCompleto } from "@/components/Logo";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useHidratado } from "@/hooks/use-hidratado";
import {
  CAMPANA_MENSAJE,
  campanaVigente,
  claveMensaje,
  claveMensajeSesion,
  fijarMarca,
  useHayModalPrioritario,
  useMarca,
  useRegistrarModal,
} from "@/lib/anuncios";
import { useSinEleccion } from "@/lib/especialidad";
import { useEnExamen } from "@/lib/modoExamen";
import { useRegistroAbierto } from "@/lib/registro";

/**
 * Mensaje institucional posterior a la ECEP 2026. Se muestra una sola vez por persona (y por
 * navegador): apenas entra a un lugar seguro de la plataforma, nunca durante un ensayo o una
 * práctica y nunca encima de otra ventana. El texto es el aprobado y no debe reescribirse.
 * Se activa y se retira desde `CAMPANA_MENSAJE` (src/lib/anuncios.ts).
 */
export function MensajeEcep() {
  const hidratado = useHidratado();
  const sinEleccion = useSinEleccion();
  const enExamen = useEnExamen();
  const registroAbierto = useRegistroAbierto();
  const otraVentana = useHayModalPrioritario();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const visto = useMarca(claveMensaje());
  const [abierto, setAbierto] = useState(false);
  const yaSalio = useRef(false);

  // Lugar seguro: ya eligió especialidad (si no, ve la bienvenida), no está rindiendo un ensayo ni
  // practicando, y no hay otra ventana abierta.
  const seguro =
    hidratado &&
    !sinEleccion &&
    !enExamen &&
    !registroAbierto &&
    !otraVentana &&
    !pathname.startsWith("/practicar") &&
    !pathname.startsWith("/ensayo");
  const toca = seguro && visto === null && campanaVigente(CAMPANA_MENSAJE);

  useEffect(() => {
    if (!toca || yaSalio.current) return;
    // Un respiro para que la página termine de cargar antes de mostrarlo.
    const t = window.setTimeout(() => {
      yaSalio.current = true;
      // Se anota al mostrarlo: recargar, navegar o volver a entrar no lo repite.
      fijarMarca(claveMensaje(), String(Date.now()));
      fijarMarca(claveMensajeSesion(), "1", "sesion");
      setAbierto(true);
    }, 900);
    return () => window.clearTimeout(t);
  }, [toca]);

  useRegistrarModal(abierto);

  return (
    <Dialog open={abierto} onOpenChange={setAbierto}>
      <DialogContent
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          (e.currentTarget as HTMLElement).focus({ preventScroll: true });
        }}
        overlayClassName="bg-[#142344]/[0.55]"
        className="flex max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] max-w-[24rem] flex-col gap-0 overflow-hidden rounded-[22px] border-0 bg-card p-0 shadow-2xl outline-none focus:outline-none sm:max-h-[min(36rem,calc(100dvh-32px))] sm:w-full sm:max-w-[45rem] sm:rounded-[24px] [&>button.absolute]:hidden"
      >
        <header className="relative flex shrink-0 items-center justify-center bg-card pb-3 pt-4 sm:pb-3.5 sm:pt-4">
          <LogoCompleto alto={32} />
          <DialogClose
            aria-label="Cerrar mensaje"
            className="absolute right-2.5 top-2.5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-muted text-foreground/70 transition-colors hover:bg-muted/70 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight sm:right-3 sm:top-2.5 sm:h-10 sm:w-10"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </DialogClose>
        </header>

        <div className="relative shrink-0 bg-gradient-to-br from-[#142344] to-[#0033A0] px-5 pb-5 pt-5 text-center sm:px-8 sm:pb-5 sm:pt-4">
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-3 h-1 w-12 -translate-x-1/2 rounded-full bg-[#F2A900]"
          />
          <p className="text-[13px] font-medium tracking-wide text-white/85 sm:text-xs">ECEP 2026</p>
          <DialogTitle className="mt-1.5 text-balance font-sans text-[1.6875rem] font-extrabold leading-[1.15] tracking-[-0.01em] text-white sm:text-[1.875rem]">
            Una prueba no define
            <br />
            <span className="text-[#F2A900]">el valor de un docente.</span>
          </DialogTitle>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:px-8 sm:pb-6 sm:pt-5">
          <DialogDescription asChild>
            <div className="space-y-3 text-[0.9375rem] leading-[1.6] text-foreground/85 sm:space-y-2.5 sm:text-sm sm:leading-[1.55]">
              <p>
                Sabemos que esta evaluación importa. Reconocemos el esfuerzo y el compromiso que
                implica prepararse para ella.
              </p>
              <p>
                Si terminaste la ECEP con satisfacción, celebramos contigo. Si saliste con dudas o
                frustración, queremos acompañarte.
              </p>
              <p>
                <strong className="font-bold text-foreground">Somos docentes.</strong> Desde
                nuestras aulas formamos personas y contribuimos al desarrollo económico y social de
                Chile.
              </p>
              <p>
                <strong className="font-bold text-foreground">Gracias por confiar en DeProfe!</strong>{" "}
                Queremos escuchar tu experiencia. Trabajaremos para incorporar nuevos ejercicios que
                fortalezcan la comprensión disciplinar y el razonamiento pedagógico.
              </p>
            </div>
          </DialogDescription>

          <div className="mt-4 rounded-r-xl border-l-4 border-[#F2A900] bg-[#EAF0FC] px-4 py-3.5 dark:bg-highlight/15 sm:mt-4 sm:px-5 sm:py-3">
            <p className="text-[1.0625rem] font-extrabold leading-snug text-[#0033A0] dark:text-highlight sm:text-lg">
              Tu esfuerzo merece nuestro compromiso.
            </p>
            <p className="mt-1 text-[0.9375rem] font-semibold leading-snug text-[#142344] dark:text-foreground sm:text-sm">
              Seguiremos a tu lado, más allá de esta prueba.
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:mt-4 sm:flex-row-reverse sm:items-center sm:justify-between sm:gap-6">
            <button
              type="button"
              onClick={() => setAbierto(false)}
              className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#0033A0] px-8 text-base font-bold text-white transition-colors hover:bg-[#002a85] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight sm:h-11 sm:w-auto sm:min-w-36 sm:text-sm"
            >
              Continuar
            </button>
            <p className="text-center text-sm font-semibold text-[#44536C] dark:text-muted-foreground sm:text-left sm:text-[0.8125rem]">
              Con gratitud, Equipo DeProfe!
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
