import { Check, Copy, Send } from "lucide-react";
import { useState } from "react";
import { boton, botonSuave } from "@/components/estilosRegistro";
import { copiarReportes, mandarReportes, REPORTES_WHATSAPP, type Reporte } from "@/lib/reportes";

/**
 * Botones para mandar reportes al equipo cuando no llegan solos: por WhatsApp (si hay número
 * configurado) o con el menú de compartir del dispositivo, y una opción para copiar el texto.
 */
export function EnviarReportes({
  lista,
  etiqueta,
  alTerminar,
}: {
  lista: Reporte[];
  etiqueta?: string;
  alTerminar?: () => void;
}) {
  const [aviso, setAviso] = useState("");
  if (!lista.length) return null;
  const por = REPORTES_WHATSAPP ? "por WhatsApp" : "";
  return (
    <div className="space-y-2">
      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          className={boton}
          onClick={async () => {
            const r = await mandarReportes(lista);
            if (r === "mandado") {
              setAviso("Listo, quedó mandado.");
              alTerminar?.();
            } else if (r === "copiado") {
              setAviso("Copiamos el texto: pégalo en un mensaje y mándalo.");
              alTerminar?.();
            } else if (r === "error") {
              setAviso("No se pudo abrir. Usa «Copiar texto» y mándalo por mensaje.");
            }
          }}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {etiqueta ??
            `Mandar ${lista.length === 1 ? "el reporte" : `los ${lista.length} reportes`} ${por}`.trim()}
        </button>
        <button
          type="button"
          className={botonSuave}
          onClick={async () => {
            setAviso(
              (await copiarReportes(lista))
                ? "Texto copiado. Pégalo en un mensaje."
                : "No se pudo copiar desde este navegador.",
            );
          }}
        >
          <Copy className="h-4 w-4" aria-hidden="true" />
          Copiar texto
        </button>
      </div>
      {aviso && (
        <p role="status" className="flex items-center gap-1.5 text-sm text-mint-ink">
          <Check className="h-4 w-4" aria-hidden="true" />
          {aviso}
        </p>
      )}
    </div>
  );
}
