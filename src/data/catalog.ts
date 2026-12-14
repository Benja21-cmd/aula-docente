import { AREAS, areaAccent, type Area } from "./ecep/areas";
import { AREAS_RH } from "./ecep/rh/areas";
import { AREAS_LL } from "./ecep/lyl/areas";
import { AREAS_MAT } from "./ecep/mat/areas";
import { AREAS_EB } from "./ecep/eb/areas";
import { EBS, areasEbs, ebsDePregunta, ebsPorId } from "./ecep/ebs/registro";
import type { Ficha } from "./ecep/study";
import type { BaseDeEspecialidad, Pregunta } from "./bank";
import { EB_ID, LL_ID, MAT_ID, PILOT_ID, RRHH_ID, SPECIALTIES } from "./specialties";

export { busquedaEspecialidad as specialtySearch } from "@/lib/busqueda";
export { areaAccent };

export function getSpecialty(id: string = PILOT_ID) {
  return SPECIALTIES.find((specialty) => specialty.id === id);
}

export interface AreaConFichas extends Area {
  fichas: Ficha[];
}

export interface Contenido extends BaseDeEspecialidad {
  id: string;
  /** Las preguntas de esta especialidad se están descargando. */
  cargando: boolean;
  specialty: ReturnType<typeof getSpecialty>;
  areas: AreaConFichas[];
  areaPorId: Record<string, AreaConFichas>;
  questions: Pregunta[];
  /** Hay fichas de estudio publicadas (si no, se practica con las pruebas oficiales). */
  hayFichas: boolean;
  /** Las preguntas traen explicación paso a paso redactada. */
  hayExplicaciones: boolean;
  /** Aviso sobre las pruebas por año de esta especialidad, si lo tiene. */
  avisoPruebas?: string | undefined;
}

function construir(
  id: string,
  areas: Area[],
  banco: Pregunta[],
  fichas: Record<string, Ficha[]>,
  cargando = false,
  hayExplicaciones = false,
  avisoPruebas?: string,
): Contenido {
  const conFichas: AreaConFichas[] = areas.map((a) => ({ ...a, fichas: fichas[a.id] ?? [] }));
  const puntuables = banco.filter((q) => !q.x && !q.sa);
  return {
    id,
    cargando,
    specialty: getSpecialty(id),
    areas: conFichas,
    areaPorId: Object.fromEntries(conFichas.map((a) => [a.id, a])),
    questions: banco,
    puntuables,
    anios: [...new Set(puntuables.map((q) => q.y))].sort((a, b) => a - b),
    hayFichas: conFichas.some((a) => a.fichas.length > 0),
    hayExplicaciones,
    avisoPruebas,
  };
}

const VACIO = (id: string): Contenido => construir(id, [], [], {});

/** Contenidos ya disponibles: cada especialidad descarga su banco la primera vez que se usa. */
const CONTENIDOS: Record<string, Contenido> = {};
let version = 0;

const CARGADORES: Record<string, () => Promise<Contenido>> = {
  [PILOT_ID]: () =>
    Promise.all([import("./ecep/banco.json"), import("./ecep/study")]).then(([banco, estudio]) =>
      construir(
        PILOT_ID,
        AREAS,
        banco.default as unknown as Pregunta[],
        estudio.FICHAS,
        false,
        true,
      ),
    ),
  [RRHH_ID]: () =>
    Promise.all([import("./ecep/rh/banco.json"), import("./ecep/rh/study")]).then(
      ([banco, estudio]) =>
        construir(
          RRHH_ID,
          AREAS_RH,
          banco.default as unknown as Pregunta[],
          estudio.FICHAS_RH,
          false,
          true,
        ),
    ),
  [LL_ID]: () =>
    import("./ecep/lyl/banco.json").then((banco) =>
      construir(LL_ID, AREAS_LL, banco.default as unknown as Pregunta[], {}, false, true),
    ),
  [MAT_ID]: () =>
    import("./ecep/mat/banco.json").then((banco) =>
      construir(MAT_ID, AREAS_MAT, banco.default as unknown as Pregunta[], {}, false, true),
    ),
  [EB_ID]: () =>
    import("./ecep/eb/banco.json").then((banco) =>
      construir(EB_ID, AREAS_EB, banco.default as unknown as Pregunta[], {}, false, true),
    ),
};
const bancosEbs = import.meta.glob<{ default: unknown }>("./ecep/ebs/*/banco.json");
for (const info of EBS) {
  CARGADORES[info.id] = () =>
    bancosEbs[`./ecep/ebs/${info.slug}/banco.json`]!().then((banco) =>
      construir(
        info.id,
        areasEbs(info),
        banco.default as unknown as Pregunta[],
        {},
        false,
        info.explicaciones,
        info.avisoPruebas,
      ),
    );
}
const EN_CURSO = new Map<string, Promise<Contenido>>();

/** Descarga (una sola vez) el contenido de una especialidad que no viaja con la aplicación. */
export function cargarContenido(id: string): Promise<Contenido> {
  const listo = CONTENIDOS[id];
  if (listo) return Promise.resolve(listo);
  const cargador = CARGADORES[id];
  if (!cargador) return Promise.resolve(VACIO(id));
  let p = EN_CURSO.get(id);
  if (!p) {
    p = cargador().then((c) => {
      CONTENIDOS[id] = c;
      version++;
      return c;
    });
    EN_CURSO.set(id, p);
  }
  return p;
}

/**
 * Empieza a descargar el banco de la especialidad recordada (o la del enlace) apenas carga el
 * código, en paralelo con la hidratación, para que al pintar el contenido ya esté disponible.
 */
if (typeof window !== "undefined") {
  try {
    const enlace = new URLSearchParams(window.location.search).get("especialidad");
    const id = enlace ?? window.localStorage.getItem("deprofe.especialidad.v1");
    if (id && CARGADORES[id]) void cargarContenido(id);
  } catch {
    // Sin almacenamiento o sin red: el banco se pedirá cuando se necesite.
  }
}

/** Cambia cuando se incorpora un contenido nuevo, para rehacer lo que dependa de todas las preguntas. */
export const versionContenidos = () => version;

/** Preguntas de los contenidos ya cargados: sirve para agrupar las que se repiten entre años. */
export function todasLasPreguntas(): Pregunta[] {
  return Object.values(CONTENIDOS).flatMap((c) => c.puntuables);
}

/**
 * Único punto de entrada al contenido. Una especialidad sin material publicado
 * devuelve colecciones vacías, para no mostrar contenido de otra especialidad.
 */
export function getStudyContent(id: string = PILOT_ID): Contenido {
  const listo = CONTENIDOS[id];
  if (listo) return listo;
  // Mientras se descarga se conocen los ejes pero aún no las preguntas.
  if (id === PILOT_ID) return construir(id, AREAS, [], {}, true);
  if (id === RRHH_ID) return construir(id, AREAS_RH, [], {}, true);
  if (id === LL_ID) return construir(id, AREAS_LL, [], {}, true);
  if (id === MAT_ID) return construir(id, AREAS_MAT, [], {}, true);
  if (id === EB_ID) return construir(id, AREAS_EB, [], {}, true);
  const ebs = ebsPorId(id);
  if (ebs) return construir(id, areasEbs(ebs), [], {}, true);
  return VACIO(id);
}

/**
 * Contenido "en espera" de una especialidad: lo que muestra el HTML estático y, por tanto, lo que
 * debe dibujar el navegador al hidratar aunque el banco ya haya llegado, para que ambos coincidan.
 */
export function contenidoEnEspera(id: string = PILOT_ID): Contenido {
  const ebs = ebsPorId(id);
  const areas = ebs
    ? areasEbs(ebs)
    : id === RRHH_ID
      ? AREAS_RH
      : id === LL_ID
        ? AREAS_LL
        : id === MAT_ID
          ? AREAS_MAT
          : id === EB_ID
            ? AREAS_EB
            : AREAS;
  return construir(id, areas, [], {}, true);
}

/** Normaliza el identificador: solo especialidades que existen. */
export function especialidadValida(id: string | undefined): string {
  return id && getSpecialty(id) ? id : PILOT_ID;
}

/** Contenido al que pertenece una pregunta, según el prefijo de su identificador. */
export function especialidadDe(q: Pick<Pregunta, "id">): string {
  if (q.id.startsWith("rh-")) return RRHH_ID;
  if (q.id.startsWith("ll-")) return LL_ID;
  if (q.id.startsWith("ma-")) return MAT_ID;
  if (q.id.startsWith("eb-")) return EB_ID;
  const ebs = ebsDePregunta(q.id);
  if (ebs) return ebs.id;
  return PILOT_ID;
}

export function areaDe(q: Pick<Pregunta, "id" | "a">): Area | undefined {
  return getStudyContent(especialidadDe(q)).areaPorId[q.a];
}
