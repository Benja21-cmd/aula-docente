export interface Specialty {
  id: string;
  name: string;
  level: string;
  active: boolean;
}

export interface StudyCard {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  years: number[];
}

export interface SyllabusArea {
  id: string;
  code: string;
  title: string;
  description: string;
  weight: string;
  progress: number;
  questionCount: number;
  yearsCovered: string;
  cards: StudyCard[];
}

export interface PracticeQuestion {
  id: string;
  areaId: string;
  year: number;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const SPECIALTIES: Specialty[] = [
  { id: "logistica-tp", name: "Logística", level: "Liceo Técnico Profesional", active: true },
  { id: "administracion-tp", name: "Administración", level: "Liceo Técnico Profesional", active: false },
  { id: "matematica-media", name: "Matemática", level: "Enseñanza Media", active: false },
  { id: "lenguaje-basica", name: "Lenguaje y Comunicación", level: "Enseñanza Básica", active: false },
];

export const SYLLABUS_AREAS: SyllabusArea[] = [
  {
    id: "bodegas",
    code: "Eje 1",
    title: "Gestión de Bodegas e Inventarios",
    description: "Recepción, almacenamiento, control de stock, métodos FIFO/LIFO y clasificación ABC.",
    weight: "30% de la prueba",
    progress: 72,
    questionCount: 42,
    yearsCovered: "2018–2024",
    cards: [
      {
        id: "b1",
        title: "Clasificación ABC de inventarios",
        summary: "Prioriza el control según el impacto económico de cada SKU aplicando el principio de Pareto.",
        keyPoints: [
          "Categoría A: ~20% de ítems que concentran ~80% del valor.",
          "Categoría B: control intermedio y revisión periódica.",
          "Categoría C: alto volumen de ítems de bajo costo unitario.",
        ],
        years: [2019, 2021, 2023, 2024],
      },
      {
        id: "b2",
        title: "Métodos de rotación FIFO y FEFO",
        summary: "Define el orden de salida de mercadería para reducir mermas y obsolescencia.",
        keyPoints: [
          "FIFO: primero en entrar, primero en salir.",
          "FEFO: primero en vencer, primero en salir (clave en perecibles).",
        ],
        years: [2018, 2020, 2022, 2024],
      },
    ],
  },
  {
    id: "abastecimiento",
    code: "Eje 2",
    title: "Abastecimiento y Compras",
    description: "Evaluación de proveedores, punto de reorden, órdenes de compra y stock de seguridad.",
    weight: "25% de la prueba",
    progress: 48,
    questionCount: 36,
    yearsCovered: "2018–2024",
    cards: [
      {
        id: "a1",
        title: "Punto de reorden y stock de seguridad",
        summary: "Evita quiebres de stock calculando cuándo emitir un nuevo pedido según demanda y lead time.",
        keyPoints: [
          "Punto de reorden = (Demanda diaria × Lead time) + Stock de seguridad.",
          "El stock de seguridad absorbe variaciones de demanda o retrasos.",
        ],
        years: [2019, 2022, 2024],
      },
    ],
  },
  {
    id: "transporte",
    code: "Eje 3",
    title: "Transporte y Distribución",
    description: "Ruteo, cubicaje, consolidación de carga, documentos de despacho e Incoterms.",
    weight: "25% de la prueba",
    progress: 30,
    questionCount: 34,
    yearsCovered: "2018–2024",
    cards: [
      {
        id: "t1",
        title: "Cubicaje y optimización de carga",
        summary: "Maximiza el uso del espacio útil en camiones y contenedores respetando límites de peso.",
        keyPoints: [
          "Relacionar volumen disponible (m³) con peso máximo permitido.",
          "Considerar apilabilidad y compatibilidad de la carga.",
        ],
        years: [2020, 2021, 2023, 2024],
      },
    ],
  },
  {
    id: "seguridad",
    code: "Eje 4",
    title: "Seguridad, Normativa y Didáctica TP",
    description: "Prevención de riesgos en bodega, ergonomía, normativa vigente y enseñanza basada en proyectos.",
    weight: "20% de la prueba",
    progress: 15,
    questionCount: 28,
    yearsCovered: "2018–2024",
    cards: [
      {
        id: "s1",
        title: "Seguridad en operación de grúa horquilla",
        summary: "Protocolos obligatorios para traslado seguro de pallets y señalética en pasillos.",
        keyPoints: [
          "Licencia clase D vigente y revisión previa del equipo.",
          "Respetar vías segregadas para peatones y límite de carga.",
        ],
        years: [2018, 2021, 2024],
      },
    ],
  },
];

export const SAMPLE_QUESTIONS: PracticeQuestion[] = [
  {
    id: "q-2024-01",
    areaId: "bodegas",
    year: 2024,
    prompt:
      "En una bodega de alimentos refrigerados, ¿qué criterio de salida de inventario asegura que los productos con fecha de caducidad más próxima se despachen primero?",
    options: ["Método LIFO", "Método FEFO", "Clasificación ABC", "Inventario cíclico"],
    correctIndex: 1,
    explanation:
      "FEFO (First Expired, First Out) prioriza la salida según la fecha de vencimiento, a diferencia de FIFO que solo considera la fecha de ingreso.",
  },
  {
    id: "q-2023-04",
    areaId: "abastecimiento",
    year: 2023,
    prompt:
      "Si un insumo tiene una demanda constante de 20 unidades diarias, un tiempo de reposición de 5 días y un stock de seguridad de 30 unidades, ¿cuál es su punto de reorden?",
    options: ["100 unidades", "120 unidades", "130 unidades", "150 unidades"],
    correctIndex: 2,
    explanation:
      "Punto de reorden = (20 × 5) + 30 = 130 unidades. Al llegar a ese nivel se debe emitir una nueva orden de compra.",
  },
  {
    id: "q-2024-09",
    areaId: "transporte",
    year: 2024,
    prompt:
      "¿Cuál es el documento tributario obligatorio en Chile para respaldar el traslado físico de mercaderías cuando aún no se emite la factura?",
    options: ["Nota de crédito", "Guía de despacho", "Orden de compra", "Packing list"],
    correctIndex: 1,
    explanation:
      "La Guía de Despacho respalda legalmente el traslado de bienes corporales muebles cuando la factura se emite posteriormente.",
  },
  {
    id: "q-2022-11",
    areaId: "seguridad",
    year: 2022,
    prompt:
      "Al diseñar una actividad práctica de cubicaje para estudiantes de 4° medio TP, ¿qué estrategia favorece mejor el aprendizaje significativo?",
    options: [
      "Dictar las fórmulas y evaluar memorización",
      "Simular un despacho real con cajas a escala y restricciones de peso",
      "Entregar un glosario de términos logísticos para resumir",
      "Proyectar un video sin guía de trabajo asociada",
    ],
    correctIndex: 1,
    explanation:
      "El aprendizaje basado en simulación de escenarios reales conecta el cálculo técnico con la toma de decisiones del puesto laboral.",
  },
  {
    id: "q-2021-07",
    areaId: "bodegas",
    year: 2021,
    prompt:
      "Según la clasificación ABC, ¿qué tipo de control corresponde aplicar a los productos de categoría A?",
    options: [
      "Control estricto, conteos frecuentes y pronósticos detallados",
      "Revisión anual y pedidos en grandes lotes sin seguimiento",
      "Almacenamiento en zonas de difícil acceso sin registro",
      "Eliminación automática del catálogo de inventario",
    ],
    correctIndex: 0,
    explanation:
      "Los artículos A representan la mayor parte del valor del inventario, por lo que requieren seguimiento continuo y alta exactitud.",
  },
  {
    id: "q-2020-15",
    areaId: "transporte",
    year: 2020,
    prompt:
      "¿Qué beneficio principal entrega la consolidación de cargas en la distribución urbana?",
    options: [
      "Aumentar el número de viajes vacíos por ruta",
      "Reducir el costo unitario de transporte y mejorar la ocupación del vehículo",
      "Eliminar la necesidad de documentación de despacho",
      "Duplicar el tiempo de preparación en bodega",
    ],
    correctIndex: 1,
    explanation:
      "Agrupar envíos compatibles en un mismo recorrido aprovecha mejor la capacidad del transporte y disminuye el costo por unidad entregada.",
  },
];