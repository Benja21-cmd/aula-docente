import type { AreaId } from "./areas";

export interface Ficha {
  id: string;
  titulo: string;
  resumen: string;
  puntos: string[];
  /** Fórmula o regla breve para memorizar. */
  recuerda?: string;
}

export const FICHAS: Record<AreaId, Ficha[]> = {
  almacenamiento: [
    {
      id: "recepcion",
      titulo: "Recepción conforme de mercadería",
      resumen:
        "Antes de ingresar algo al sistema se compara lo que llega con lo que se pidió y con lo que dice el documento.",
      puntos: [
        "Se cotejan tres cosas: orden de compra, guía de despacho o factura, y la mercadería física.",
        "Se revisa cantidad, estado del embalaje, lote y fecha de vencimiento.",
        "Solo se ingresa al sistema lo recibido conforme; las diferencias se registran y se reclaman al proveedor.",
        "Fill rate o nivel de cumplimiento = cantidad recibida ÷ cantidad solicitada × 100.",
      ],
      recuerda: "Documento, orden y bodega deben decir lo mismo. Si no, se registra la diferencia.",
    },
    {
      id: "capacidad",
      titulo: "Capacidad, utilización y capacidad ociosa",
      resumen: "Calcula cuánto cabe en la infraestructura y cuánto de eso se está usando.",
      puntos: [
        "Capacidad instalada = racks × niveles × posiciones por nivel × pallets por posición.",
        "Utilización (%) = pallets almacenados ÷ capacidad instalada × 100.",
        "Capacidad ociosa = capacidad instalada − pallets almacenados.",
        "Si el enunciado exige mantener, por ejemplo, 10 % libre, la capacidad útil es el 90 % de la instalada.",
      ],
      recuerda: "6 racks × 3 niveles × 8 posiciones × 2 pallets = 288; 120 ÷ 288 ≈ 42 %.",
    },
    {
      id: "racks",
      titulo: "Tipos de rack y rotación",
      resumen:
        "Cada sistema de almacenamiento facilita o impide cierto orden de salida. Hay que elegirlo según el producto.",
      puntos: [
        "Rack selectivo (convencional): acceso directo a cada pallet. Ideal con muchas referencias; la rotación la controla el operario.",
        "Rack dinámico o de flujo: se carga por un extremo y se retira por el otro. Asegura FIFO por diseño.",
        "Rack compacto (drive-in): se entra y se sale por el mismo frente. Es LIFO y sirve para pocas referencias con muchas unidades.",
        "Doble fondo: aprovecha mejor el espacio, pero el pallet del fondo no se alcanza directamente.",
        "Almacenamiento a piso o en bloque: pallet sobre pallet, sin estructura; solo con carga apilable y baja rotación.",
      ],
      recuerda: "Carga por un lado y descarga por el otro = FIFO asegurado.",
    },
    {
      id: "layout",
      titulo: "Layout y zonas de la bodega",
      resumen:
        "La ubicación de los productos busca reducir recorridos y hacer más seguro el trabajo.",
      puntos: [
        "Zonas típicas: recepción, almacenamiento, picking, preparación y despacho.",
        "Los productos de mayor rotación van más cerca del despacho y a una altura cómoda (zona media).",
        "Los productos pesados van abajo; los livianos y de baja rotación, arriba.",
        "En el cálculo de superficie del andén se consideran los pallets y, si el enunciado lo pide, los pasillos.",
      ],
    },
    {
      id: "crossdocking",
      titulo: "Cross-docking",
      resumen: "Los productos llegan, se reclasifican y salen sin pasar por el almacenamiento.",
      puntos: [
        "Reduce el stock almacenado y el tiempo de permanencia.",
        "Requiere coordinación exacta entre recepción y despacho.",
        "Es útil para productos perecibles y para consolidar pedidos por destino.",
      ],
    },
  ],
  cubicaje: [
    {
      id: "pallets",
      titulo: "Pallets estándar y unidad de carga",
      resumen: "Todo cálculo parte de las medidas del pallet que entrega el enunciado.",
      puntos: [
        "Europallet: 80 × 120 cm. Pallet ISO: 100 × 120 cm.",
        "La altura del pallet vacío (por ejemplo, 15 cm) se descuenta de la altura útil disponible.",
        "Pasar de unidades a pallets: unidades por caja → cajas por nivel → niveles → cajas por pallet.",
      ],
      recuerda:
        "Superficie del pallet ÷ superficie de la base de la caja, probando ambas orientaciones.",
    },
    {
      id: "cajas-nivel",
      titulo: "Cajas por nivel y niveles por pallet",
      resumen: "Se prueba cómo acomodar la caja sobre el pallet y cuántos pisos se pueden apilar.",
      puntos: [
        "Cajas por nivel: se calculan a lo largo y a lo ancho del pallet con números enteros (no se cortan cajas).",
        "Se prueba con la caja girada: a veces una orientación aprovecha mejor la superficie.",
        "Niveles = altura útil ÷ alto de la caja, redondeando hacia abajo.",
        "Se verifica el peso máximo por pallet y la resistencia a la compresión de las cajas inferiores.",
      ],
      recuerda: "Siempre redondea hacia abajo: media caja no existe.",
    },
    {
      id: "contenedores",
      titulo: "Contenedores y capacidad de transporte",
      resumen:
        "Se compara el volumen y el peso disponible con la carga, y se toma la restricción más exigente.",
      puntos: [
        "Contenedores comunes: de 20 y de 40 pies. Usa las medidas internas que entrega el enunciado.",
        "Hay dos límites: volumen (m³) y peso máximo. El que se alcance primero define cuánto cabe.",
        "Para saber cuántos contenedores se necesitan: carga total ÷ capacidad de cada uno, y se redondea hacia arriba.",
      ],
    },
    {
      id: "embalaje",
      titulo: "Embalaje y simbología de manipulación",
      resumen:
        "Los símbolos del embalaje indican cómo debe tratarse la carga durante el almacenamiento y el transporte.",
      puntos: [
        "Hay símbolos de manipulación como frágil, este lado arriba, mantener seco y límite de apilamiento.",
        "Un número de apilamiento máximo limita cuántas cajas iguales se pueden poner una sobre otra.",
        "El empaque primario contiene el producto; el secundario agrupa varias unidades; el terciario es el pallet con su film.",
      ],
    },
    {
      id: "unitarizacion",
      titulo: "Unitarización y packs",
      resumen: "Agrupar unidades en cajas y cajas en pallets facilita contar, mover y despachar.",
      puntos: [
        "Costo de armar un pack = solo los costos adicionales de preparación (mano de obra, insumos de armado), no el valor del producto.",
        "Revisa siempre en qué unidad te piden la respuesta: unidades, cajas, pallets o packs.",
      ],
    },
  ],
  inventarios: [
    {
      id: "abc",
      titulo: "Clasificación ABC",
      resumen:
        "Prioriza el control según la importancia económica de cada producto (principio de Pareto).",
      puntos: [
        "A: pocos productos que concentran la mayor parte del valor. Control estricto y conteos frecuentes.",
        "B: importancia intermedia. Control moderado.",
        "C: muchos productos de bajo valor. Control simple.",
        "Sirve también para ubicar: lo que más se mueve va más cerca del despacho.",
      ],
      recuerda: "Pocos productos (A) valen casi todo: ahí se pone el esfuerzo.",
    },
    {
      id: "toma",
      titulo: "Métodos de toma de inventario",
      resumen:
        "Hay varias formas de contar; la elección depende de cuántos productos hay y de qué se necesita lograr.",
      puntos: [
        "Inventario general o periódico: se cuenta todo en una fecha, normalmente deteniendo la operación.",
        "Inventario permanente: el registro se actualiza con cada movimiento.",
        "Inventario cíclico o rotativo: se cuentan grupos de productos a lo largo del año o del mes, sin detener la operación.",
        "Inventario selectivo: se cuentan productos elegidos, por ejemplo los de clase A.",
        "Mucho error de conteo: conviene un recuento de verificación (doble conteo) antes de ajustar.",
      ],
    },
    {
      id: "valorizacion",
      titulo: "Rotación y valorización: FIFO, FEFO, LIFO y PMP",
      resumen: "Se distingue el orden en que sale la mercadería y el valor con el que se registra.",
      puntos: [
        "FIFO (PEPS): primero en entrar, primero en salir.",
        "FEFO: primero en vencer, primero en salir. Es clave en alimentos y medicamentos.",
        "LIFO (UEPS): último en entrar, primero en salir.",
        "PMP: precio medio ponderado; el costo se recalcula con cada compra.",
        "Índice de rotación = costo de ventas ÷ inventario promedio.",
      ],
      recuerda: "FEFO mira la fecha de vencimiento, no la de ingreso.",
    },
    {
      id: "reorden",
      titulo: "Stock de seguridad, punto de reorden y lote económico",
      resumen: "Define cuándo y cuánto pedir para no quedarse sin stock ni acumular de más.",
      puntos: [
        "Punto de reorden = demanda diaria × lead time + stock de seguridad.",
        "El stock de seguridad cubre variaciones de la demanda o atrasos del proveedor.",
        "Lote económico (EOQ): la cantidad que minimiza la suma de costos de pedir y de mantener.",
        "Cantidad a pedir = stock objetivo − stock disponible (considerando lo que ya viene en camino).",
        "Lead time: tiempo entre emitir la orden y tener el producto disponible.",
      ],
      recuerda: "Pedido = lo que quieres tener − lo que ya tienes (y lo que viene en camino).",
    },
    {
      id: "proveedores",
      titulo: "Selección y evaluación de proveedores",
      resumen: "Se compara a los proveedores con criterios definidos antes de comprar.",
      puntos: [
        "Criterios habituales: precio, calidad, plazo de entrega (lead time), cumplimiento y condiciones de pago.",
        "Si todos cumplen calidad y condiciones, el factor decisivo es el que el enunciado destaca (por ejemplo, el plazo).",
        "Una orden de compra formaliza lo acordado: producto, cantidad, precio y fecha de entrega.",
      ],
    },
  ],
  despacho: [
    {
      id: "picking",
      titulo: "Picking y preparación de pedidos",
      resumen:
        "Retirar de la bodega justo lo que pide cada cliente, en el orden correcto y sin errores.",
      puntos: [
        "El picking list indica qué retirar y en qué ubicación; una ubicación como 5-2-3 se lee como pasillo-columna-nivel según el formato de la bodega.",
        "Para respetar FIFO o FEFO, la orden de picking debe mostrar el lote o la fecha de vencimiento.",
        "Tipos habituales: por pedido, por lote, por zona y por oleadas.",
        "El recorrido se ordena para evitar vueltas innecesarias.",
      ],
    },
    {
      id: "equipos",
      titulo: "Equipos de manipulación",
      resumen:
        "El equipo se elige por la altura de trabajo, el ancho del pasillo, el peso y el tipo de carga.",
      puntos: [
        "Transpaleta: traslado horizontal de pallets a baja altura.",
        "Apilador: eleva pallets a poca altura.",
        "Carretilla retráctil: trabaja en pasillos angostos y a mayor altura.",
        "Carretilla trilateral: para pasillos muy angostos (por ejemplo 1,6 m) y alturas de varios niveles.",
        "Grúa horquilla (contrapeso): versátil, pero necesita pasillos más anchos.",
      ],
      recuerda: "Pasillo muy angosto + mucha altura = carretilla trilateral.",
    },
    {
      id: "documentos",
      titulo: "Documentos de despacho",
      resumen:
        "Todo traslado de mercadería debe ir respaldado por documentos tributarios y, a veces, técnicos.",
      puntos: [
        "La guía de despacho respalda el traslado de bienes cuando no hay factura o esta se emite después.",
        "Debe identificar al emisor, al receptor, el detalle de los productos y el motivo del traslado.",
        "Las sustancias peligrosas deben ir acompañadas de documentación específica, como la hoja de datos de seguridad.",
      ],
    },
    {
      id: "planificacion",
      titulo: "Planificar el despacho",
      resumen: "Se combinan plazos, capacidad de los vehículos y costos.",
      puntos: [
        "El plazo de entrega suma los tiempos de cada etapa: producción, embalaje, preparación y transporte.",
        "La cantidad de camiones sale de dividir la carga total por la capacidad de cada vehículo, redondeando hacia arriba.",
        "A menor costo de transporte, se prefiere consolidar y llenar el vehículo.",
        "Al contar días de lead time, sigue la convención que indica el enunciado sobre si se incluye o no el día de llegada.",
      ],
    },
    {
      id: "etiquetas",
      titulo: "Etiquetado de cajas y pallets",
      resumen: "La etiqueta debe permitir identificar el contenido y manejarlo con seguridad.",
      puntos: [
        "Incluye producto, cantidad, lote o vencimiento y destinatario.",
        "En sustancias peligrosas se agrega el rótulo de peligro correspondiente a su clase.",
      ],
    },
  ],
  trazabilidad: [
    {
      id: "codigos",
      titulo: "Códigos de barras",
      resumen:
        "Cada código identifica un producto o una unidad logística y tiene una estructura fija.",
      puntos: [
        "EAN-13: 13 dígitos. Los primeros identifican al país o a la organización GS1 que asignó el código.",
        "UPC-A: 12 dígitos; UPC-E es su versión compacta para envases pequeños.",
        "DUN-14 / ITF-14: identifican cajas o unidades de despacho.",
        "GS1-128 y SSCC: permiten identificar unidades logísticas con datos adicionales, como lote y vencimiento.",
      ],
    },
    {
      id: "tecnologia",
      titulo: "RFID y WMS",
      resumen: "La tecnología reduce errores y acelera el control de inventario.",
      puntos: [
        "RFID: identifica por radiofrecuencia, sin necesidad de ver el código; requiere etiquetas, lectores y software.",
        "WMS: sistema de gestión de almacenes; controla ubicaciones, stock y movimientos en tiempo real.",
        "Un informe de inventario físico con WMS necesita comparar el stock del sistema con el conteo real.",
      ],
    },
    {
      id: "kpi",
      titulo: "Indicadores logísticos (KPI)",
      resumen: "Los KPI miden si la operación cumple lo prometido al cliente.",
      puntos: [
        "OTIF (on time, in full): pedidos entregados a tiempo y completos.",
        "Fill rate: porcentaje de la cantidad pedida que efectivamente se entrega.",
        "Perfect order: pedido entregado a tiempo, completo, sin daños y con documentación correcta.",
        "Exactitud de inventario: coincidencia entre el stock del sistema y el real.",
      ],
      recuerda: "OTIF = a tiempo y completo. Si falla una de las dos, el pedido no cuenta.",
    },
    {
      id: "cadena",
      titulo: "Cadena de suministro y logística inversa",
      resumen:
        "La cadena une a proveedores, producción, distribución y clientes; la inversa gestiona lo que vuelve.",
      puntos: [
        "Procesos de la cadena: planificar, abastecer, producir, distribuir y gestionar el retorno.",
        "Logística inversa: devoluciones, reparación, reutilización, reciclaje y disposición final.",
        "El operador logístico es una empresa que presta servicios de almacenamiento y distribución a terceros.",
      ],
    },
  ],
  seguridad: [
    {
      id: "peligrosas",
      titulo: "Sustancias peligrosas (NCh 2190)",
      resumen:
        "Las sustancias se clasifican en nueve clases y se identifican con rótulos y marcas.",
      puntos: [
        "Clase 1: explosivos. Clase 2: gases (2.1 inflamables). Clase 3: líquidos inflamables.",
        "Clase 4: sólidos inflamables o que reaccionan con agua. Clase 5: oxidantes y peróxidos.",
        "Clase 6: tóxicas (6.1) e infecciosas (6.2). Clase 7: radiactivas. Clase 8: corrosivas. Clase 9: misceláneas.",
        "No se pueden almacenar juntas sustancias incompatibles (por ejemplo, las que reaccionan con agua deben quedar lejos de ella).",
      ],
      recuerda: "6.2 es riesgo biológico: sustancias infecciosas.",
    },
    {
      id: "senaletica",
      titulo: "Señalética de seguridad (NCh 1410)",
      resumen: "El color de cada letrero indica el tipo de mensaje.",
      puntos: [
        "Rojo: prohibición y equipos contra incendio.",
        "Amarillo: advertencia o precaución frente a un riesgo.",
        "Azul: obligación, como usar un elemento de protección.",
        "Verde: condición segura, salida o primeros auxilios.",
      ],
    },
    {
      id: "ley16744",
      titulo: "Ley 16.744: accidentes del trabajo y enfermedades profesionales",
      resumen:
        "Establece el seguro obligatorio contra accidentes del trabajo y enfermedades profesionales.",
      puntos: [
        "Accidente del trabajo: el que ocurre por causa o con ocasión del trabajo.",
        "Accidente de trayecto: el ocurrido en el camino directo entre la casa y el trabajo.",
        "El trayecto deja de ser tal si se interrumpe o se desvía por motivos personales, como hacer trámites.",
        "Las empresas deben prevenir riesgos y contar con reglamento interno de higiene y seguridad.",
      ],
    },
    {
      id: "residuos",
      titulo: "Residuos y economía circular (Ley 20.920)",
      resumen: "La Ley REP promueve prevenir, reutilizar y reciclar antes de eliminar.",
      puntos: [
        "Jerarquía de manejo: prevenir, reutilizar, reciclar, valorizar y, al final, eliminar.",
        "Responsabilidad extendida del productor (REP): el productor se hace cargo de los residuos de sus productos prioritarios.",
        "Los residuos se separan en contenedores según el tipo; la NCh 3322 asigna un color a cada uno (por ejemplo, azul para papeles y rojo para residuos peligrosos).",
        "Reutilizar el papel por su otra cara es preferible a reciclarlo.",
      ],
      recuerda: "Primero evita, luego reutiliza, después recicla.",
    },
    {
      id: "carga",
      titulo: "Manejo manual de carga y ergonomía",
      resumen: "La Ley 20.949 limita el peso que una persona puede manipular a mano.",
      puntos: [
        "Hay un peso máximo por trabajador; la carga debe repartirse o manipularse con ayudas mecánicas si lo supera.",
        "Si el peso de cada caja y el límite lo permiten, se calcula cuántas unidades pueden ir en cada caja sin pasar el máximo.",
        "Principios ergonómicos: carga cerca del cuerpo, espalda recta, piernas flexionadas y evitar giros.",
      ],
    },
    {
      id: "emergencias",
      titulo: "Emergencias y plan de seguridad escolar",
      resumen:
        "En un sismo se actúa con calma, protegiéndose y siguiendo el plan del establecimiento.",
      puntos: [
        "El Plan Integral de Seguridad Escolar (PISE) define zonas seguras, vías de evacuación y responsables.",
        "Durante un sismo fuerte se protege a los estudiantes en un lugar seguro dentro del taller o sala; no se corre ni se sale de forma desordenada.",
        "Después se evacúa hacia la zona de seguridad externa si corresponde.",
      ],
    },
  ],
  gestion: [
    {
      id: "foda",
      titulo: "FODA y planificación estratégica",
      resumen: "Se analiza el entorno y la empresa para definir objetivos y estrategia.",
      puntos: [
        "FODA: Fortalezas y Debilidades son internas; Oportunidades y Amenazas son externas.",
        "Proceso: misión y visión, análisis del entorno, objetivos, estrategia (ventaja competitiva) y planes operativos.",
        "El control compara lo logrado con los objetivos para corregir desviaciones.",
        "Ventaja competitiva típica: liderazgo en costos, diferenciación o enfoque.",
      ],
      recuerda: "Lo de afuera (mercado, competencia, normas) es O o A. Lo de adentro es F o D.",
    },
    {
      id: "finanzas",
      titulo: "Estados financieros e indicadores",
      resumen: "Los estados financieros (NIIF) cuentan qué tiene, qué debe y qué ganó la empresa.",
      puntos: [
        "Balance: Activo = Pasivo + Patrimonio.",
        "Estado de resultados: ventas − costo de ventas = utilidad bruta; luego se restan gastos para llegar a la utilidad neta.",
        "Estado de flujos de efectivo: entradas y salidas de dinero.",
        "Estado de cambios en el patrimonio: cómo varió el patrimonio en el período.",
        "EBITDA: ganancias antes de intereses, impuestos, depreciaciones y amortizaciones.",
      ],
    },
    {
      id: "tributario",
      titulo: "Tributación y comercio exterior",
      resumen: "Los impuestos se calculan sobre bases distintas según el caso.",
      puntos: [
        "IVA: 19 %. El IVA de las compras es crédito y el de las ventas es débito.",
        "En una importación, los tributos se calculan sobre el valor aduanero (CIF): derecho ad valorem de 6 % y luego IVA sobre CIF más arancel.",
        "La factura y la guía de despacho son documentos tributarios; deben cumplir lo que exige el SII.",
        "Para exportar o importar se usan documentos como la declaración de ingreso o de salida.",
      ],
    },
    {
      id: "remuneraciones",
      titulo: "Remuneraciones, contratos y término de la relación laboral",
      resumen: "El sueldo líquido sale del sueldo imponible menos los descuentos legales.",
      puntos: [
        "Los descuentos previsionales (AFP y salud) se calculan sobre el sueldo imponible.",
        "Las horas extras se pagan con un recargo del 50 %.",
        "El contrato se escribe dentro de los plazos que fija el Código del Trabajo.",
        "Causales de término: por ejemplo, necesidades de la empresa, vencimiento del plazo o mutuo acuerdo.",
        "La indemnización por años de servicio considera 30 días por año, con un tope de 11 años.",
      ],
    },
    {
      id: "clientes",
      titulo: "Servicio al cliente y herramientas de gestión",
      resumen: "Conocer al cliente permite atenderlo y fidelizarlo mejor.",
      puntos: [
        "Se segmenta la cartera de clientes por criterios como frecuencia de compra, monto o tipo de cliente.",
        "Estrategias de fidelización buscan que el cliente compre más veces.",
        "Gantt: programa actividades en el tiempo. Pareto: prioriza causas por su impacto. PERT y ruta crítica: analizan dependencias y duración del proyecto.",
      ],
    },
  ],
  didactica: [
    {
      id: "competencias",
      titulo: "Competencias laborales y aprendizajes esperados",
      resumen:
        "En la formación técnico-profesional se aprende lo que se necesita para desempeñarse en el trabajo.",
      puntos: [
        "Un aprendizaje esperado con enfoque de competencias describe qué hace el estudiante, con qué conocimientos y en qué contexto laboral.",
        "La competencia tiene dimensiones: conocimientos, habilidades y actitudes.",
        "Los aprendizajes esperados se evalúan con criterios observables, no solo con memoria.",
      ],
      recuerda:
        "Hacer algo concreto, en un contexto laboral, con criterios que se puedan observar.",
    },
    {
      id: "curriculum",
      titulo: "Gestión curricular",
      resumen: "El currículum se concreta en tres niveles: nacional, institucional y de aula.",
      puntos: [
        "Macro: bases curriculares y planes y programas a nivel nacional.",
        "Meso: decisiones del establecimiento, como el proyecto educativo y la contextualización.",
        "Micro: lo que hace el docente en el aula, como el análisis didáctico y la planificación.",
        "Principios como la pertinencia piden ajustar la enseñanza al contexto productivo y a los estudiantes.",
        "El sector productivo aporta información para actualizar y contextualizar las especialidades.",
      ],
    },
    {
      id: "diseno",
      titulo: "Planificación y análisis didáctico",
      resumen: "Antes de enseñar, el docente analiza qué debe lograrse y cómo lo va a comprobar.",
      puntos: [
        "Se parte del aprendizaje esperado y de los criterios de evaluación.",
        "La estrategia de evaluación se define durante el diseño, antes de elegir las actividades.",
        "La contextualización didáctica convierte los programas de estudio en unidades con sentido para los estudiantes.",
      ],
    },
    {
      id: "estrategias",
      titulo: "Estrategias metodológicas para la educación técnico-profesional",
      resumen: "Se elige la estrategia según el tipo de aprendizaje que se quiere lograr.",
      puntos: [
        "Proyectos: integran saberes de distintas áreas y producen algo concreto.",
        "Estudio de casos y resolución de problemas: analizan situaciones reales del trabajo.",
        "Simulación y juego de roles: ensayan decisiones y comportamientos sin riesgo.",
        "Demostración y taller práctico: sirven para procedimientos y técnicas.",
        "Aprendizajes procedimentales se abordan mejor con práctica guiada que con exposición.",
      ],
    },
    {
      id: "evaluacion",
      titulo: "Evaluación y retroalimentación",
      resumen: "Evaluar sirve para mejorar el aprendizaje, no solo para calificar.",
      puntos: [
        "Rúbrica: describe niveles de desempeño por criterio. Lista de cotejo: verifica si algo se cumple o no.",
        "Para evaluar un desempeño práctico se usan instrumentos de observación.",
        "Retroalimentación efectiva: específica, a tiempo y orientada a qué hacer para mejorar.",
        "Los errores de los estudiantes se usan para detectar qué contenido hay que reforzar.",
        "Antes de resolver un ejercicio los estudiantes deben dominar los conocimientos previos que este exige.",
      ],
      recuerda: "El error es información: dice qué hay que reforzar.",
    },
    {
      id: "tic",
      titulo: "Herramientas digitales en el aula",
      resumen: "La herramienta se escoge por la función que se necesita, no por moda.",
      puntos: [
        "Compartir y editar documentos en tiempo real: suites de trabajo colaborativo en la nube.",
        "Crear contenidos interactivos (infografías, presentaciones): herramientas de diseño y presentación.",
        "Participación y concursos en clase: herramientas de preguntas y votación en vivo.",
        "Se valida la fuente de la información antes de usarla; una fuente primaria es la que entrega el dato original.",
      ],
    },
  ],
};
