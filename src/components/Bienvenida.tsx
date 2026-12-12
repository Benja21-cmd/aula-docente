import { BookOpenCheck, ListChecks, Timer } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LogoCompleto } from "@/components/Logo";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { boton, HOJA } from "@/components/estilosRegistro";
import { useHidratado } from "@/hooks/use-hidratado";
import { bienvenidaVista, marcarBienvenidaVista } from "@/lib/bienvenida";
import { useSinEleccion } from "@/lib/especialidad";
import { useRegistroAbierto } from "@/lib/registro";

const PUNTOS = [
  { Icono: ListChecks, texto: "Preguntas de ediciones anteriores de la ECEP, agrupadas por eje." },
  { Icono: Timer, texto: "Ensayos con reloj, para llegar tranquilo(a) el día de la prueba." },
  { Icono: BookOpenCheck, texto: "La explicación de cada respuesta, paso a paso." },
];

/**
 * Mensaje de bienvenida que se abre solo la primera vez que alguien entra a la plataforma, es decir,
 * cuando aún no eligió especialidad y nunca lo había visto. Se monta en la pantalla «Elige qué vas a
 * estudiar», que es adonde llega toda persona nueva.
 */
export function Bienvenida({ destinoId }: { destinoId: string }) {
  const hidratado = useHidratado();
  const sinEleccion = useSinEleccion();
  const registroAbierto = useRegistroAbierto();
  const [abierta, setAbierta] = useState(false);
  const yaSalio = useRef(false);

  const toca = hidratado && sinEleccion && !registroAbierto && !bienvenidaVista();
  useEffect(() => {
    if (!toca || yaSalio.current) return;
    // Un respiro para que se vea la pantalla antes de que aparezca el mensaje.
    const t = window.setTimeout(() => {
      yaSalio.current = true;
      marcarBienvenidaVista();
      setAbierta(true);
    }, 600);
    return () => window.clearTimeout(t);
  }, [toca]);

  const irAElegir = () => {
    setAbierta(false);
    // Espera a que el diálogo suelte el foco y el scroll para llevar a quien llega hasta las opciones.
    window.setTimeout(() => {
      const destino = document.getElementById(destinoId);
      destino?.scrollIntoView({ block: "start" });
      destino?.focus({ preventScroll: true });
    }, 120);
  };

  return (
    <Dialog open={abierta} onOpenChange={setAbierta}>
      <DialogContent
        onOpenAutoFocus={(ev) => {
          ev.preventDefault();
          (ev.currentTarget as HTMLElement).focus({ preventScroll: true });
        }}
        className={`${HOJA} outline-none sm:max-w-md`}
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
