import type { Ficha } from "../study";

/**
 * Fichas de estudio de Administración, mención Recursos Humanos.
 * Redactadas para quien no viene del mundo laboral o contable: primero la idea,
 * después la regla y, cuando hay números, la forma de calcularlos.
 * Normas revisadas en fuentes oficiales (Dirección del Trabajo, SII, SUSESO,
 * Superintendencia de Pensiones, SENCE, BCN) a diciembre de 2026.
 */
export const FICHAS_RH: Record<string, Ficha[]> = {
  /* ───────────── Planificación, estructura y herramientas de gestión ───────────── */
  estrategia: [
    {
      id: "planificacion",
      titulo: "Planificación estratégica: misión, visión, valores y objetivos",
      resumen:
        "Antes de actuar, una empresa define quién es, a dónde quiere llegar y cómo sabrá que avanza.",
      puntos: [
        "Misión: la razón de ser. Responde qué hace la empresa, para quién y cómo.",
        "Visión: la imagen de futuro, a dónde quiere llegar a largo plazo. Es donde se fijan los estándares que quiere cumplir.",
        "Valores: los principios que guían la conducta de todos. Si una institución quiere que sus colaboradores incluyan la diversidad y la inclusión, eso se declara en los valores.",
        "Objetivos estratégicos: resultados concretos y medibles que la empresa se propone lograr para cumplir su misión. Cada objetivo necesita una meta (cuánto) y un plazo (cuándo).",
        "Si la misión no se parece a la realidad del mercado (por ejemplo, prometer ser la mejor y la más barata a la vez), lo que corresponde es reorientar los objetivos hacia lo que el mercado permite.",
        "El análisis FODA ordena el punto de partida: fortalezas y debilidades (dentro de la empresa), oportunidades y amenazas (fuera de ella).",
      ],
      recuerda:
        "Misión = qué somos. Visión = qué queremos ser. Valores = cómo actuamos. Objetivos = qué lograremos y cuándo.",
    },
    {
      id: "estructura",
      titulo: "Estructuras organizacionales",
      resumen:
        "La estructura es el mapa de quién manda a quién y cómo se agrupan las tareas. Cada tipo sirve para una situación distinta.",
      puntos: [
        "Lineal: una sola cadena de mando de arriba hacia abajo. Sirve para empresas pequeñas, con pocos servicios y decisiones centralizadas en la gerencia.",
        "Funcional: se agrupa por función (finanzas, marketing, operaciones, personas). Es la más usada en organizaciones grandes con tareas estables, como una institución de asesoría legal y social con 300 trabajadores.",
        "Por producto o divisional: cada línea de producto o mercado tiene su propia unidad. Calza cuando la empresa descubre un nicho y organiza todo en torno a ese producto.",
        "Matricial: cada persona responde a dos jefaturas, la de su especialidad y la del proyecto. Es típica de consultoras con equipos especializados que arman soluciones a medida.",
        "Pista para reconocerla en una pregunta: pocas áreas y gerente que decide todo → lineal; áreas por especialidad → funcional; un producto o nicho → por producto; especialistas que se reparten en proyectos → matricial.",
      ],
      recuerda:
        "Una jefatura → lineal. Por especialidad → funcional. Por producto → divisional. Dos jefaturas → matricial.",
    },
    {
      id: "herramientas",
      titulo: "Herramientas para organizar tareas y controlar la calidad",
      resumen:
        "Cada herramienta responde una pregunta distinta. La clave es elegir la que corresponde a lo que se necesita saber.",
      puntos: [
        "Diagrama de Gantt: barras en un calendario. Muestra qué tarea se hace, cuándo empieza, cuándo termina y quién la hace. Sirve para planificar y seguir los plazos de una obra o proyecto.",
        "Ruta crítica (CPM o PERT): encuentra la cadena de tareas que no admite atrasos. Si una tarea de esa ruta se demora, todo el proyecto se demora. Sirve para coordinar tareas que dependen unas de otras.",
        "Diagrama de hitos: marca solo los eventos clave y sus fechas (por ejemplo, las metas del año de un equipo de ventas).",
        "Tablero Scrum o Kanban: columnas como 'por hacer, en curso, hecho'. Organiza tareas por persona en equipos de trabajo ágil.",
        "Diagrama de Pareto: ordena las causas de un problema de mayor a menor. Muestra que pocas causas (cerca del 20 %) provocan la mayor parte de los efectos (cerca del 80 %), para priorizar qué corregir primero.",
        "Checklist o lista de verificación: registra si cada paso de un proceso se cumplió. Sirve para controlar la calidad de un servicio, como las revisiones previas a un vuelo.",
        "Diagrama de Ishikawa o espina de pescado: busca las causas de un problema agrupadas por categorías.",
      ],
      recuerda:
        "¿Cuándo? → Gantt. ¿Qué no puede atrasarse? → ruta crítica. ¿Qué corregir primero? → Pareto. ¿Se cumplió el paso? → checklist.",
    },
    {
      id: "indicadores",
      titulo: "Indicadores y cuadro de mando",
      resumen:
        "Lo que no se mide no se puede mejorar. Los indicadores convierten un objetivo en un número que se puede seguir.",
      puntos: [
        "Un indicador (KPI) es una medida con nombre, fórmula y meta. Debe estar ligado a un objetivo concreto.",
        "Tasa de variación = (valor final − valor inicial) ÷ valor inicial × 100. Sirve para medir cuánto creció o cayó la producción, las ventas o la dotación.",
        "Balanced scorecard (cuadro de mando integral): mira la empresa desde cuatro perspectivas: financiera, clientes, procesos internos, y aprendizaje y crecimiento. Es la herramienta si el objetivo es, por ejemplo, mejorar el servicio al cliente con comunicación rápida y eficaz.",
        "Evaluación de desempeño: proceso sistemático y periódico que estima, de forma cuantitativa y cualitativa, qué tan eficaces son las personas en sus cargos.",
        "Gestión del cambio: cuando se hace una reingeniería, la resistencia al cambio se previene evaluando antes las oportunidades estratégicas y comunicando con las personas afectadas.",
      ],
      recuerda: "Un indicador necesita fórmula, meta y plazo. El BSC mira cuatro perspectivas.",
    },
    {
      id: "marketing",
      titulo: "Clientes, mercado y estrategia competitiva",
      resumen:
        "Una empresa vende mejor cuando sabe a quién le vende y cómo se diferencia de las demás.",
      puntos: [
        "Segmentar es dividir el mercado en grupos parecidos. Se usan variables geográficas (dónde viven), demográficas (edad, ocupación), psicográficas (estilo de vida) y de conducta (frecuencia de compra).",
        "Clasificar clientes por frecuencia y satisfacción: habituales y satisfechos (fieles), de compra ocasional, nuevos. Cada grupo requiere acciones distintas.",
        "Estrategias genéricas de Porter: liderazgo en costos (competir con el precio más bajo), diferenciación (ofrecer algo único) y enfoque (especializarse en un nicho). También se pueden combinar.",
        "Fidelizar es conseguir que el cliente vuelva: descuentos por compras futuras, tarjetas preferentes, buen trato.",
        "Un buen servicio al cliente es accesible (fácil de contactar y de llegar), escucha el reclamo y explica con claridad las condiciones de la oferta.",
        "Distinguir al cliente según lo que busca: si quien compra se enfoca en las características del producto, la comunicación debe centrarse en esas características.",
      ],
    },
  ],

  /* ───────────── Constitución de empresas y trámites en el SII ───────────── */
  sociedades: [
    {
      id: "tipos",
      titulo: "Tipos de sociedad y cuál conviene",
      resumen:
        "Elegir el tipo de sociedad depende de cuántas personas participan, si entra capital de terceros y cuánto riesgo asumen los dueños.",
      puntos: [
        "Empresa individual: un solo dueño que responde con todo su patrimonio personal.",
        "EIRL (empresa individual de responsabilidad limitada): un solo dueño, con un patrimonio separado del personal. No admite socios ni aportes de capital de terceros.",
        "Sociedad de responsabilidad limitada (Ltda.): de 2 hasta 50 socios; cada uno responde hasta el monto de su aporte. Es común en consultoras o estudios formados por pocos profesionales que se conocen.",
        "Sociedad por acciones (SpA): puede formarla una sola persona o muchas. Sus estatutos son flexibles y es fácil sumar inversionistas. Es muy usada por emprendedores que quieren formalizarse rápido y emitir facturas.",
        "Sociedad anónima (S.A.): el capital se divide en acciones, tiene directorio y está pensada para empresas grandes o que buscan mucho capital.",
        "Sociedad en comandita: tiene dos tipos de socios. Los gestores administran y responden con todo su patrimonio; los comanditarios solo aportan capital y responden hasta ese aporte. Si el capital está dividido en acciones es en comandita por acciones.",
        "Sociedad anónima de garantía recíproca: su objetivo es entregar garantías a emprendedores y pymes para que accedan a crédito.",
      ],
      recuerda:
        "Un dueño, sin socios → EIRL. Pocos socios → Ltda. Rapidez y flexibilidad → SpA. Mucho capital → S.A.",
    },
    {
      id: "constitucion",
      titulo: "Pasos para constituir una empresa",
      resumen:
        "Una empresa nace en un orden: primero se crea legalmente, después se registra y al final se obtienen los permisos para operar.",
      puntos: [
        "1.º Constituir la sociedad: se firman los estatutos (escritura pública o, en el sistema en línea Tu Empresa en un Día, un documento con firma electrónica).",
        "2.º Inscribir la sociedad en el Registro de Comercio y publicar un extracto en el Diario Oficial. Si no se inscribe, la sociedad no puede iniciar actividades.",
        "3.º Iniciar actividades y obtener el RUT en el Servicio de Impuestos Internos (SII).",
        "4.º Obtener los permisos de las entidades según el rubro, como la patente municipal.",
        "Orden que usan las pruebas: constituir → inscribir → iniciar actividades → RUT → permisos del rubro.",
        "Un error típico es publicar la constitución en el Diario Oficial pero no inscribir la sociedad: sin inscripción no se pueden iniciar actividades.",
        "En una de las pruebas se rechazó una constitución porque el representante legal residía fuera del país.",
      ],
      recuerda: "Crear → inscribir y publicar → iniciar actividades y RUT → permisos.",
    },
    {
      id: "sii",
      titulo: "Trámites en el SII: inicio, cambios y término de giro",
      resumen:
        "El SII es el registro de todo contribuyente. Cada cambio importante de la empresa se avisa dentro de un plazo.",
      puntos: [
        "Inicio de actividades: se informa dentro de los 2 meses siguientes a la primera actividad que genera impuestos. Es una declaración jurada y no tiene costo.",
        "Giro: es la actividad económica de la empresa. Ampliar o cambiar el giro, cambiar el domicilio o abrir una sucursal son modificaciones que se avisan al SII. Según la guía de formalización del SII, el plazo es de 15 días hábiles desde el cambio, y las pruebas consideran que avisar después de ese plazo es motivo de rechazo.",
        "Verificación de actividad: el SII va a terreno a comprobar que el negocio existe, normalmente cuando se pedirá timbrar documentos con derecho a crédito fiscal de IVA. En las pruebas, una comercializadora de abarrotes debe pasar por ella; las asesorías profesionales, el transporte y las microempresas familiares no.",
        "Término de giro: es el aviso de que se dejó de ejercer la actividad. Se hace cuando el contribuyente deja de estar afecto a impuestos de primera categoría o cuando una empresa individual cierra para transformarse en sociedad. No se hace por dejar solo una de varias actividades (eso es modificar el giro) ni por quienes solo tienen rentas de segunda categoría.",
        "Cambiar de giro dentro de la empresa o ampliar el giro no es cerrar la empresa: es una modificación, no un término.",
      ],
      recuerda:
        "Inicio: 2 meses. Cambios (giro, domicilio): 15 días hábiles. Término de giro: cierre total o dejar de estar afecto a primera categoría.",
    },
    {
      id: "regimen",
      titulo: "Categorías de renta y régimen tributario",
      resumen: "Las personas y empresas pagan impuesto a la renta según de dónde viene el ingreso.",
      puntos: [
        "Primera categoría: rentas de empresas, comercio, industria y negocios. Las paga la empresa.",
        "Segunda categoría: rentas del trabajo, como sueldos y honorarios de profesionales. Quien trabaja solo, como un peluquero que atiende sin socios, puede tributar así.",
        "Si el dueño de una peluquería recibe una herencia y abre dos sucursales, está ampliando su negocio: debe ampliar el giro y avisar al SII.",
        "Al iniciar actividades se elige un régimen tributario (por ejemplo, el régimen general o el Pro Pyme) dentro de los 2 meses siguientes; si no se elige, el SII asigna uno.",
      ],
    },
  ],

  /* ───────────── Contratos de trabajo y subcontratación ───────────── */
  contratos: [
    {
      id: "contrato",
      titulo: "El contrato individual de trabajo: qué debe cumplir",
      resumen:
        "El contrato es un acuerdo escrito entre una persona y su empleador: ella presta un servicio bajo dependencia y recibe una remuneración.",
      puntos: [
        "Para que exista contrato debe haber acuerdo sobre el servicio que se presta y la remuneración que se paga. Ese es el requisito de fondo.",
        "Debe escriturarse y firmarse en dos ejemplares dentro de 15 días desde que la persona empieza a trabajar (5 días si el contrato dura menos de 30 días).",
        "Tiene contenido mínimo: lugar y fecha, datos de las partes, servicio y lugar de trabajo, remuneración y forma de pago, jornada, duración del contrato.",
        "El empleador debe registrar el contrato en el sitio de la Dirección del Trabajo (portal Mi DT) dentro de los 15 días hábiles siguientes a su firma.",
        "Si el trabajador se niega a firmar, el empleador envía el contrato a la Inspección del Trabajo, que lo requiere a firmar. No se anula el contrato ni se modifica por la sola negativa.",
        "Los cambios en sueldo, jornada o funciones se hacen por escrito, en un anexo del contrato. Un bono voluntario con cargo a utilidades, en cambio, no obliga a modificar el contrato.",
        "Quien tiene entre 15 y 17 años puede trabajar con autorización de sus padres, de forma compatible con sus estudios.",
      ],
      recuerda:
        "Acuerdo de servicio y sueldo. Firma en 15 días. Registro en la DT en 15 días hábiles.",
    },
    {
      id: "tipos-contrato",
      titulo: "Contrato indefinido, a plazo fijo, por obra y a honorarios",
      resumen:
        "Cada modalidad responde a una necesidad distinta de la empresa. La pregunta casi siempre pide elegir la correcta según el caso.",
      puntos: [
        "Indefinido: no tiene fecha de término. Solo termina por una causal legal. Se usa para cargos permanentes.",
        "A plazo fijo: tiene fecha de inicio y de término. Dura como máximo 1 año; 2 años si la persona es gerente o tiene título profesional o técnico de una institución de educación superior reconocida.",
        "Se puede renovar una sola vez. La segunda renovación lo transforma en indefinido. También pasa a indefinido si el trabajador sigue trabajando con conocimiento del empleador después del vencimiento.",
        "Un plazo fijo que cubre una licencia médica o un permiso de otra persona se puede prolongar una vez; la segunda prolongación lo vuelve indefinido.",
        "Por obra o faena: dura lo que dure la obra o el servicio. No tiene una fecha de término fijada, su foco está en el producto o servicio que se entrega. Es la modalidad típica de la construcción.",
        "A honorarios: no es contrato de trabajo. Se rige por el derecho civil porque no existe vínculo de subordinación o dependencia. Se usa para servicios puntuales de una persona independiente, como un estudio específico para una empresa.",
        "De aprendizaje: combina trabajo y formación bajo un programa. Dura como máximo 2 años y es para menores de 21 años; para personas con discapacidad no se aplica el límite de edad.",
        "Contrato a prueba: el período de prueba no cambia las reglas de la firma. Igual debe firmarse y registrarse.",
      ],
      recuerda:
        "Plazo fijo: 1 año (2 si es profesional o gerente), una renovación y a la segunda es indefinido.",
    },
    {
      id: "subcontratacion",
      titulo: "Subcontratación y empresas de servicios transitorios (Ley 20.123)",
      resumen:
        "Cuando una empresa contrata a otra para que haga una obra o servicio con sus propios trabajadores, las responsabilidades se reparten entre las dos.",
      puntos: [
        "Hay subcontratación cuando una empresa principal encarga a un contratista una obra o servicio, y los trabajadores dependen del contratista.",
        "Regla general: la empresa principal es solidariamente responsable de las obligaciones laborales y previsionales de los trabajadores del contratista. El trabajador puede demandar a todas las empresas de la cadena (principal, contratista y subcontratista).",
        "Derecho de información: la empresa principal puede exigir al contratista que acredite que paga sueldos y cotizaciones.",
        "Derecho de retención: si el contratista no acredita el pago, la principal puede retener lo que le debe y pagar directamente a los trabajadores. Si ejerce ambos derechos, su responsabilidad pasa de solidaria a subsidiaria.",
        "Seguridad: la empresa principal debe velar por las condiciones de seguridad de todos los que trabajan en su faena, también los subcontratados. Si faltan los implementos de seguridad, el trabajador subcontratado puede exigirlos o denunciar.",
        "Empresa de servicios transitorios (EST): pone trabajadores a disposición de una usuaria para tareas temporales (reemplazos, aumentos de actividad, proyectos nuevos). La usuaria cuenta a esas trabajadoras para obligaciones como la sala cuna.",
        "Sala cuna: las empresas con 20 o más trabajadoras deben dar el beneficio a quienes tienen hijos menores de 2 años; en la prueba se cuentan las trabajadoras de la EST y se les paga el gasto de la sala cuna a todas.",
      ],
      recuerda: "Sin información y retención: solidaria. Con información y retención: subsidiaria.",
    },
    {
      id: "otras-modalidades",
      titulo: "Teletrabajo, sindicatos y otras reglas del vínculo laboral",
      resumen: "Reglas que aparecen en los casos sobre contratos y relaciones laborales.",
      puntos: [
        "Trabajo a distancia y teletrabajo (Ley 21.220): se pacta por escrito y es voluntario. Aplica a quien presta servicios total o parcialmente fuera de la empresa, por ejemplo con medios tecnológicos desde un lugar acordado. Sirve para cargos como un vendedor de seguros que atiende por teléfono o computador. No es teletrabajo un vendedor que recorre puntos de la ciudad ni un reponedor que debe estar en la tienda.",
        "Quien trabaja a distancia tiene derecho a desconexión: al menos 12 horas continuas en cada 24 en que no está obligado a responder.",
        "Sindicato (Ley 19.759): organización de trabajadores para representarlos, negociar colectivamente y mejorar sus condiciones, incluso formando instituciones como cooperativas o mutuales, o participando en programas de prevención. No puede exigir el despido de un trabajador por no pagar cuotas.",
        "Distribución de la jornada: se puede pactar una distribución distinta cada semana siempre que se cumpla la jornada semanal y se respeten los límites diarios.",
      ],
    },
  ],

  /* ───────────── Remuneraciones, liquidaciones y finiquitos ───────────── */
  remuneraciones: [
    {
      id: "liquidacion",
      titulo: "Cómo leer una liquidación de sueldo",
      resumen:
        "La liquidación es el documento que explica de qué está hecho el pago del mes. Se lee de arriba hacia abajo: lo que se gana, lo que se descuenta y lo que queda.",
      puntos: [
        "Haberes: lo que la persona gana. Se dividen en imponibles y no imponibles.",
        "Haberes imponibles: sueldo base, gratificación, horas extras, comisiones y bonos de producción. Sobre ellos se calculan las cotizaciones.",
        "Haberes no imponibles: asignación familiar, colación, movilización y viáticos. No pagan cotizaciones.",
        "Total haberes = total imponible + total no imponible.",
        "Descuentos legales: AFP, salud, seguro de cesantía e impuesto único. Después pueden venir otros descuentos como anticipos o préstamos.",
        "Sueldo líquido (o alcance líquido) = total haberes − total descuentos.",
        "Lo imponible y lo tributable no son lo mismo: la renta tributable es la imponible menos los descuentos previsionales. Sobre esa se calcula el impuesto.",
      ],
      recuerda: "Líquido = haberes (imponibles + no imponibles) − descuentos.",
    },
    {
      id: "cotizaciones",
      titulo: "Cotizaciones previsionales: AFP, salud y cesantía",
      resumen:
        "Todo trabajador dependiente aporta una parte de su renta imponible para su pensión, su salud y su protección ante la cesantía.",
      puntos: [
        "AFP: 10 % de la renta imponible para la cuenta de ahorro de pensiones, más una comisión que cobra cada AFP (el enunciado la entrega).",
        "Salud: 7 % de la renta imponible, para Fonasa o para una isapre.",
        "Seguro de cesantía: 0,6 % de la renta imponible si el contrato es indefinido. En plazo fijo o por obra, el trabajador no paga nada.",
        "Todo se calcula sobre la renta imponible, no sobre el total de haberes. Los haberes no imponibles quedan fuera.",
        "Existe un tope imponible expresado en UF, así que rentas muy altas se calculan sobre ese tope.",
        "Total descuentos previsionales del trabajador = AFP + salud + cesantía.",
        "Además, el empleador paga aportes propios que no se descuentan al trabajador: cesantía, seguro de invalidez y sobrevivencia, mutual de la ley de accidentes del trabajo y, desde la reforma de pensiones, un aporte adicional a pensión que aumenta de forma gradual.",
      ],
      recuerda:
        "Descuentos previsionales = AFP (10 % + comisión) + salud (7 %) + cesantía (0,6 % si es indefinido).",
    },
    {
      id: "cesantia",
      titulo: "Seguro de cesantía según el tipo de contrato",
      resumen: "El seguro de cesantía se financia distinto si el contrato es indefinido o a plazo.",
      puntos: [
        "Indefinido: el trabajador aporta 0,6 % y el empleador 2,4 %. De ese 2,4 %, un 1,6 % va a la cuenta individual del trabajador y un 0,8 % al Fondo de Cesantía Solidario. En total es un 3 %.",
        "Plazo fijo, por obra o faena: el trabajador no aporta y el empleador cotiza el 3 % de la renta imponible (2,8 % a la cuenta individual y el resto al Fondo Solidario).",
        "Si un contrato a plazo pasa a ser indefinido, el aporte del empleador baja de 3 % a 2,4 % y nace la cotización del trabajador de 0,6 %.",
        "El 0,6 % del trabajador se calcula sobre la renta imponible con un tope de 135,2 UF.",
        "Para cobrar el seguro tras un contrato a plazo fijo o por obra se necesitan al menos 5 cotizaciones mensuales.",
      ],
      recuerda:
        "Indefinido: 0,6 % trabajador y 2,4 % empleador. Plazo fijo: 3 % todo del empleador.",
    },
    {
      id: "impuesto-unico",
      titulo: "Impuesto único de segunda categoría",
      resumen:
        "Es el impuesto a los sueldos. Crece de a poco: quien gana poco no paga y quien gana mucho paga un porcentaje mayor sobre la parte alta.",
      puntos: [
        "Paso 1. Calcular la base: renta imponible − descuentos previsionales (AFP, salud y cesantía). Esa es la renta tributable.",
        "Paso 2. Pasarla a UTM: base ÷ valor de la UTM del mes.",
        "Paso 3. Buscar en la tabla el tramo donde cae esa cantidad de UTM.",
        "Paso 4. Impuesto = base × factor − cantidad a rebajar. Si la tabla viene en UTM, el resultado se multiplica por el valor de la UTM; si viene en pesos, se calcula directo.",
        "Tabla del SII: hasta 13,5 UTM exento; 13,5–30 UTM factor 4 % (rebaja 0,54); 30–50 factor 8 % (1,74); 50–70 factor 13,5 % (4,49); 70–90 factor 23 % (11,14); 90–120 factor 30,4 % (17,80); 120–310 factor 35 % (23,32); sobre 310 factor 40 % (38,82).",
        "Si la base es menor a 13,5 UTM, el impuesto es cero.",
        "El impuesto único se descuenta de la liquidación, pero no es una cotización previsional: se paga al SII.",
      ],
      recuerda: "Base = imponible − AFP − salud − cesantía. Impuesto = base × factor − rebaja.",
    },
    {
      id: "horas-extras",
      titulo: "Jornada y horas extras",
      resumen: "Todo lo que se trabaja sobre la jornada ordinaria se paga con un recargo.",
      puntos: [
        "La jornada ordinaria máxima ha ido bajando con la Ley 21.561: 45 horas semanales hasta abril de 2024, 44 horas luego, 42 horas desde abril de 2026 y 40 horas en 2028. Las pruebas de 2018 a 2024 usan 45 horas; lo que dice el enunciado manda.",
        "Valor de la hora ordinaria = sueldo mensual ÷ 30 × 7 ÷ horas semanales de la jornada.",
        "Hora extra = valor de la hora ordinaria × 1,5, es decir, con un 50 % de recargo.",
        "Se pueden pactar hasta 2 horas extras por día, por escrito y por períodos de hasta 3 meses.",
        "Las horas extras son remuneración imponible y se pagan junto con el sueldo del período.",
        "Total a pagar por horas extras = valor de la hora extra × número de horas trabajadas.",
      ],
      recuerda: "Hora extra = valor hora × 1,5. Máximo 2 por día.",
    },
    {
      id: "gratificacion",
      titulo: "Gratificación legal y otros ingresos",
      resumen:
        "La gratificación es la forma en que la persona participa de las utilidades de la empresa.",
      puntos: [
        "Gratificación del artículo 50: el empleador paga el 25 % de lo ganado en el año, con un tope de 4,75 ingresos mínimos mensuales al año (por mes, ese tope dividido en 12). Es lo que usan la mayoría de las empresas.",
        "Gratificación del artículo 47: la empresa reparte el 30 % de sus utilidades entre los trabajadores, en proporción a sus remuneraciones.",
        "Si la gratificación es mensual, se agrega a los haberes imponibles de cada mes.",
        "La asignación familiar se paga por cada carga familiar según el nivel de ingreso; no es imponible y se reajusta periódicamente. Para saber en qué tramo está la persona, se usa su renta imponible del mes.",
        "Comisiones, bonos de producción y semana corrida son remuneración imponible; la colación y la movilización, no.",
      ],
    },
    {
      id: "vacaciones",
      titulo: "Vacaciones, feriado proporcional y progresivo",
      resumen:
        "Cuando alguien trabaja, va ganando de a poco el derecho a descansar. Al término del contrato, ese descanso no usado se paga.",
      puntos: [
        "Feriado anual: 15 días hábiles con remuneración íntegra, después de un año de trabajo.",
        "Cada mes trabajado genera 1,25 días hábiles (15 ÷ 12). Cada día suelto genera 0,04167 días (1,25 ÷ 30).",
        "Feriado proporcional: días generados = 1,25 × meses trabajados + 0,04167 × días sueltos. Se descuentan los días que la persona ya tomó. Es lo que se paga en el finiquito.",
        "Feriado progresivo: quien acumula 10 años de trabajo (con uno o más empleadores) recibe 1 día hábil más por cada 3 años nuevos. Solo se reconocen hasta 10 años de empleadores anteriores.",
        "El feriado progresivo se suma al derecho base antes de dividir en 12, por lo que los días por mes aumentan.",
        "Pago: días a pagar × valor del día. El valor del día se obtiene dividiendo la remuneración mensual por 30.",
        "Debe darse en forma continua, al menos 10 días hábiles seguidos; el resto se puede fraccionar.",
      ],
      recuerda: "1,25 días por mes trabajado. Pago = días × (sueldo ÷ 30).",
    },
    {
      id: "finiquito",
      titulo: "El finiquito y sus partes",
      resumen:
        "El finiquito es el documento donde empleador y trabajador dejan constancia de que se pagó todo lo adeudado al terminar el contrato.",
      puntos: [
        "Incluye los días trabajados del último mes y el feriado proporcional (vacaciones no tomadas).",
        "Incluye la gratificación proporcional y otros haberes pendientes, como comisiones.",
        "Si el despido es por necesidades de la empresa: indemnización por años de servicio y, cuando no se avisó con 30 días de anticipación, indemnización sustitutiva del aviso previo.",
        "Se restan los descuentos permitidos: anticipos, préstamos y cotizaciones.",
        "Debe constar por escrito y firmarse ante un ministro de fe, por ejemplo un notario, un inspector del trabajo o el presidente del sindicato.",
        "Para que el finiquito tenga valor, las cotizaciones deben estar al día. Si no lo están, el despido no produce efecto.",
        "Finiquito líquido = lo que se adeuda (sueldo, feriado, indemnizaciones, otros) − descuentos que correspondan.",
      ],
      recuerda:
        "Finiquito = sueldo pendiente + feriado proporcional + indemnizaciones − descuentos.",
    },
  ],

  /* ───────────── Término de contrato y despido ───────────── */
  despidos: [
    {
      id: "causales",
      titulo: "Las causales de término del contrato",
      resumen:
        "Un contrato solo termina por una razón que la ley reconoce. Hay tres grupos y cada uno tiene consecuencias distintas.",
      puntos: [
        "Artículo 159: causales objetivas. 1 mutuo acuerdo; 2 renuncia del trabajador con 30 días de aviso; 3 muerte; 4 vencimiento del plazo; 5 conclusión del trabajo o servicio; 6 caso fortuito o fuerza mayor. No dan indemnización por años de servicio.",
        "Artículo 160: faltas del trabajador. Se despide sin indemnización.",
        "Artículo 161: necesidades de la empresa (inciso primero) o desahucio escrito del empleador (inciso segundo, solo para gerentes, apoderados, cargos de confianza exclusiva y trabajadores de casa particular). Dan derecho a indemnización.",
        "Necesidades de la empresa son causas objetivas: racionalización o modernización, bajas de productividad, cambios en las condiciones del mercado o de la economía. No son necesidades de la empresa el deseo de aumentar utilidades ni la falta de adecuación del trabajador.",
        "En las pruebas, un trabajador con licencia por enfermedad común no puede ser despedido por necesidades de la empresa.",
      ],
      recuerda:
        "159: termina solo. 160: culpa del trabajador. 161: decide la empresa y paga indemnización.",
    },
    {
      id: "faltas",
      titulo: "Conductas del artículo 160",
      resumen:
        "Son faltas graves del trabajador. Hay que saber reconocer cuál es cuál por la conducta descrita.",
      puntos: [
        "Falta de probidad: deshonestidad. Por ejemplo, usar la tarjeta de combustible de la empresa para cargar bencina a una amiga, o usar información de la empresa para perjudicarla.",
        "Vías de hecho: agresión física, como golpear a otro trabajador. Los insultos son injurias; el hostigamiento reiterado es acoso laboral; la falsificación de la firma del empleador es otra falta.",
        "Injurias al empleador, acoso sexual, acoso laboral y conducta inmoral grave que afecta a la empresa.",
        "Negociaciones prohibidas: realizar por cuenta propia negocios dentro del giro de la empresa sin autorización.",
        "No concurrir sin causa justificada: dos días seguidos, dos lunes en el mes o tres días en el mes. También el abandono del trabajo.",
        "Imprudencias temerarias que afecten la seguridad, perjuicio material intencional e incumplimiento grave de las obligaciones del contrato.",
      ],
    },
    {
      id: "procedimiento",
      titulo: "Aviso de despido y plazos",
      resumen:
        "Despedir exige avisar por escrito. Cada causal tiene un plazo y quien se equivoca en el aviso paga la consecuencia.",
      puntos: [
        "La carta se entrega en persona o se envía por correo certificado al domicilio del contrato. Debe indicar la causal, los hechos y el estado de las cotizaciones, con copia a la Inspección del Trabajo.",
        "Causales del artículo 160 y del 159 números 4 y 5: la carta se entrega dentro de 3 días hábiles desde la separación.",
        "Caso fortuito o fuerza mayor (159 n.º 6): el plazo se extiende a 6 días hábiles.",
        "Necesidades de la empresa o desahucio (161): la carta se entrega con 30 días de anticipación. Si no se avisó con ese plazo, se paga la indemnización sustitutiva del aviso previo.",
        "Para que el despido tenga efecto, las cotizaciones previsionales deben estar pagadas al día de la carta. Si hay deuda, el despido queda sin efecto hasta que se pague (nulidad del despido).",
        "El trabajador que cree que su despido no se ajusta a derecho tiene 60 días hábiles desde su separación para demandar; si antes reclama en la Inspección del Trabajo, el plazo se extiende hasta 90 días hábiles.",
        "El empleador debe además registrar el término del contrato en el sitio de la Dirección del Trabajo, con plazos según la causal.",
      ],
      recuerda:
        "160 y 159 n.º 4 y 5: 3 días hábiles. 159 n.º 6: 6 días hábiles. 161: 30 días antes.",
    },
    {
      id: "indemnizaciones",
      titulo: "Indemnizaciones y casos especiales",
      resumen: "Cuánto se paga, cuándo se paga y qué protección tiene cada trabajador.",
      puntos: [
        "Indemnización por años de servicio: un mes de la última remuneración mensual por cada año de servicio y fracción superior a 6 meses, con tope de 11 años. El monto mensual considerado tiene un tope de 90 UF.",
        "Indemnización sustitutiva del aviso previo: un mes de la última remuneración, con el mismo tope de 90 UF, cuando no se avisó con 30 días de anticipación.",
        "Despido por vencimiento de plazo (159 n.º 4) o por faltas (160): sin indemnización por años de servicio.",
        "Autodespido o despido indirecto: el trabajador puede poner término cuando el empleador incumple gravemente, por ejemplo cambiando sus condiciones sin acuerdo. Si un juez lo acoge, el trabajador recibe las indemnizaciones; el término se registra una vez dictada la sentencia.",
        "Fuero maternal: una trabajadora embarazada no puede ser despedida, ni siquiera al vencer un contrato a plazo, sin autorización previa de un juez (desafuero). El fuero dura hasta un año después de terminado el descanso de maternidad.",
        "Fuero sindical: protege a los dirigentes sindicales; también requiere desafuero judicial.",
      ],
      recuerda: "1 mes por año (tope 11 años y 90 UF por mes) más aviso previo si no se avisó.",
    },
  ],

  /* ───────────── Reclutamiento, capacitación y certificación ───────────── */
  personas: [
    {
      id: "seleccion",
      titulo: "Reclutamiento y selección de personal",
      resumen:
        "Reclutar es atraer postulantes. Seleccionar es elegir entre ellos. Se hace en orden.",
      puntos: [
        "1. La jefatura detecta la necesidad y eleva el requerimiento a Recursos Humanos.",
        "2. Se elabora la descripción del cargo y el perfil que se busca.",
        "3. Se publica el aviso (reclutamiento).",
        "4. Se revisan los currículums y se preseleccionan postulantes.",
        "5. Se hacen entrevistas y pruebas, y se verifican referencias.",
        "6. Se decide, se contrata y se hace la inducción al nuevo trabajador. Después viene el seguimiento y la evaluación de desempeño.",
        "Reclutamiento interno: se busca entre quienes ya trabajan en la empresa. Ascenso: pasa a un cargo de nivel superior. Traslado: pasa a un cargo de nivel equivalente en otra área o filial.",
        "Si se falla en un paso, el resto del proceso se resiente: una mala inducción hace que alguien bien seleccionado no se integre.",
      ],
      recuerda:
        "Requerimiento → descripción del cargo → aviso → revisión de CV → entrevistas → contratación → inducción.",
    },
    {
      id: "cargo",
      titulo: "Descripción y análisis de cargo",
      resumen:
        "El perfil de cargo dice qué hace el puesto y qué necesita quien lo ocupe. Cada parte responde una pregunta.",
      puntos: [
        "Objetivo del puesto: para qué existe el cargo. Aquí se muestran las necesidades de la organización, por ejemplo internalizar servicios informáticos que antes hacía una empresa externa.",
        "Dependencia jerárquica: a quién reporta y a quiénes dirige.",
        "Funciones o unidades de desempeño: las tareas que debe realizar.",
        "Perfil: formación, experiencia y competencias. Las competencias específicas son las propias del cargo y son las que se analizan para decidir un entrenamiento.",
        "Detectar necesidades de capacitación parte analizando la brecha entre las competencias que pide el cargo y las que tiene la persona.",
      ],
    },
    {
      id: "capacitacion",
      titulo: "Capacitación y franquicia tributaria SENCE (Ley 19.518)",
      resumen:
        "El Estado permite que una empresa descuente de sus impuestos parte de lo que gasta en capacitar a su gente.",
      puntos: [
        "Franquicia tributaria: la empresa descuenta de su impuesto de primera categoría los gastos de capacitación hasta un 1 % de su planilla anual de remuneraciones imponibles. Para usarla, la planilla anual debe superar 35 UTM y las cotizaciones deben estar pagadas.",
        "El curso se informa a SENCE hasta 2 días hábiles antes de su inicio. Si se informa más tarde, se rechaza.",
        "Sí se financia: estudios de detección de necesidades de capacitación, gastos de administración de la unidad de capacitación de la empresa, y cursos de nivelación de estudios básicos y medios.",
        "No se financia: el traslado de participantes a cursos realizados fuera del país, ni las remuneraciones del trabajador durante el curso.",
        "Precontrato: se puede capacitar a personas que aún no están contratadas si el grupo supera un porcentaje de la dotación y una parte importante está en situación de vulnerabilidad, entre otros requisitos.",
        "En una de las pruebas, la franquicia para capacitar a un trabajador ya desvinculado fue rechazada porque el curso era interno de la empresa (dictado por ella misma y no por un organismo capacitador).",
        "Comité bipartito de capacitación: obligatorio en empresas con 15 o más trabajadores. Lo integran 3 representantes de la empresa y 3 de los trabajadores, y su función es acordar y evaluar los programas de capacitación.",
        "OTEC: organismo que dicta los cursos. OTIC: organismo que intermedia entre la empresa y SENCE.",
      ],
      recuerda: "1 % de la planilla anual. Aviso 2 días hábiles antes. Comité bipartito 3 y 3.",
    },
    {
      id: "desempeno",
      titulo: "Evaluación de desempeño, inducción y certificación de competencias",
      resumen: "Procesos para cuidar y desarrollar a las personas que ya trabajan en la empresa.",
      puntos: [
        "Evaluación de desempeño: proceso sistemático y periódico que mide, con criterios cuantitativos y cualitativos, qué tan eficaz es una persona en su cargo.",
        "Inducción: acompaña a quien recién llega para que conozca la empresa, su cargo, sus normas y su equipo.",
        "Certificación de competencias laborales: reconoce de manera formal lo que una persona sabe hacer, sin importar cómo lo aprendió.",
      ],
    },
  ],

  /* ───────────── Prevención de riesgos, accidentes y medioambiente ───────────── */
  seguridad: [
    {
      id: "ley16744",
      titulo: "Ley 16.744: accidentes del trabajo y enfermedades profesionales",
      resumen:
        "Es el seguro obligatorio que protege al trabajador cuando se accidenta por el trabajo o se enferma por él.",
      puntos: [
        "Accidente del trabajo: lesión que sufre una persona a causa o con ocasión del trabajo y que le produce incapacidad o muerte.",
        "Accidente de trayecto: ocurre en el camino directo entre la casa y el lugar de trabajo, en cualquier sentido. Si la persona se queda a dormir en otro lugar por razones laborales, el trayecto hacia ahí también cuenta. No cuentan las caídas dentro del lugar de trabajo (esas son accidentes del trabajo), ni los desvíos por asuntos personales.",
        "Enfermedad profesional: la causada de forma directa por el trabajo que realiza la persona.",
        "El seguro lo administran las mutualidades (ACHS, Mutual de Seguridad, IST) o el Instituto de Seguridad Laboral (ISL), según la empresa.",
        "Los reclamos por rechazo de la calificación de un accidente como laboral los resuelve la Superintendencia de Seguridad Social.",
        "El empleador debe informar los riesgos de cada tarea y entregar los elementos de protección personal sin costo.",
      ],
    },
    {
      id: "prestaciones",
      titulo: "Prestaciones de la Ley 16.744",
      resumen:
        "Hay beneficios médicos, que son gratuitos, y económicos, que dependen del grado de incapacidad.",
      puntos: [
        "Prestaciones médicas: traslado, atención médica, medicamentos, rehabilitación y prótesis. Se entregan gratis hasta la recuperación.",
        "Subsidio: mientras la persona está con licencia por el accidente, recibe un subsidio que reemplaza su sueldo. Es el derecho que sigue cuando ya hay atención médica y licencia.",
        "Indemnización global: cuando la pérdida de capacidad de ganancia es de 15 % o más y menos de 40 %.",
        "Pensión de invalidez parcial: con una pérdida igual o superior a 40 % e inferior a 70 %. Equivale al 35 % del sueldo base.",
        "Pensión de invalidez total: con pérdida de 70 % o más. Equivale al 70 % del sueldo base. Con gran invalidez se suma un suplemento.",
        "Se agrega un 5 % por cada hijo que dé derecho a asignación familiar sobre dos, con un tope.",
        "Ejemplo: un trabajador que pierde el 50 % de su movilidad tiene invalidez parcial y recibe el 35 % de su sueldo base.",
      ],
      recuerda:
        "Menos de 40 %: indemnización. 40 % a 70 %: pensión del 35 %. 70 % o más: pensión del 70 %.",
    },
    {
      id: "comite",
      titulo: "Comité paritario, departamento de prevención y reglamento interno",
      resumen:
        "La prevención se organiza distinto según el tamaño de la empresa. Desde 2025 el DS 44 reúne las reglas que antes estaban en el DS 40 y el DS 54.",
      puntos: [
        "Reglamento interno de orden, higiene y seguridad: empresas con 10 o más trabajadores.",
        "Comité paritario de higiene y seguridad: en toda empresa, faena, sucursal o agencia con más de 25 trabajadores. Tiene 3 representantes del empleador y 3 de los trabajadores, con sus suplentes, y dura 2 años.",
        "Funciones del comité: asesorar en el uso correcto de los elementos de protección, vigilar que se cumplan las medidas de prevención, investigar las causas de los accidentes del trabajo y de las enfermedades profesionales, decidir si un accidente se debió a negligencia inexcusable del trabajador, e indicar medidas de prevención.",
        "El comité no sanciona ni cobra multas al trabajador: propone medidas para que el accidente no se repita.",
        "Departamento de prevención de riesgos: obligatorio en empresas con más de 100 trabajadores. Lleva el registro estadístico de accidentes y enfermedades profesionales. En una faena subcontratada con más de 100 trabajadores en total también debe constituirse.",
        "Según el DS 44, entre 10 y 25 trabajadores corresponde un delegado de seguridad y salud en el trabajo, y con menos de 100 trabajadores, un encargado de prevención de riesgos.",
      ],
      recuerda:
        "Comité: más de 25. Departamento de prevención: más de 100. Reglamento interno: 10 o más.",
    },
    {
      id: "senaletica",
      titulo: "Señalética y colores de seguridad (NCh 1410)",
      resumen: "Los colores y las formas de las señales dicen qué hacer sin necesidad de leer.",
      puntos: [
        "Rojo: prohibición, detención y equipos contra incendios.",
        "Amarillo: advertencia. Llama la atención ante peligros físicos como caídas, golpes o cortes.",
        "Azul: obligación, como usar un casco o unos guantes.",
        "Verde: condición segura, salidas de emergencia y vías de evacuación.",
        "Las señales sin salida, de evacuación y de zona segura informan la ruta o el lugar seguro que se debe usar.",
        "La señalética no reemplaza a la capacitación: el trabajador debe conocer el procedimiento a seguir ante cada peligro.",
      ],
    },
    {
      id: "residuos",
      titulo: "Manejo de residuos y colores de contenedores (NCh 3322)",
      resumen:
        "Separar los residuos desde el origen facilita reciclar y reducir la basura que llega a un vertedero.",
      puntos: [
        "Jerarquía en el manejo de residuos, de lo mejor a lo menos deseable: prevenir su generación, valorizar y reutilizar, reciclar, valorizar energéticamente y, solo al final, eliminar.",
        "Ejemplo de prevención: compartir un banco de materiales entre todo el curso en lugar de que cada estudiante compre los suyos.",
        "Papel y cartón: contenedor azul. Plásticos: contenedor amarillo. Vidrio: verde. Residuos peligrosos: rojo. Otros residuos que no se recuperan, como los tapones de corcho: gris.",
        "Recuperables hoy en el país: por ejemplo los envases de plásticos flexibles, a diferencia del vidrio de ventanas, las bolsas de aspiradora o el plumavit.",
        "Residuos radiactivos de baja intensidad se identifican con un símbolo específico de radiación.",
        "En una oficina, una práctica sustentable es reutilizar el papel impreso por una cara, evitar correos innecesarios y mantener la calefacción regulada en una temperatura constante entre 20 y 25 °C.",
      ],
      recuerda: "Azul papel, amarillo plástico, verde vidrio, rojo peligrosos.",
    },
    {
      id: "emergencias-energia",
      titulo: "Ergonomía, plan de seguridad escolar y energías",
      resumen:
        "Temas de seguridad y medioambiente que aparecen en contextos escolares y de oficina.",
      puntos: [
        "Ergonomía: adaptar el diseño del puesto y del espacio de trabajo a la actividad y a la persona, y no al revés. Así se cuida la salud y aumenta la producción.",
        "Plan Integral de Seguridad Escolar (PISE): creado por ONEMI y entregado al Mineduc. La zona de seguridad externa debe ser de fácil acceso desde todas las salas.",
        "Ante un sismo mientras se trabaja con máquinas, lo primero es cortar la energía de los equipos en uso.",
        "Ante alerta de tsunami, conducir a los estudiantes al área segura definida por la autoridad.",
        "Energía eólica: inagotable y sin emisiones, pero su producción no es constante y es difícil de almacenar. Energía hidráulica: se obtiene de fuentes naturales virtualmente inagotables. Energía solar: los paneles tienen el riesgo de contaminación de aguas con metales tóxicos si no se manejan bien al terminar su vida útil.",
      ],
    },
  ],

  /* ───────────── Contabilidad, finanzas y comercio exterior ───────────── */
  contabilidad: [
    {
      id: "contabilidad-base",
      titulo: "La contabilidad: cuentas, partida doble y provisiones",
      resumen:
        "Contabilizar es registrar cada hecho económico de la empresa para saber qué tiene, qué debe y cuánto gana.",
      puntos: [
        "Activo: lo que la empresa posee. Pasivo: lo que debe. Patrimonio: lo que queda para los dueños. Activo = pasivo + patrimonio.",
        "Partida doble: todo registro tiene un debe y un haber del mismo valor.",
        "El análisis de cuentas se hace en el proceso de registro de las operaciones, a medida que ocurren.",
        "Provisión: un pasivo estimado cuyo monto o fecha no son exactos, pero se espera pagar. Por ejemplo, una indemnización probable: el registro es un gasto por indemnizaciones en el debe y una provisión por indemnización en el haber, por el mismo monto.",
        "Si la obligación es solo posible y no probable, se informa en las notas a los estados financieros como pasivo contingente.",
      ],
    },
    {
      id: "estados",
      titulo: "Estados financieros según las NIIF",
      resumen:
        "Los cuatro estados principales muestran la situación de la empresa desde ángulos distintos.",
      puntos: [
        "Estado de situación financiera (balance): la fotografía de activos, pasivos y patrimonio a una fecha determinada.",
        "Estado de resultados: ingresos, costos y gastos de un período, hasta llegar a la utilidad o pérdida.",
        "Estado de flujos de efectivo: de dónde salió y a dónde fue el dinero (operación, inversión y financiamiento). Sirve para evaluar la capacidad de generar efectivo y las necesidades de liquidez.",
        "Estado de cambios en el patrimonio neto: los movimientos del patrimonio durante el período, como aportes, utilidades retenidas y retiros.",
        "Una merma de inventario baja el inventario (estado de situación financiera) y genera un gasto (estado de resultados).",
      ],
      recuerda:
        "Balance = foto. Resultados = película del período. Flujo = el dinero. Cambios en patrimonio = cómo se movió el capital.",
    },
    {
      id: "resultados",
      titulo: "Cómo se arma el estado de resultados",
      resumen: "Cada línea resta algo a la anterior hasta llegar a lo que le queda a la empresa.",
      puntos: [
        "Ingresos por ventas − costo de ventas = margen bruto (o utilidad bruta).",
        "Margen bruto − gastos de administración y ventas = utilidad operacional.",
        "Utilidad operacional + ingresos no operacionales − gastos no operacionales (por ejemplo, intereses) = utilidad antes de impuestos. Si da negativo, es pérdida.",
        "Utilidad antes de impuestos − impuesto a la renta de primera categoría = utilidad neta. El enunciado entrega la tasa.",
        "EBITDA: utilidad antes de intereses, impuestos, depreciaciones y amortizaciones. Mide cuánto genera el negocio por sí mismo.",
      ],
      recuerda:
        "Ventas − costo = margen bruto. − gastos = utilidad operacional. − impuestos = utilidad neta.",
    },
    {
      id: "indicadores-financieros",
      titulo: "Indicadores financieros y flujo de caja",
      resumen:
        "Los indicadores convierten los estados financieros en preguntas sencillas: ¿puede pagar sus deudas?, ¿le rinde lo que invirtió?",
      puntos: [
        "Liquidez corriente = activo corriente ÷ pasivo corriente. Si da 1,6, la empresa tiene 1,6 veces de activos de corto plazo para cubrir sus deudas de corto plazo.",
        "Prueba ácida = (activo corriente − inventarios) ÷ pasivo corriente. Es más exigente porque no cuenta los inventarios, que tardan en convertirse en dinero.",
        "Rentabilidad sobre patrimonio = utilidad neta ÷ patrimonio × 100. Por ejemplo, 4.000.000 ÷ 60.000.000 ≈ 6,6 %: la empresa genera 6,6 pesos por cada 100 pesos aportados por sus dueños.",
        "Cash flow o flujo de caja: capacidad de la empresa de devolver su deuda de largo plazo, un indicador tanto de endeudamiento como de rentabilidad.",
        "Saldo acumulado del flujo de caja = saldo acumulado del mes anterior + flujo neto del mes.",
        "Un balance al que le falta la provisión de impuestos no permite afirmar que el resultado esté bien calculado.",
      ],
      recuerda:
        "Liquidez = activo corriente ÷ pasivo corriente. Prueba ácida resta los inventarios.",
    },
    {
      id: "comercio-exterior",
      titulo: "Impuestos y comercio exterior",
      resumen:
        "Importar una mercadería implica pagar impuestos de aduana. Se calculan en orden, sobre el valor CIF.",
      puntos: [
        "IVA: 19 %. Se paga la diferencia entre el IVA de las ventas (débito) y el de las compras (crédito).",
        "Formulario 29 del SII: declaración y pago mensual de IVA, pagos provisionales mensuales (PPM) y retenciones.",
        "Valor CIF: costo de la mercadería + seguro + flete hasta el puerto de destino.",
        "Arancel o derecho ad valorem: se aplica sobre el valor CIF. La tasa general es 6 %. Con un tratado de libre comercio la tasa baja, pero para obtener esa preferencia se exige presentar el certificado de origen.",
        "IVA de importación: 19 % sobre el CIF más el arancel.",
        "Ejemplo: CIF US$ 2.500. Arancel 6 % = US$ 150. Base del IVA = 2.650. IVA 19 % = US$ 503,50. Total de impuestos = US$ 653,50.",
        "Documentos: factura comercial, packing list (lista de empaque), y conocimiento de embarque: Bill of Lading si es marítimo, Air Waybill si es aéreo. Los términos internacionales de comercio (Incoterms) como FOB y CIF dicen quién paga flete y seguro.",
        "Si no se presenta el certificado de origen, se paga el arancel completo y el costo supera lo presupuestado.",
      ],
      recuerda: "Arancel 6 % sobre CIF. IVA 19 % sobre CIF + arancel.",
    },
  ],

  /* ───────────── Didáctica, currículum y evaluación TP ───────────── */
  didactica: [
    {
      id: "curriculum-emtp",
      titulo: "El currículum de la Educación Media Técnico Profesional",
      resumen:
        "El currículum nacional se traduce en lo que ocurre en la sala en tres niveles. Cada uno tiene sus decisiones.",
      puntos: [
        "Nacional: las bases curriculares, el perfil de egreso de cada especialidad y los objetivos de aprendizaje.",
        "Establecimiento (meso): el proyecto educativo, la contextualización curricular y la planificación anual. La contextualización adapta los aprendizajes esperados y los criterios de evaluación a la realidad productiva local.",
        "Aula (micro): la contextualización didáctica y la planificación de clases que hace el docente.",
        "La primera tarea del docente es hacer un análisis comprensivo del currículum: entender qué piden los aprendizajes esperados antes de planificar.",
        "El programa de estudio de la especialidad incluye el apartado Contexto de la especialidad, que describe el sector productivo y las funciones a desempeñar.",
        "Pertinencia curricular: ajustar lo que se enseña al contexto laboral de la especialidad y a los estudiantes. Para eso se consulta al sector productivo local y regional sobre las habilidades que se necesitan para ingresar al mundo laboral.",
      ],
      recuerda:
        "Primero se comprende el currículum. Después se contextualiza. Después se planifica la clase.",
    },
    {
      id: "competencias-ae",
      titulo: "Competencias y aprendizajes esperados",
      resumen:
        "En la formación técnico profesional se aprende lo que se necesita para trabajar, no solo para saber.",
      puntos: [
        "Una competencia combina conocimientos (saber), habilidades (saber hacer) y actitudes (saber ser) puestos en acción en un contexto de trabajo.",
        "Un aprendizaje esperado con enfoque de competencias comienza con un verbo de acción y dice qué hace el estudiante, con qué y para qué: por ejemplo, 'diseñar un proyecto de emprendimiento identificando oportunidades y aplicando herramientas de gestión'.",
        "No es de competencias lo que se queda en una lista de contenidos o en un verbo que solo pide recordar.",
        "En 'desarrollar procesos fundamentando sus decisiones con conceptos técnicos', el verbo inicial, desarrollar, expresa la habilidad.",
        "El análisis didáctico de un aprendizaje esperado parte identificando la competencia y sus dimensiones.",
        "Los objetivos de aprendizaje de la formación técnico profesional incluyen competencias genéricas, necesarias para el mundo laboral, y técnicas, propias de la especialidad.",
      ],
    },
    {
      id: "estrategias-emtp",
      titulo: "Estrategias metodológicas según lo que se quiere lograr",
      resumen:
        "La estrategia correcta depende del tipo de aprendizaje. La pregunta suele describir la intención y pide elegir la técnica.",
      puntos: [
        "Demostración guiada: para enseñar un procedimiento complejo, como usar un equipo eléctrico. El docente muestra, el estudiante repite con apoyo.",
        "Simulación: para practicar sin riesgo situaciones laborales, como manejar documentos mercantiles o una emergencia. También sirve para evaluar actitudes en prevención de riesgos.",
        "Aprendizaje basado en problemas: los estudiantes parten de un problema, hacen un diagnóstico de lo que no saben y buscan aprenderlo. Fomenta el trabajo autónomo y colaborativo.",
        "Resolución de un caso real: ideal para contenidos con cálculo, como reliquidar el impuesto único de un trabajador.",
        "Proyectos: los estudiantes producen un resultado concreto, como una campaña o una obra, con etapas y roles.",
        "Contextualización didáctica: transforma los programas de estudio en unidades significativas para los estudiantes, con situaciones del mundo del trabajo.",
      ],
      recuerda:
        "Procedimiento → demostración guiada. Situación laboral → simulación. Problema abierto → ABP.",
    },
    {
      id: "evaluacion",
      titulo: "Evaluación de aprendizajes",
      resumen: "Evaluar es recoger evidencia de lo que el estudiante logra y usarla para mejorar.",
      puntos: [
        "Primero se definen los indicadores de evaluación y después se diseñan las actividades, no al revés.",
        "Evaluación diagnóstica: antes, para saber de dónde parten. Formativa: durante, para ajustar. Sumativa: al final, para certificar el logro.",
        "Lista o pauta de cotejo: marca si cada indicador está presente o ausente. Sirve para comprobar pasos de una tarea.",
        "Rúbrica: describe niveles de logro por cada criterio. Sirve para evaluar productos y desempeños complejos.",
        "Escala de apreciación: mide qué tanto o con qué frecuencia se da una conducta.",
        "Para evaluar actitudes, como la seguridad y la prevención de riesgos, lo más adecuado es una situación práctica de simulación observada, no una prueba escrita.",
        "Si el docente comunica a los estudiantes cómo se evalúa un aprendizaje, usa una pauta de cotejo que enumera los indicadores esperados.",
      ],
    },
    {
      id: "tic-fuentes",
      titulo: "Tecnologías y fuentes de información en el aula",
      resumen: "Elegir la herramienta según la tarea que los estudiantes deben cumplir.",
      puntos: [
        "Almacenamiento en la nube, como Google Drive: permite compartir y trabajar documentos en grupo y recibir comentarios del docente.",
        "Videochat: sirve para entrevistar a alguien o realizar reuniones a distancia, por ejemplo para un reportaje sobre la experiencia en una práctica profesional.",
        "Herramientas de mapas mentales, como Stormboard, ayudan a ordenar ideas y trabajar un proyecto en equipo.",
        "Una fuente confiable es la que tiene autor identificable, está actualizada y se respalda en una revista científica, un medio reconocido o una entidad oficial.",
        "En contextos reales de práctica, hay datos que no se pueden usar sin cuidado: las liquidaciones de sueldo incluyen información personal que se debe tratar con reserva.",
      ],
    },
  ],
};
