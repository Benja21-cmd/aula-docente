import { Download, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { exportarProgreso, hoy, importarProgreso } from "@/lib/progress";

/** Descargar o restaurar el avance: vive solo en este dispositivo. */
export function Respaldo({ vacio }: { vacio: boolean }) {
  const entrada = useRef<HTMLInputElement>(null);
  const [mensaje, setMensaje] = useState<{ ok: boolean; texto: string } | null>(null);

  const descargar = () => {
    const blob = new Blob([exportarProgreso()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `krentia-respaldo-${hoy()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMensaje({ ok: true, texto: "Respaldo descargado. Guárdalo en un lugar seguro." });
  };

  const restaurar = async (archivo: File | undefined) => {
    if (!archivo) return;
    const r = importarProgreso(await archivo.text());
    setMensaje(
      r.ok
        ? { ok: true, texto: "Listo: recuperamos tu progreso." }
        : { ok: false, texto: r.motivo },
    );
    if (entrada.current) entrada.current.value = "";
  };

  return (
    <section className="space-y-3">
      <p className="text-sm leading-6 text-muted-foreground">
        Tu avance se guarda solo en este dispositivo. Descarga un respaldo para no perderlo si
        cambias de celular o borras los datos del navegador, y restáuralo aquí cuando lo necesites.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={descargar} disabled={vacio}>
          <Download /> Descargar respaldo
        </Button>
        <Button variant="outline" onClick={() => entrada.current?.click()}>
          <Upload /> Restaurar desde un archivo
        </Button>
        <input
          ref={entrada}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          aria-label="Archivo de respaldo"
          onChange={(ev) => void restaurar(ev.target.files?.[0])}
        />
      </div>
      {mensaje && (
        <p
          role="status"
          className={`text-sm font-semibold ${mensaje.ok ? "text-success" : "text-destructive"}`}
        >
          {mensaje.texto}
        </p>
      )}
    </section>
  );
}
