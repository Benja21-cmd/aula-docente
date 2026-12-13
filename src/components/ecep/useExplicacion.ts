import { useEffect, useState } from "react";
import { cargarExplicaciones, type Pregunta } from "@/data/bank";
import { ebsDePregunta } from "@/data/ecep/ebs/registro";

export function useExplicacion(q: Pregunta | undefined, activo: boolean) {
  const [html, setHtml] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);
  const anio = q?.y;
  const id = q?.id;
  useEffect(() => {
    if (!activo || anio === undefined || !id) {
      setHtml(null);
      return;
    }
    let vivo = true;
    setCargando(true);
    const especialidad = id.startsWith("rh-")
      ? "rh"
      : id.startsWith("ll-")
        ? "lyl"
        : id.startsWith("ma-")
          ? "mat"
          : id.startsWith("eb-")
            ? "eb"
            : ebsDePregunta(id)
              ? `ebs/${ebsDePregunta(id)!.slug}`
              : "logistica";
    cargarExplicaciones(anio, especialidad)
      .then((m) => vivo && setHtml(m[id] ?? null))
      .catch(() => vivo && setHtml(null))
      .finally(() => vivo && setCargando(false));
    return () => {
      vivo = false;
    };
  }, [activo, anio, id]);
  return { html, cargando };
}
