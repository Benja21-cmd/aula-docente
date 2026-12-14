import { Check, Facebook, Instagram, Link2, Linkedin, Mail, Share2 } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { copiar, enlaceDelSitio, TEXTO_SITIO } from "@/lib/compartirSitio";

function IconoX({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function IconoWhatsApp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88zM20.52 3.45A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41z" />
    </svg>
  );
}

const opciones: {
  id: string;
  nombre: string;
  icono: ReactNode;
  url: (enlace: string) => string;
}[] = [
  {
    id: "whatsapp",
    nombre: "WhatsApp",
    icono: <IconoWhatsApp className="h-8 w-8" />,
    url: (e) => `https://wa.me/?text=${encodeURIComponent(`${TEXTO_SITIO} ${e}`)}`,
  },
  {
    id: "correo",
    nombre: "Correo",
    icono: <Mail className="h-8 w-8" aria-hidden="true" />,
    url: (e) =>
      `mailto:?subject=${encodeURIComponent("DeProfe!, preparación para la ECEP")}&body=${encodeURIComponent(`${TEXTO_SITIO}\n\n${e}`)}`,
  },
  {
    id: "facebook",
    nombre: "Facebook",
    icono: <Facebook className="h-8 w-8" aria-hidden="true" />,
    url: (e) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(e)}`,
  },
  {
    id: "instagram",
    nombre: "Instagram (copia el enlace para pegarlo)",
    icono: <Instagram className="h-8 w-8" aria-hidden="true" />,
    // Instagram no tiene enlace para compartir desde una web: se copia el enlace y se abre la app.
    url: () => "https://www.instagram.com/",
  },
  {
    id: "x",
    nombre: "X",
    icono: <IconoX className="h-7 w-7" />,
    url: (e) =>
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(TEXTO_SITIO)}&url=${encodeURIComponent(e)}`,
  },
  {
    id: "linkedin",
    nombre: "LinkedIn",
    icono: <Linkedin className="h-8 w-8" aria-hidden="true" />,
    url: (e) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(e)}`,
  },
];

/** Botón del encabezado: solo el icono, con «Compartir» al pasar el mouse. */
export function BotonCompartir() {
  const [copiado, setCopiado] = useState(false);
  const temporizador = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(temporizador.current), []);

  // Con el mouse, el menú se abre al pasar por encima del botón y se cierra al salir del botón y del panel.
  const [abierto, setAbierto] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);
  const cierre = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(cierre.current), []);
  const entrar = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(cierre.current);
    setAbierto(true);
  };
  const salir = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(cierre.current);
    // Un respiro para cruzar el espacio entre el botón y el panel sin que se cierre.
    cierre.current = setTimeout(() => setAbierto(false), 220);
  };

  const marcarCopiado = async () => {
    if (!(await copiar(enlaceDelSitio()))) return;
    setCopiado(true);
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setCopiado(false), 2500);
  };

  const abrir = (url: string) => {
    if (url.startsWith("mailto:")) window.location.href = url;
    else window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    // Sin bloqueo de scroll: abrir el menú no mueve ni hace vibrar la página.
    <DropdownMenu modal={false} open={abierto} onOpenChange={setAbierto}>
      <DropdownMenuTrigger asChild>
        <button
          ref={boton}
          type="button"
          aria-label="Compartir DeProfe!"
          onPointerEnter={entrar}
          onPointerLeave={salir}
          // Con el mouse, tocar el botón no lo cierra si ya se abrió al pasar por encima.
          onPointerDown={(e) => {
            if (e.pointerType === "mouse") {
              e.preventDefault();
              setAbierto(true);
            }
          }}
          className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-highlight hover:bg-highlight-soft data-[state=open]:border-highlight data-[state=open]:bg-highlight-soft"
        >
          <Share2 className="h-5 w-5" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        aria-label="Compartir DeProfe!"
        onPointerEnter={entrar}
        onPointerLeave={salir}
        // Tocar el botón mientras el panel está abierto no lo cierra.
        onInteractOutside={(e) => {
          if (e.target instanceof Node && boton.current?.contains(e.target)) e.preventDefault();
        }}
        className="w-auto rounded-xl p-2 shadow-none"
      >
        <div className="flex gap-1.5">
          {opciones.map((o) => (
            <DropdownMenuItem
              key={o.id}
              aria-label={o.nombre}
              title={o.nombre}
              onSelect={(e) => {
                abrir(o.url(enlaceDelSitio()));
                if (o.id === "instagram") {
                  // Se queda abierto el menú para avisar que el enlace ya quedó copiado.
                  e.preventDefault();
                  void marcarCopiado();
                }
              }}
              className="h-16 w-16 justify-center rounded-lg p-0 text-highlight focus:bg-highlight-soft focus:text-highlight"
            >
              {o.icono}
            </DropdownMenuItem>
          ))}
          <DropdownMenuItem
            aria-label={copiado ? "Enlace copiado" : "Copiar enlace"}
            title={copiado ? "¡Enlace copiado!" : "Copiar enlace"}
            onSelect={(e) => {
              e.preventDefault();
              void marcarCopiado();
            }}
            className="h-16 w-16 justify-center rounded-lg p-0 text-highlight focus:bg-highlight-soft focus:text-highlight"
          >
            {copiado ? (
              <Check className="h-8 w-8" aria-hidden="true" />
            ) : (
              <Link2 className="h-8 w-8" aria-hidden="true" />
            )}
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
