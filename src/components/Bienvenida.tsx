import { BookOpenCheck, ListChecks, Timer } from "lucide-react";
import { useState } from "react";
import { LogoCompleto } from "@/components/Logo";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { boton, HOJA } from "@/components/estilosRegistro";
import { useHidratado } from "@/hooks/use-hidratado";
import { useSinEleccion } from "@/lib/especialidad";
import { useRegistroAbierto } from "@/lib/registro";

const PUNTOS = [
  { Icono: ListChecks, texto: "Preguntas de ediciones anteriores de la ECEP, agrupadas por eje." },
  { Icono: Timer, texto: "Ensayos con reloj, para llegar tranquilo(a) el día de la prueba." },
  { Icono: BookOpenCheck, texto: "La explicación de cada respuesta, paso a paso." },
];

/** Una vez cerrado, no vuelve a abrirse mientras la persona siga navegando sin recargar la página. */
let cerradaEnEstaVisita = false;

/**
 * Mensaje de bienvenida de «Elige qué vas a estudiar», que es adonde llega toda persona nueva.
 * Sale apenas carga la página y en cada visita mientras no haya elegido una especialidad; al elegirla
 * no vuelve a salir. Si lo cierra, no reaparece hasta que recargue o vuelva a entrar.
 */
export function Bienvenida({ destinoId }: { destinoId: string }) {
  const hidratado = useHidratado();
  const sinEleccion = useSinEleccion();
  const registroAbierto = useRegistroAbierto();
  const [cerrada, setCerrada] = useState(cerradaEnEstaVisita);

  const abierta = hidratado && sinEleccion && !registroAbierto && !cerrada;
  const cerrar = () => {
    cerradaEnEstaVisita = true;
    setCerrada(true);
  };

  const irAElegir = () => {
    cerrar();
    // Espera a que el diálogo suelte el foco y el scroll para llevar a quien llega hasta las opciones.
    window.setTimeout(() => {
      const destino = document.getElementById(destinoId);
      destino?.scrollIntoView({ block: "start" });
      destino?.focus({ preventScroll: true });
    }, 120);
  };

  return (
    <Dialog open={abierta} onOpenChange={(o) => !o && cerrar()}>
      <DialogContent
        onOpenAutoFocus={(ev) => {
          ev.preventDefault();
          (ev.currentTarget as HTMLElement).focus({ preventScroll: true });
        }}
        overlayClassName="bienvenida-fondo"
        className={`${HOJA} bienvenida-hoja outline-none sm:max-w-md`}
      >
        <div className="space-y-6 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8">
          <LogoCompleto alto={30} />
          <div className="space-y-2.5">
            <DialogTitle className="font-serif text-3xl font-medium leading-[1.1] tracking-[-0.02em] sm:text-[2rem]">
              Te damos la bienvenida
            </DialogTitle>
            <DialogDescription className="text-base leading-relaxed text-foreground/80">
              Aquí practicas la ECEP con las preguntas que ya salieron, a tu ritmo.
            </DialogDescription>
          </div>
          <ul className="space-y-3.5">
            {PUNTOS.map(({ Icono, texto }) => (
              <li key={texto} className="flex items-start gap-3.5">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-highlight-soft text-highlight">
                  <Icono className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
                </span>
                <span className="text-[0.9375rem] leading-6">{texto}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-3">
            <button type="button" onClick={irAElegir} className={`${boton} w-full`}>
              Elegir mi especialidad
            </button>
            <p className="text-center text-sm text-muted-foreground">
              Sin cuenta: tu avance se guarda en este dispositivo.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
