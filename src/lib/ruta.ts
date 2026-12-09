import type { Area, AreaId } from "@/data/ecep/areas";
import type { BaseDeEspecialidad } from "@/data/bank";
import type { Estado } from "@/lib/progress";
import { calcularPreparacion } from "@/lib/preparacion";

export type PasoId = "diagnostico" | "estudiar" | "repasar" | "ensayo";

export interface PasoRuta {
  id: PasoId;
  titulo: string;
  detalle: string;
  estado: "hecho" | "actual" | "pendiente";
  /** Etiqueta del botón cuando es el paso actual. */
  accion: string;
}

export interface Ruta {
  pasos: PasoRuta[];
  actual: PasoRuta;
  ejeDebil: Area | null;
  /** Cuántos de los 4 pasos están hechos. */
  hechos: number;
}

/**
 * La ruta es un ciclo: primer ensayo, estudiar el eje más débil, repasar lo fallado y rendir un
 * ensayo nuevo. Cada ensayo reinicia el ciclo con el eje que ahora esté más bajo.
 */
export function calcularRuta(
  e: Estado,
  contenido: BaseDeEspecialidad & { hayFichas?: boolean },
): Ruta {
  const prep = calcularPreparacion(e, contenido);
  const hayEnsayo = e.ensayos.length > 0;
  const eje = prep.ejeDebil;
  const conFichas = contenido.hayFichas !== false;
  const desde = e.ensayos[0]?.fecha ?? 0;
  // Sin fichas publicadas, "estudiar" es practicar el eje: cuenta con 5 preguntas hechas tras el ensayo.
  const estudiado = (id: AreaId) =>
    conFichas
      ? e.fichasVistas.some((k) => k.startsWith(`${id}/`))
      : contenido.puntuables.filter((q) => q.a === id && (e.respuestas[q.id]?.t ?? 0) > desde)
          .length >= 5;

  const diagnosticoHecho = hayEnsayo;
  const estudiarHecho = hayEnsayo && (!eje || estudiado(eje.id));
  const repasarHecho = hayEnsayo && prep.falladas === 0;

  const base: Omit<PasoRuta, "estado">[] = [
    {
      id: "diagnostico",
      titulo: "Primer ensayo de 60 preguntas",
      detalle: "Mide dónde estás hoy. Es un ensayo con reloj, sin ayudas.",
      accion: "Rendir mi primer ensayo",
    },
    {
      id: "estudiar",
      titulo: eje
        ? `${conFichas ? "Estudia" : "Practica"} ${eje.corto}`
        : conFichas
          ? "Estudia tu eje más débil"
          : "Practica tu eje más débil",
      detalle: eje
        ? conFichas
          ? `Es tu eje más bajo. Lee sus fichas antes de seguir.`
          : "Es tu eje más bajo. Resuelve al menos 5 preguntas de ese eje antes de seguir."
        : "Después del primer ensayo sabremos cuál reforzar primero.",
      accion: eje
        ? `${conFichas ? "Estudiar" : "Practicar"} ${eje.corto}`
        : conFichas
          ? "Estudiar fichas"
          : "Practicar por eje",
    },
    {
      id: "repasar",
      titulo: "Repasa lo que fallaste",
      detalle:
        prep.falladas > 0
          ? `${prep.falladas} ${prep.falladas === 1 ? "pregunta por" : "preguntas por"} reforzar, con las alternativas en otro orden.`
          : "Aquí vuelven las preguntas que falles, con las alternativas en otro orden.",
      accion: "Repasar errores",
    },
    {
      id: "ensayo",
      titulo: "Nuevo ensayo de 60",
      detalle: "Preguntas distintas, más las que fallaste con las alternativas reordenadas.",
      accion: "Rendir un nuevo ensayo",
    },
  ];
  const hecho: Record<PasoId, boolean> = {
    diagnostico: diagnosticoHecho,
    estudiar: estudiarHecho,
    repasar: repasarHecho,
    ensayo: false,
  };
  const primeroPendiente = base.find((p) => !hecho[p.id])?.id ?? "ensayo";
  const pasos: PasoRuta[] = base.map((p) => ({
    ...p,
    estado: hecho[p.id] ? "hecho" : p.id === primeroPendiente ? "actual" : "pendiente",
  }));
  return {
    pasos,
    actual: pasos.find((p) => p.estado === "actual") ?? pasos[3]!,
    ejeDebil: eje,
    hechos: pasos.filter((p) => p.estado === "hecho").length,
  };
}
