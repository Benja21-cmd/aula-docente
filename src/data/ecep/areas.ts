/** Identificador de un eje temático; cada especialidad define los suyos. */
export type AreaId = string;

export interface Area {
  id: AreaId;
  nombre: string;
  corto: string;
  descripcion: string;
  /** Tono (hue de oklch) que identifica al eje en tarjetas, barras y chips. */
  hue: number;
  /** Temario oficial de la prueba para este eje, tal como lo publica el CPEIP (si lo hay). */
  temario?: { titulo: string; items: string[] }[];
  icono:
    | "warehouse"
    | "boxes"
    | "clipboard"
    | "truck"
    | "barcode"
    | "shield"
    | "briefcase"
    | "graduation"
    | "compass"
    | "landmark"
    | "contract"
    | "calculator"
    | "userMinus"
    | "users"
    | "coins"
    | "book"
    | "newspaper"
    | "pen"
    | "sigma"
    | "triangle"
    | "chart"
    | "flask"
    | "radio"
    | "network"
    | "wrench";
}

export const AREAS: Area[] = [
  {
    id: "almacenamiento",
    nombre: "Recepción y almacenamiento",
    corto: "Almacenamiento",
    descripcion:
      "Recepción conforme de mercadería, capacidad y utilización de la bodega, tipos de rack y layout.",
    hue: 250,
    icono: "warehouse",
  },
  {
    id: "cubicaje",
    nombre: "Cubicaje, paletizado y embalaje",
    corto: "Cubicaje",
    descripcion:
      "Cuántas cajas caben en un pallet, cuántos pallets en un contenedor y cómo se embala y se simboliza la carga.",
    hue: 200,
    icono: "boxes",
  },
  {
    id: "inventarios",
    nombre: "Inventarios y abastecimiento",
    corto: "Inventarios",
    descripcion:
      "Stock, punto de reorden, lote económico, clasificación ABC, toma de inventario, valorización y proveedores.",
    hue: 160,
    icono: "clipboard",
  },
  {
    id: "despacho",
    nombre: "Picking, despacho y transporte",
    corto: "Despacho",
    descripcion:
      "Preparación de pedidos, equipos de manipulación, documentos, etiquetas y planificación del despacho.",
    hue: 60,
    icono: "truck",
  },
  {
    id: "trazabilidad",
    nombre: "Códigos, KPI y cadena de suministro",
    corto: "Trazabilidad y KPI",
    descripcion:
      "Códigos de barras, RFID y WMS, indicadores logísticos (OTIF, fill rate), cadena de suministro y logística inversa.",
    hue: 300,
    icono: "barcode",
  },
  {
    id: "seguridad",
    nombre: "Seguridad, sustancias peligrosas y medioambiente",
    corto: "Seguridad",
    descripcion:
      "Rotulado de sustancias peligrosas, señalética, Ley 16.744, manejo de carga, residuos y emergencias.",
    hue: 25,
    icono: "shield",
  },
  {
    id: "gestion",
    nombre: "Gestión de empresas, finanzas y personas",
    corto: "Gestión",
    descripcion:
      "Planificación estratégica, estados financieros, tributación y comercio exterior, remuneraciones y servicio al cliente.",
    hue: 280,
    icono: "briefcase",
  },
  {
    id: "didactica",
    nombre: "Didáctica, currículum y evaluación TP",
    corto: "Didáctica",
    descripcion:
      "Competencias laborales, gestión curricular, estrategias metodológicas, evaluación y uso de herramientas digitales en el aula.",
    hue: 340,
    icono: "graduation",
  },
];

export const AREA_POR_ID = Object.fromEntries(AREAS.map((a) => [a.id, a])) as Record<AreaId, Area>;

export const areaAccent = (hue: number) => `oklch(0.52 0.15 ${hue})`;
export const areaSoft = (hue: number) => `oklch(0.96 0.03 ${hue})`;
