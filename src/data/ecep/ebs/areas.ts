import type { Area } from "../areas";
import { TEMARIOS_ESPECIAL, type TemarioEspecial } from "./temarios-especial";

/**
 * Ejes de las especialidades de Educación Básica de segundo ciclo. Siguen los dominios del temario
 * oficial 2026 del CPEIP: los de contenido de la asignatura y el último, de enseñanza-aprendizaje.
 */
const ENSENANZA = (asignatura: string): Area => ({
  id: "ensenanza",
  nombre: "Enseñanza-aprendizaje",
  corto: "Enseñanza",
  descripcion: `Cómo enseñar y evaluar ${asignatura}: elegir actividades, planificar, retroalimentar y detectar errores frecuentes de los estudiantes.`,
  hue: 310,
  icono: "graduation",
});

export const AREAS_EBS: Record<string, Area[]> = {
  lenguaje: [
    {
      id: "lectura",
      nombre: "Lectura",
      corto: "Lectura",
      descripcion:
        "Comprensión de textos literarios y no literarios: narrador, género, propósito, estructura y recursos del lenguaje.",
      hue: 25,
      icono: "book",
    },
    {
      id: "escritura",
      nombre: "Escritura y comunicación oral",
      corto: "Escritura y oralidad",
      descripcion:
        "Coherencia y cohesión, conectores, ortografía, adecuación al registro y a la situación comunicativa.",
      hue: 55,
      icono: "pen",
    },
    ENSENANZA("Lenguaje y Comunicación"),
  ],
  matematica: [
    {
      id: "numeros",
      nombre: "Números",
      corto: "Números",
      descripcion:
        "Operaciones, fracciones, decimales, porcentajes, razones, potencias, múltiplos y divisores.",
      hue: 250,
      icono: "calculator",
    },
    {
      id: "algebra",
      nombre: "Álgebra",
      corto: "Álgebra",
      descripcion:
        "Patrones y sucesiones, expresiones algebraicas, ecuaciones, inecuaciones y funciones.",
      hue: 225,
      icono: "sigma",
    },
    {
      id: "geometria",
      nombre: "Geometría",
      corto: "Geometría",
      descripcion:
        "Figuras y cuerpos geométricos, ángulos, perímetro, área, volumen, transformaciones y plano cartesiano.",
      hue: 200,
      icono: "triangle",
    },
    {
      id: "datos",
      nombre: "Datos y probabilidades",
      corto: "Datos y azar",
      descripcion:
        "Tablas y gráficos, medidas de tendencia central, muestreo y probabilidades de experimentos aleatorios.",
      hue: 170,
      icono: "chart",
    },
    ENSENANZA("Matemática"),
  ],
  ciencias: [
    {
      id: "seres_vivos",
      nombre: "Estructura y función de los seres vivos",
      corto: "Seres vivos",
      descripcion:
        "Célula, órganos y sistemas, nutrición, reproducción, herencia y salud de los seres vivos.",
      hue: 145,
      icono: "flask",
    },
    {
      id: "ambiente",
      nombre: "Organismo, ambiente e interacciones",
      corto: "Ambiente",
      descripcion:
        "Ecosistemas, cadenas y redes tróficas, poblaciones, biodiversidad y cuidado del medioambiente.",
      hue: 120,
      icono: "compass",
    },
    {
      id: "materia",
      nombre: "La materia y sus transformaciones",
      corto: "Materia",
      descripcion:
        "Estados y propiedades de la materia, mezclas, átomos y moléculas, reacciones y cambios químicos.",
      hue: 195,
      icono: "flask",
    },
    {
      id: "fuerza",
      nombre: "Fuerza, energía y movimiento",
      corto: "Fuerza y energía",
      descripcion: "Fuerzas, movimiento, energía, calor, luz, sonido, electricidad y magnetismo.",
      hue: 40,
      icono: "sigma",
    },
    {
      id: "tierra",
      nombre: "La Tierra y el universo",
      corto: "Tierra",
      descripcion:
        "Estructura de la Tierra, atmósfera, clima, placas, sismos, sistema solar y universo.",
      hue: 85,
      icono: "compass",
    },
    {
      id: "razonamiento",
      nombre: "Razonamiento científico",
      corto: "Razonamiento científico",
      descripcion:
        "Preguntas de investigación, hipótesis, variables, diseño experimental e interpretación de resultados.",
      hue: 275,
      icono: "chart",
    },
    ENSENANZA("Ciencias Naturales"),
  ],
  historia: [
    {
      id: "geografia",
      nombre: "Pensamiento geográfico",
      corto: "Geografía",
      descripcion:
        "Ubicación y orientación, relieve, clima, paisajes, población, recursos y organización del territorio.",
      hue: 160,
      icono: "compass",
    },
    {
      id: "historia",
      nombre: "Pensamiento histórico",
      corto: "Historia",
      descripcion:
        "Procesos históricos de Chile y el mundo, fuentes, cambio y continuidad, y análisis de épocas.",
      hue: 35,
      icono: "landmark",
    },
    {
      id: "ciudadania",
      nombre: "Formación ciudadana",
      corto: "Ciudadanía",
      descripcion:
        "Derechos y deberes, democracia, instituciones, Constitución, participación y convivencia.",
      hue: 15,
      icono: "contract",
    },
    ENSENANZA("Historia, Geografía y Ciencias Sociales"),
  ],
  edfisica: [
    {
      id: "aptitud",
      nombre: "Aptitud física, salud y bienestar humano",
      corto: "Aptitud física",
      descripcion:
        "Capacidades físicas, calentamiento, nutrición, hidratación, hábitos saludables y prevención de lesiones.",
      hue: 25,
      icono: "chart",
    },
    {
      id: "motricidad",
      nombre: "Manifestaciones de la motricidad humana",
      corto: "Motricidad",
      descripcion:
        "Habilidades motrices, deportes, juegos, danza, expresión corporal y actividades en la naturaleza.",
      hue: 175,
      icono: "users",
    },
    ENSENANZA("Educación Física y Salud"),
  ],
  artes: [
    {
      id: "lenguajes",
      nombre: "Lenguajes artísticos y medios de expresión",
      corto: "Lenguajes artísticos",
      descripcion:
        "Color, línea, forma, textura, composición, técnicas y materiales de la pintura, el dibujo, la escultura y el grabado.",
      hue: 330,
      icono: "pen",
    },
    {
      id: "historia",
      nombre: "Historia del arte y apreciación estética",
      corto: "Historia del arte",
      descripcion:
        "Movimientos, artistas y obras, arte chileno y latinoamericano, y análisis de obras.",
      hue: 45,
      icono: "landmark",
    },
    ENSENANZA("Artes Visuales"),
  ],
  musica: [
    {
      id: "lenguaje",
      nombre: "Lenguaje musical",
      corto: "Lenguaje musical",
      descripcion:
        "Ritmo, melodía, armonía, escalas, notación, partitura, dinámica, timbre y formas musicales.",
      hue: 285,
      icono: "book",
    },
    {
      id: "practica",
      nombre: "Práctica musical",
      corto: "Práctica musical",
      descripcion:
        "Canto, instrumentos, interpretación, improvisación, creación y trabajo en conjunto.",
      hue: 330,
      icono: "users",
    },
    {
      id: "contexto",
      nombre: "Música y contexto social",
      corto: "Música y contexto",
      descripcion:
        "Música chilena y latinoamericana, géneros, épocas, compositores, tradiciones y su sentido cultural.",
      hue: 50,
      icono: "landmark",
    },
    ENSENANZA("Música"),
  ],
  ingles: [
    {
      id: "lectora",
      nombre: "Comprensión lectora",
      corto: "Comprensión lectora",
      descripcion:
        "Comprensión de textos escritos en inglés: idea principal, inferencias, vocabulario y propósito.",
      hue: 215,
      icono: "book",
    },
    {
      id: "auditiva",
      nombre: "Comprensión auditiva",
      corto: "Comprensión auditiva",
      descripcion:
        "Comprensión de audios y diálogos en inglés: información específica, idea general y actitud del hablante.",
      hue: 190,
      icono: "newspaper",
    },
    {
      id: "lengua",
      nombre: "Conocimiento del inglés como lengua extranjera",
      corto: "Conocimiento del inglés",
      descripcion: "Gramática, vocabulario, funciones del lenguaje y uso adecuado del inglés.",
      hue: 20,
      icono: "pen",
    },
    ENSENANZA("Inglés"),
  ],
  frances: [
    {
      id: "lectora",
      nombre: "Comprensión escrita",
      corto: "Comprensión escrita",
      descripcion:
        "Comprensión de textos escritos en francés: idea principal, información específica, registro y sentido de expresiones.",
      hue: 215,
      icono: "book",
    },
    {
      id: "auditiva",
      nombre: "Comprensión oral",
      corto: "Comprensión oral",
      descripcion:
        "Comprensión de documentos sonoros en francés: idea general, información específica, registro y propósito comunicativo.",
      hue: 190,
      icono: "newspaper",
    },
    {
      id: "lengua",
      nombre: "Conocimiento del francés como lengua extranjera",
      corto: "Conocimiento del francés",
      descripcion: "Gramática, vocabulario, conectores y uso adecuado del francés.",
      hue: 20,
      icono: "pen",
    },
    ENSENANZA("Francés"),
  ],
  tecnologia: [
    {
      id: "proceso",
      nombre: "Diseño y proceso tecnológico",
      corto: "Proceso tecnológico",
      descripcion:
        "Necesidades, diseño, planificación, materiales, herramientas, construcción y evaluación de soluciones tecnológicas.",
      hue: 215,
      icono: "compass",
    },
    {
      id: "tic",
      nombre: "Tecnologías de la información y la comunicación",
      corto: "TIC",
      descripcion:
        "Herramientas digitales, software, redes, búsqueda y tratamiento de información, y uso seguro y responsable de internet.",
      hue: 190,
      icono: "newspaper",
    },
    {
      id: "sociedad",
      nombre: "Tecnología, ambiente y sociedad",
      corto: "Tecnología y sociedad",
      descripcion:
        "Innovación, impactos sociales y ambientales, sustentabilidad, historia de la tecnología y objetos de uso cotidiano.",
      hue: 150,
      icono: "landmark",
    },
    ENSENANZA("Tecnología"),
  ],
  "religion-catolica": [
    {
      id: "biblia",
      nombre: "Sagrada Escritura e Historia de la Salvación",
      corto: "Sagrada Escritura",
      descripcion:
        "Antiguo y Nuevo Testamento, textos y personajes bíblicos, y el plan de salvación de Dios en la historia.",
      hue: 60,
      icono: "book",
    },
    {
      id: "fe",
      nombre: "Fe, Iglesia y liturgia",
      corto: "Fe e Iglesia",
      descripcion:
        "Dios, Jesucristo y el Espíritu Santo, la Iglesia, los sacramentos, el año litúrgico y la oración.",
      hue: 300,
      icono: "landmark",
    },
    {
      id: "moral",
      nombre: "Moral y vida cristiana",
      corto: "Moral cristiana",
      descripcion:
        "Dignidad de la persona, conciencia moral, virtudes, doctrina social de la Iglesia y testimonio en la sociedad.",
      hue: 20,
      icono: "users",
    },
    ENSENANZA("Religión Católica"),
  ],
  "religion-evangelica": [
    {
      id: "biblia",
      nombre: "Biblia: Antiguo y Nuevo Testamento",
      corto: "Biblia",
      descripcion:
        "Libros, personajes, textos y enseñanzas del Antiguo y Nuevo Testamento, y su interpretación.",
      hue: 60,
      icono: "book",
    },
    {
      id: "doctrina",
      nombre: "Doctrina cristiana",
      corto: "Doctrina",
      descripcion:
        "Dios, Jesucristo, el Espíritu Santo, la salvación, la Iglesia y las doctrinas fundamentales de la fe evangélica.",
      hue: 300,
      icono: "landmark",
    },
    {
      id: "vida",
      nombre: "Vida cristiana e historia de la Iglesia",
      corto: "Vida cristiana",
      descripcion:
        "Ética cristiana, valores, servicio a los demás, historia de la Iglesia y su misión en la sociedad.",
      hue: 20,
      icono: "users",
    },
    ENSENANZA("Religión Evangélica"),
  ],
  parvularia: [
    {
      id: "fundamentos",
      nombre: "Currículum, fundamentos, políticas y normativas",
      corto: "Currículum y normativa",
      descripcion:
        "Bases Curriculares, principios pedagógicos, ambientes de aprendizaje, institucionalidad y leyes de la Educación Parvularia.",
      hue: 215,
      icono: "landmark",
    },
    {
      id: "desarrollo",
      nombre: "Desarrollo integral de niñas y niños",
      corto: "Desarrollo integral",
      descripcion:
        "Desarrollo cognitivo, socioemocional y psicomotor, apego, bienestar y teorías del desarrollo infantil.",
      hue: 340,
      icono: "compass",
    },
    {
      id: "personal",
      nombre: "Desarrollo Personal y Social",
      corto: "Personal y social",
      descripcion:
        "Identidad y Autonomía, Corporalidad y Movimiento, y Convivencia y Ciudadanía: estrategias de enseñanza y evaluación.",
      hue: 40,
      icono: "users",
    },
    {
      id: "comunicacion",
      nombre: "Comunicación Integral",
      corto: "Comunicación",
      descripcion:
        "Lenguaje verbal (oral y escrito, conciencia fonológica) y Lenguajes Artísticos: estrategias de enseñanza y evaluación.",
      hue: 20,
      icono: "pen",
    },
    {
      id: "entorno",
      nombre: "Interacción y comprensión del entorno",
      corto: "Entorno",
      descripcion:
        "Exploración del entorno natural y sociocultural, y Pensamiento Matemático: estrategias de enseñanza y evaluación.",
      hue: 150,
      icono: "flask",
    },
  ],
  "biologia-media": [
    {
      id: "celula",
      nombre: "Célula, metabolismo y genética",
      corto: "Célula y genética",
      descripcion: "Estructura celular, metabolismo, ciclo celular, ADN, herencia y biotecnología.",
      hue: 145,
      icono: "flask",
    },
    {
      id: "estructura",
      nombre: "Organismos: estructura y regulación",
      corto: "Organismos",
      descripcion:
        "Sistemas del cuerpo humano, homeostasis, hormonas, sistema nervioso, inmunidad y reproducción.",
      hue: 350,
      icono: "compass",
    },
    {
      id: "ecologia",
      nombre: "Ecología y ambiente",
      corto: "Ecología",
      descripcion:
        "Ecosistemas, poblaciones, flujo de energía, ciclos de la materia y biodiversidad.",
      hue: 120,
      icono: "landmark",
    },
    {
      id: "evolucion",
      nombre: "Evolución y biodiversidad",
      corto: "Evolución",
      descripcion:
        "Selección natural, especiación, evidencias evolutivas y clasificación de los seres vivos.",
      hue: 30,
      icono: "book",
    },
    {
      id: "razonamiento",
      nombre: "Razonamiento científico",
      corto: "Razonamiento",
      descripcion: "Análisis de datos, gráficos y diseños experimentales.",
      hue: 215,
      icono: "chart",
    },
    ENSENANZA("Biología"),
  ],
  "ciencia-ciudadania-media": [
    {
      id: "ambiente",
      nombre: "Ambiente y sostenibilidad",
      corto: "Ambiente",
      descripcion:
        "Cambio climático, consumo sostenible, recursos naturales y Objetivos de Desarrollo Sostenible.",
      hue: 120,
      icono: "landmark",
    },
    {
      id: "salud",
      nombre: "Bienestar y salud",
      corto: "Salud",
      descripcion:
        "Nutrición, estilo de vida saludable, agentes infecciosos, vacunas y organismos transgénicos.",
      hue: 350,
      icono: "compass",
    },
    {
      id: "seguridad",
      nombre: "Seguridad, prevención y autocuidado",
      corto: "Seguridad",
      descripcion:
        "Riesgos socionaturales y sustancias químicas de uso cotidiano: usos, etiquetas y pictogramas.",
      hue: 30,
      icono: "shield",
    },
    {
      id: "tecnologia",
      nombre: "Tecnología y sociedad",
      corto: "Tecnología",
      descripcion:
        "Innovaciones tecnológicas, su impacto en la vida humana y sus implicancias éticas y sociales.",
      hue: 215,
      icono: "flask",
    },
    ENSENANZA("Ciencias para la Ciudadanía"),
  ],
  "filosofia-media": [
    {
      id: "intro",
      nombre: "Introducción a la filosofía y lógica",
      corto: "Introducción",
      descripcion:
        "Problemas filosóficos, argumentación, lógica, falacias y métodos de la filosofía.",
      hue: 215,
      icono: "book",
    },
    {
      id: "ontologia",
      nombre: "Metafísica y ontología",
      corto: "Metafísica",
      descripcion: "El ser, la realidad, la mente, la libertad y la persona en distintos autores.",
      hue: 260,
      icono: "compass",
    },
    {
      id: "epistemologia",
      nombre: "Teoría del conocimiento",
      corto: "Conocimiento",
      descripcion: "Verdad, razón y experiencia, método científico y filosofía de la ciencia.",
      hue: 145,
      icono: "flask",
    },
    {
      id: "etica",
      nombre: "Ética y filosofía política",
      corto: "Ética y política",
      descripcion: "Teorías morales, justicia, derechos, poder y vida en sociedad.",
      hue: 20,
      icono: "users",
    },
    {
      id: "estetica",
      nombre: "Estética",
      corto: "Estética",
      descripcion: "Belleza, arte y experiencia estética.",
      hue: 330,
      icono: "pen",
    },
    ENSENANZA("Filosofía"),
  ],
  "fisica-media": [
    {
      id: "universo",
      nombre: "Universo y Tierra",
      corto: "Universo",
      descripcion: "Sistema solar, astronomía, tectónica de placas y fenómenos del planeta.",
      hue: 260,
      icono: "compass",
    },
    {
      id: "mecanica",
      nombre: "Mecánica, fluidos y ondas",
      corto: "Mecánica",
      descripcion: "Movimiento, fuerzas, energía, presión, ondas, sonido, luz y calor.",
      hue: 215,
      icono: "triangle",
    },
    {
      id: "electro",
      nombre: "Electricidad y magnetismo",
      corto: "Electricidad",
      descripcion: "Carga eléctrica, circuitos, campos magnéticos e inducción.",
      hue: 45,
      icono: "flask",
    },
    {
      id: "nucleo",
      nombre: "Física moderna y nuclear",
      corto: "Física nuclear",
      descripcion: "Átomo, radiactividad y modelos de la física moderna.",
      hue: 340,
      icono: "sigma",
    },
    ENSENANZA("Física"),
  ],
  "historia-media": [
    {
      id: "geografia",
      nombre: "Geografía y territorio",
      corto: "Geografía",
      descripcion:
        "Espacio geográfico, territorio, recursos, población, globalización y desarrollo.",
      hue: 145,
      icono: "compass",
    },
    {
      id: "historia",
      nombre: "Historia universal y de Chile",
      corto: "Historia",
      descripcion:
        "Procesos históricos desde la antigüedad hasta el siglo XX, en el mundo y en Chile.",
      hue: 40,
      icono: "landmark",
    },
    {
      id: "ciudadania",
      nombre: "Formación ciudadana y economía",
      corto: "Ciudadanía",
      descripcion: "Democracia, derechos, Estado, instituciones, economía y participación.",
      hue: 215,
      icono: "users",
    },
    ENSENANZA("Historia, Geografía y Ciencias Sociales"),
  ],
};
AREAS_EBS["artes-visuales-media"] = AREAS_EBS["artes"] ?? [];
AREAS_EBS["ingles-media"] = AREAS_EBS["ingles"] ?? [];
AREAS_EBS["frances-media"] = AREAS_EBS["frances"] ?? [];

AREAS_EBS["quimica-media"] = [
  {
    id: "disoluciones",
    nombre: "Disoluciones",
    corto: "Disoluciones",
    descripcion:
      "Concentración, solubilidad y propiedades coligativas de las disoluciones químicas.",
    hue: 215,
    icono: "flask",
  },
  {
    id: "organica",
    nombre: "Química orgánica",
    corto: "Orgánica",
    descripcion:
      "Estructura y nomenclatura de compuestos orgánicos, hibridación, isomería y estequiometría.",
    hue: 145,
    icono: "triangle",
  },
  {
    id: "reacciones",
    nombre: "Reacciones químicas",
    corto: "Reacciones",
    descripcion: "Ácido-base y pH, reacciones redox, polímeros y biomacromoléculas.",
    hue: 20,
    icono: "flask",
  },
  {
    id: "reactividad",
    nombre: "Reactividad e isótopos",
    corto: "Reactividad",
    descripcion:
      "Termodinámica, equilibrio químico, cinética y aplicaciones de los isótopos radiactivos.",
    hue: 340,
    icono: "sigma",
  },
  {
    id: "razonamiento",
    nombre: "Razonamiento científico",
    corto: "Razonamiento",
    descripcion: "Hipótesis, variables, diseño experimental e interpretación de datos y gráficos.",
    hue: 260,
    icono: "compass",
  },
  ENSENANZA("Química"),
];
AREAS_EBS["educacion-ciudadana-media"] = [
  {
    id: "democracia",
    nombre: "Estado, democracia y derechos humanos",
    corto: "Democracia",
    descripcion:
      "Instituciones democráticas, participación, justicia, derechos humanos y vida en sociedad.",
    hue: 215,
    icono: "users",
  },
  {
    id: "territorio",
    nombre: "Territorio, medioambiente y economía",
    corto: "Territorio y economía",
    descripcion:
      "Territorio, medioambiente, desarrollo sostenible y conceptos básicos de economía.",
    hue: 145,
    icono: "compass",
  },
  ENSENANZA("Educación Ciudadana"),
];
AREAS_EBS["musica-media"] = AREAS_EBS["musica"] ?? [];
AREAS_EBS["edfisica-media"] = AREAS_EBS["edfisica"] ?? [];
AREAS_EBS["tecnologia-media"] = AREAS_EBS["tecnologia"] ?? [];
AREAS_EBS["religion-catolica-media"] = AREAS_EBS["religion-catolica"] ?? [];
AREAS_EBS["religion-evangelica-media"] = AREAS_EBS["religion-evangelica"] ?? [];

/**
 * Ejes de las pruebas de Educación Especial. Siguen los cuatro subdominios del temario oficial 2026 del
 * CPEIP, que son los mismos para las siete especialidades: fundamentos, normativa, caracterización y
 * necesidades de apoyo, y condiciones y estrategias para la participación y el aprendizaje.
 */
const ejesEspecial = (t: TemarioEspecial): Area[] => [
  {
    id: "fundamentos",
    nombre: "Fundamentos de la Educación Especial",
    corto: "Fundamentos",
    descripcion:
      "Modelo biopsicosocial, enfoque ecológico funcional, evolución de la Educación Especial, educación inclusiva y aportes de las normativas.",
    hue: 215,
    icono: "landmark",
    temario: [
      { titulo: "Dominio 1.1 · Fundamentos de la Educación Especial", items: t.fundamentos },
    ],
  },
  {
    id: "normativa",
    nombre: "Normativa y orientaciones de la política vigente",
    corto: "Normativa",
    descripcion:
      "Decreto 170/09, Decreto 83/15, evaluación diagnóstica integral, trabajo colaborativo del equipo de aula y gestión del currículum.",
    hue: 145,
    icono: "contract",
    temario: [
      {
        titulo:
          "Dominio 1.2 · Normativa y orientaciones para la implementación de la política vigente",
        items: t.normativa,
      },
    ],
  },
  {
    id: "caracterizacion",
    nombre: "Caracterización y necesidades de apoyo",
    corto: "Caracterización",
    descripcion:
      "Quiénes son los estudiantes, qué barreras enfrentan, cómo se evalúan y en qué ámbitos requieren apoyo, desde una mirada multidimensional.",
    hue: 25,
    icono: "clipboard",
    temario: [{ titulo: `Dominio 2.1 · ${t.tituloCaracterizacion}`, items: t.caracterizacion }],
  },
  {
    id: "estrategias",
    nombre: "Estrategias para la participación y el aprendizaje",
    corto: "Estrategias",
    descripcion:
      "Condiciones, apoyos y estrategias pedagógicas para enseñar, evaluar y diversificar con estos estudiantes, junto a la familia y la comunidad.",
    hue: 310,
    icono: "users",
    temario: [{ titulo: `Dominio 2.2 · ${t.tituloEstrategias}`, items: t.estrategias }],
  },
];
for (const [id, temario] of Object.entries(TEMARIOS_ESPECIAL)) {
  AREAS_EBS[id] = ejesEspecial(temario);
}
