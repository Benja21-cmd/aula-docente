import type { Area } from "../areas";
import { AREAS_LL } from "../lyl/areas";
import { AREAS_MAT } from "../mat/areas";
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
  "lenguaje-epja-basica": [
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
    ENSENANZA("Lenguaje y Comunicación en la educación de personas jóvenes y adultas"),
  ],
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
  "lengua-indigena-mapuzungun": [
    {
      id: "oral",
      nombre: "Comunicación oral en Lengua Mapuzungun",
      corto: "Comunicación oral",
      descripcion:
        "Rasgos fonológicos, morfosintácticos y semánticos de la lengua oral, y prácticas de comunicación oral del pueblo mapuche: contexto, interlocutores, propósito, registro y vocabulario.",
      hue: 200,
      icono: "radio",
      temario: [
      {
        titulo: "Dominio 1.1 · Características de la lengua oral del pueblo Mapuche.",
        items: [
          "Distinguir las características fonológicas, morfosintácticas y/o semánticas de la Lengua Mapuzungun, en contexto oral.",
          "Transmitir las significaciones culturales en el lenguaje oral de la Lengua Mapuzungun, en contexto oral.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Prácticas de comunicación oral del pueblo Mapuche.",
        items: [
          "Establecer los elementos presentes en situaciones de comunicación oral propias del pueblo Mapuche, en contextos intra e interculturales (familiares, comunitarios o ceremoniales), tales como: contexto, interlocutores, propósito comunicativo y registro de habla.",
          "Evaluar, en prácticas discursivas, en contextos intra e interculturales, vocabulario relacionado con nociones de espacio, tiempo y parentesco propias del pueblo Mapuche, y otras palabras y expresiones de la vida cotidiana, culturalmente significativas.",
        ],
      },
    ],
    },
    {
      id: "tradicion",
      nombre: "Tradición oral y prácticas interculturales del pueblo mapuche",
      corto: "Tradición oral",
      descripcion:
        "Canciones, ceremonias, relatos y cosmovisión del pueblo mapuche, y prácticas de relación intercultural.",
      hue: 25,
      icono: "landmark",
      temario: [
      {
        titulo: "Dominio 2.1 · Características y elementos expresivos de las culturas y las tradiciones orales del pueblo Mapuche.",
        items: [
          "Considerar el propósito socializador, formativo y de transmisión de valores culturales en canciones tradicionales propias del ámbito familiar, social y ceremonial del pueblo Mapuche.",
          "Describir elementos centrales de contextos rituales y ceremoniales del pueblo Mapuche, tales como: participantes, roles, distribución espacial de los participantes y autoridades, actitudes de los participantes, pautas de comportamiento, hitos de las ceremonias, explicación de las etapas de la ceremonia, objetos utilizados y su función, entre otras.",
          "Transmitir a partir de relatos locales, familiares, territoriales y de la memoria histórica local, las significaciones culturales del pueblo Mapuche.",
          "Distinguir y transmitir los elementos centrales de la cosmovisión del pueblo Mapuche, presentes en los relatos fundacionales y cosmogónicos, provenientes de la tradición oral.",
          "Reconocer, en relatos contemporáneos, elementos ancestrales de la cultura Mapuche propios de su cosmovisión y valores culturales, así como sus actualizaciones sincréticas.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Prácticas interculturales del pueblo Mapuche.",
        items: [
          "Relacionar convergencias y divergencias entre relatos orales fundacionales, cosmogónicos y de la memoria histórica y local provenientes de distintas culturas.",
          "Determinar prácticas de relación intercultural en situaciones cotidianas del pueblo Mapuche, en las que la comunidad tiene acceso a dialogar e interactuar con personas de otras culturas y/o comunidades.",
          "Analizar situaciones de encuentro e intercambio social, cultural, económico o productivo reconociendo aspectos culturales y/o funcionales entre personas o comunidades indígenas y no indígenas, que favorecen o dificultan el desarrollo de prácticas interculturales.",
        ],
      },
    ],
    },
    {
      id: "escrita",
      nombre: "Comunicación escrita en Lengua Mapuzungun",
      corto: "Comunicación escrita",
      descripcion:
        "Escritura y gramática de la lengua, y análisis de textos escritos del pueblo mapuche.",
      hue: 150,
      icono: "pen",
      temario: [
      {
        titulo: "Dominio 3.1 · Características de la lengua escrita del pueblo Mapuche.",
        items: [
          "Distinguir y transmitir las particularidades del lenguaje escrito o formas de representación gráfica de la Lengua Mapuzungun (sistemas de escritura no alfabéticas o grafemarios).",
          "Explicar nociones gramaticales de la escritura de la Lengua Mapuzungun.",
          "Identificar en textos nociones semánticas asociadas a la cosmovisión y significación cultural de elementos de la tradición local y territorial y de la vida social del pueblo Mapuche, en formato escrito.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Textos escritos de la Lengua Mapuzungun.",
        items: [
          "Inferir las características y propósitos de diversos textos en formato escrito referidos a la vida familiar, social y cultural del pueblo Mapuche.",
          "Analizar diversos textos de la tradición oral propios del pueblo Mapuche, en formato escrito.",
          "Relacionar convergencias y divergencias de los contenidos de diversos textos tradicionales y actuales propios del pueblo Mapuche, en formato escrito.",
          "Relacionar textos en formato escrito con el contexto social indígena actual y/o de autores indígenas contemporáneos de la Lengua Mapuzungun.",
        ],
      },
    ],
    },
    {
      ...ENSENANZA("Lengua Mapuzungun"),
      temario: [
      {
        titulo: "Dominio 4.1 · Enseñanza en la asignatura de Lengua Mapuzungun.",
        items: [
          "Determinar prácticas pedagógicas para abordar aprendizajes de la lengua y cultura propios del subeje de Comunicación oral, integrando habilidades, conocimientos y actitudes interculturales en diversos contextos de aprendizaje y usos en los que se pone en práctica la Lengua Mapuzungun.",
          "Determinar prácticas pedagógicas para abordar aprendizajes de la lengua y cultura propios del subeje de Tradición oral, integrando habilidades, conocimientos y actitudes interculturales en diversos contextos de aprendizaje y usos en los que se pone en práctica la Lengua Mapuzungun.",
          "Evaluar prácticas pedagógicas para abordar aprendizajes de la lengua y cultura propios del eje de Comunicación escrita, integrando habilidades, conocimientos y actitudes interculturales en diversos contextos de aprendizaje y usos en los que se pone en práctica la Lengua Mapuzungun.",
          "Determinar prácticas pedagógicas que incorporan las identidades étnicas y culturales, para favorecer la valoración y el entendimiento por la diversidad lingüística, cultural y social de sus estudiantes.",
          "Evaluar estrategias pedagógicas para favorecer la comprensión de saberes ancestrales en relación con su sentido práctico en la vida cotidiana.",
          "Sugerir actividades, decisiones, intervenciones y preguntas desafiantes del docente que favorezcan la comprensión de las culturas y las habilidades comunicativas asociadas a la Lengua Mapuzungun.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Evaluación de los aprendizajes en la asignatura Lengua Mapuzungun.",
        items: [
          "Proponer indicadores de evaluación o desempeños que dan cuenta del logro de los aprendizajes y habilidades comunicativas de los estudiantes en la asignatura Lengua Mapuzungun.",
          "Proponer situaciones de evaluación pertinentes o instrumentos, para evaluar los Objetivos de Aprendizaje de la asignatura Lengua Mapuzungun, y que permitan obtener información precisa respecto de lo que los estudiantes han aprendido.",
          "Caracterizar prácticas e interacciones pedagógicas que contribuyen a retroalimentar formativamente el aprendizaje de los estudiantes en la asignatura Lengua Mapuzungun.",
        ],
      },
    ],
    },
  ],
  "lengua-indigena-aymara": [
    {
      id: "oral",
      nombre: "Comunicación oral en Lengua Aymara",
      corto: "Comunicación oral",
      descripcion:
        "Rasgos fonológicos, morfosintácticos y semánticos de la lengua oral, y prácticas de comunicación oral del pueblo aymara: contexto, interlocutores, propósito, registro y vocabulario.",
      hue: 200,
      icono: "radio",
      temario: [
      {
        titulo: "Dominio 1.1 · Características de la lengua oral del pueblo Aymara.",
        items: [
          "Distinguir las características fonológicas, morfosintácticas y/o semánticas de la Lengua Aymara, en contexto oral.",
          "Distinguir las significaciones culturales en el lenguaje oral de la Lengua Aymara.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Prácticas de comunicación oral del pueblo Aymara.",
        items: [
          "Distinguir los elementos presentes en situaciones de comunicación oral propias del pueblo Aymara, en contextos intra e interculturales (familiares, comunitarios o ceremoniales), tales como: contexto, interlocutores, propósito comunicativo y registro de habla.",
          "Identificar, en prácticas discursivas, en contextos intra e interculturales, vocabulario relacionado con nociones de espacio, tiempo y parentesco propias del pueblo Aymara, y otras palabras y expresiones de la vida cotidiana, culturalmente significativas.",
        ],
      },
    ],
    },
    {
      id: "tradicion",
      nombre: "Tradición oral y prácticas interculturales del pueblo aymara",
      corto: "Tradición oral",
      descripcion:
        "Canciones, ceremonias, relatos y cosmovisión del pueblo aymara, y prácticas de relación intercultural.",
      hue: 25,
      icono: "landmark",
      temario: [
      {
        titulo: "Dominio 2.1 · Características y elementos expresivos de las culturas y las tradiciones orales del pueblo Aymara.",
        items: [
          "Identificar el propósito socializador, formativo y de transmisión de valores culturales en canciones tradicionales propias del ámbito familiar, social y ceremonial del pueblo Aymara.",
          "Distinguir elementos centrales de contextos rituales y ceremoniales del pueblo Aymara, tales como: participantes, roles, distribución espacial de los participantes y autoridades, actitudes de los participantes, pautas de comportamiento, hitos de las ceremonias, explicación de las etapas de la ceremonia, objetos utilizados y su función, entre otras.",
          "Reconocer, en relatos locales, familiares, territoriales y de la memoria histórica local, las significaciones culturales del pueblo Aymara.",
          "Distinguir elementos centrales de la cosmovisión del pueblo Aymara, presentes en los relatos fundacionales y cosmogónicos, provenientes de la tradición oral.",
          "Reconocer, en relatos contemporáneos, elementos ancestrales de la cultura Aymara propios de su cosmovisión y valores culturales, así como sus actualizaciones sincréticas.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Prácticas interculturales del pueblo Aymara.",
        items: [
          "Establecer convergencias y divergencias entre relatos orales fundacionales, cosmogónicos y de la memoria histórica y local provenientes de distintas culturas.",
          "Identificar prácticas de relación intercultural en situaciones cotidianas del pueblo Aymara, en las que la comunidad tiene acceso a dialogar e interactuar con personas de otras culturas y/o comunidades.",
          "Analizar situaciones de encuentro e intercambio social, cultural, económico o productivo reconociendo aspectos culturales y/o funcionales entre personas o comunidades indígenas y no indígenas, que favorecen o dificultan el desarrollo de prácticas interculturales.",
        ],
      },
    ],
    },
    {
      id: "escrita",
      nombre: "Comunicación escrita en Lengua Aymara",
      corto: "Comunicación escrita",
      descripcion:
        "Escritura y gramática de la lengua, y análisis de textos escritos del pueblo aymara.",
      hue: 150,
      icono: "pen",
      temario: [
      {
        titulo: "Dominio 3.1 · Características de la lengua escrita del pueblo Aymara.",
        items: [
          "Distinguir nociones gramaticales de la escritura de la Lengua Aymara.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Textos escritos de la Lengua Aymara.",
        items: [
          "Identificar las características y propósitos de diversos textos en formato escrito referidos a la vida familiar, social y cultural del pueblo Aymara.",
          "Interpretar diversos textos de la tradición oral propios del pueblo Aymara, en formato escrito.",
          "Interpretar textos en formato escrito relacionados con el contexto social indígena actual y/o de autores indígenas contemporáneos de la Lengua Aymara.",
        ],
      },
    ],
    },
    {
      ...ENSENANZA("Lengua Aymara"),
      temario: [
      {
        titulo: "Dominio 4.1 · Enseñanza en la asignatura de Lengua Aymara.",
        items: [
          "Determinar prácticas pedagógicas para abordar aprendizajes de la lengua y cultura propios del subeje de Comunicación oral, integrando habilidades, conocimientos y actitudes interculturales en diversos contextos de aprendizaje y usos en los que se pone en práctica la Lengua Aymara.",
          "Determinar prácticas pedagógicas para abordar aprendizajes de la lengua y cultura propios del subeje de Tradición oral, integrando habilidades, conocimientos y actitudes interculturales en diversos contextos de aprendizaje y usos en los que se pone en práctica la Lengua Aymara.",
          "Determinar prácticas pedagógicas para abordar aprendizajes de la lengua y cultura propios del eje de Comunicación escrita, integrando habilidades, conocimientos y actitudes interculturales en diversos contextos de aprendizaje y usos en los que se pone en práctica la Lengua Aymara.",
          "Reconocer prácticas pedagógicas que incorporan las identidades étnicas y culturales, para favorecer la valoración y el entendimiento por la diversidad lingüística, cultural y social de sus estudiantes.",
          "Reconocer estrategias pedagógicas para favorecer la comprensión de saberes ancestrales en relación con su sentido práctico en la vida cotidiana.",
          "Identificar actividades, decisiones, intervenciones y preguntas desafiantes del docente que favorezcan la comprensión de las culturas y las habilidades comunicativas asociadas a la Lengua Aymara.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Evaluación de los aprendizajes en la asignatura Lengua Aymara",
        items: [
          "Seleccionar estrategias, actividades o instrumentos pertinentes para evaluar los Objetivos de Aprendizaje de la asignatura Lengua Aymara.",
          "Caracterizar prácticas e interacciones pedagógicas que contribuyen a retroalimentar formativamente el aprendizaje de los/as estudiantes en la asignatura Lengua Aymara.",
        ],
      },
    ],
    },
  ],
};
AREAS_EBS["matematica-epja-basica"] = [
  ...(AREAS_EBS["matematica"] ?? []).filter((a) => a.id !== "ensenanza"),
  ENSENANZA("Matemática en la educación de personas jóvenes y adultas"),
];
AREAS_EBS["ciencias-epja-basica"] = [
  ...(AREAS_EBS["ciencias"] ?? []).filter((a) => a.id !== "ensenanza"),
  ENSENANZA("Ciencias Naturales en la educación de personas jóvenes y adultas"),
];
AREAS_EBS["lenguaje-epja-media"] = AREAS_LL;
AREAS_EBS["matematica-epja-media"] = AREAS_MAT;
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

/** Ejes de Atención de Párvulos (Educación Media Técnico Profesional): los cinco dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["atencion-parvulos-tp"] = [
  {
    id: "fundamentos",
    nombre: "Fundamentos y experiencias educativas",
    corto: "Fundamentos",
    descripcion:
      "Desarrollo integral de los párvulos, principios pedagógicos y fundamentos de las BCEP, y estrategias metodológicas por núcleo de aprendizaje y evaluación.",
    hue: 250,
    icono: "clipboard",
    temario: [
      {
        titulo: "Dominio 1.1 · Desarrollo integral de los párvulos",
        items: [
          "Identificar las características generales del desarrollo cognitivo y del lenguaje de niños y niñas de cero a seis años.",
          "Identificar las características generales del desarrollo motriz de niños y niñas de cero a seis años.",
          "Identificar las características generales del desarrollo socioemocional de niños y niñas de cero a seis años.",
          "Identificar las distintas etapas del juego (juego funcional o de ejercicios, simbólico, reglado y de construcción) y sus características.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Principales fundamentos de la Educación Parvularia y BCEP",
        items: [
          "Identificar los principios pedagógicos y los énfasis curriculares presentes en las BCEP y sus características.",
          "Reconocer en una situación de rutina de aprendizaje los principios pedagógicos de las BCEP (bienestar, actividad, singularidad, potenciación, relación, unidad, significado y juego).",
          "Identificar los fundamentos de las principales teorías de la Educación Parvularia.",
        ],
      },
      {
        titulo: "Dominio 1.3 · Estrategias metodológicas",
        items: [
          "Reconocer las características propias de diversos textos literarios y no literarios.",
          "Identificar estrategias pedagógicas y recursos educativos relacionados con los aprendizajes esperados del núcleo de Lenguaje verbal.",
          "Reconocer elementos básicos de la música: ritmo, pulso, acento, silencio, duración, altura, velocidad, intensidad, timbre.",
          "Identificar las características de distintos instrumentos y danzas del folclor chileno.",
          "Identificar las características de las técnicas relacionadas con la expresión plástica.",
          "Identificar estrategias pedagógicas y recursos educativos relacionados con los aprendizajes esperados del núcleo de Lenguaje artístico.",
          "Identificar estrategias pedagógicas y recursos educativos relacionados con los aprendizajes esperados del núcleo Exploración del entorno natural.",
          "Identificar estrategias pedagógicas y recursos educativos relacionados con los aprendizajes esperados del núcleo Comprensión del entorno sociocultural.",
          "Identificar estrategias pedagógicas y recursos educativos relacionados con los aprendizajes esperados del núcleo Pensamiento matemático.",
          "Identificar estrategias pedagógicas inclusivas considerando características religiosas, étnicas, culturales, necesidades educativas especiales (NEE), entre otras.",
          "Seleccionar estrategias para una resolución pacífica de conflictos en situaciones pedagógicas, para promover el buen trato.",
          "Identificar estrategias de comunicación efectiva con las familias.",
          "Identificar las principales características del Diseño Universal para el Aprendizaje.",
        ],
      },
      {
        titulo: "Dominio 1.4 · Evaluación",
        items: [
          "Identificar los diferentes instrumentos de evaluación y sus características.",
          "Identificar las características de la evaluación de diagnóstico, de proceso y de cierre, y su importancia para el proceso de enseñanza-aprendizaje.",
          "Identificar las características de los distintos tipos de evaluación (por ejemplo, coevaluación, heteroevaluación, autoevaluación).",
          "Evaluar decisiones pedagógicas a partir de resultados de evaluaciones.",
        ],
      },
    ],
  },
  {
    id: "salud",
    nombre: "Salud y bienestar",
    corto: "Salud",
    descripcion:
      "Identificación y manejo de enfermedades comunes, accidentes y primeros auxilios, y detección y manejo inicial de la vulneración de derechos.",
    hue: 0,
    icono: "triangle",
    temario: [
      {
        titulo:
          "Dominio 2.1 · Identificación y manejo de enfermedades comunes, accidentes y vulneración de derechos",
        items: [
          "Reconocer el concepto de salud y sus características más importantes, diferenciándolo del de enfermedad.",
          "Aplicar el protocolo frente a síntomas de enfermedades.",
          "Reconocer la técnica correcta para la administración de medicamentos (orales, tópicos, por inhalación) y el control de temperatura.",
          "Reconocer el procedimiento correcto para el control del peso y talla.",
          "Reconocer el protocolo y la técnica de primeros auxilios asociados a: lesiones traumáticas (inmovilización y vendaje), cuerpos extraños (garganta, oídos, nariz, ojos), tratamiento de heridas, picaduras, mordeduras, quemaduras, paro cardiorrespiratorio.",
          "Identificar las características del Programa Nacional de Inmunización y su calendarización.",
          "Reconocer medidas de higiene de los espacios para la prevención de enfermedades (temporalidad o técnica).",
          "Identificar tipos y señales de vulneración de derechos (maltrato) de acuerdo con las Orientaciones para el Buen Trato en Educación Parvularia.",
          "Identificar procedimientos iniciales luego de la detección de vulneración de derechos (maltrato) de acuerdo con las Orientaciones para el Buen Trato en Educación Parvularia.",
          "Identificar factores de riesgo de vulneración de derechos (maltrato) de acuerdo con las Orientaciones para el Buen Trato en Educación Parvularia.",
        ],
      },
    ],
  },
  {
    id: "cuidado",
    nombre: "Cuidado y promoción de hábitos",
    corto: "Cuidado",
    descripcion:
      "Fundamentos y técnicas de alimentación, incluida la lactancia, y estrategias para la higiene, el aseo y la presentación personal de los párvulos.",
    hue: 145,
    icono: "users",
    temario: [
      {
        titulo: "Dominio 3.1 · Alimentación",
        items: [
          "Reconocer los fundamentos que sustentan las diversas técnicas y procedimientos de alimentación (seguridad, higiene, digestión, progresiva autonomía).",
          "Identificar tipos de alimentos de acuerdo con su aporte nutricional en el contexto de una alimentación saludable (variada y equilibrada).",
          "Identificar la importancia y los beneficios de la lactancia materna efectiva.",
          "Relacionar criterios de ambientación durante la lactancia con el efecto que producen en este proceso.",
          "Identificar las técnicas y protocolos (postura, higiene, entre otros) para una alimentación adecuada.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Higiene, aseo y presentación personal",
        items: [
          "Identificar la técnica de muda para un adecuado aseo de los párvulos de acuerdo con el manual de salud.",
          "Reconocer la forma de promover el control de esfínteres en una situación dada (ritmo, grado de madurez, autonomía, etc.).",
          "Identificar estrategias asociadas a la formación de hábitos de higiene, orden y autocuidado (por ejemplo, cepillado de dientes, lavado de manos, peinado, uso de artículos de aseo, vestirse y desvestirse, entre otros) de acuerdo con el momento del desarrollo del párvulo.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de tecnologías de la información y la comunicación en la especialidad de Atención de Párvulos.",
    hue: 80,
    icono: "shield",
    temario: [
      {
        titulo:
          "Dominio 4.1 · Sustentabilidad ambiental en la especialidad de Atención de Párvulos",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Disposición al trabajo en la especialidad de Atención de Párvulos",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 4.3 · Uso de Tecnologías de la Información y Comunicación-TIC en la especialidad de Atención de Párvulos",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje en la especialidad de Atención de Párvulos.",
    hue: 310,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 5.1 · Currículum de EMTP en la especialidad de Atención de Párvulos",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 5.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Atención de Párvulos",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 5.3 · Evaluación para el aprendizaje EMTP en la especialidad de Atención de Párvulos",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Conectividad y Redes (Educación Media Técnico Profesional): los seis dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["conectividad-redes-tp"] = [
  {
    id: "instalacion",
    nombre: "Instalación de redes",
    corto: "Instalación",
    descripcion:
      "Redes de área local cableadas e inalámbricas, planes de direccionamiento IP, y configuración e instalación de sistemas operativos.",
    hue: 250,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 1.1 · Redes de área local cableadas e inalámbricas",
        items: [
          "Identificar características técnicas de proyectos de Conectividad y redes, de acuerdo con las demandas particulares de cada proyecto.",
          "Describir planos y/o diagramas de una red de área local.",
          "Describir el plan de direccionamiento IP que asegure la conectividad y comunicación entre equipos y dispositivos de una red de área local.",
          "Describir operaciones de conectividad y optimización de redes utilizando instrumentos de medición y certificación, considerando estándares predeterminados y normas de seguridad.",
          "Reconocer las condiciones que permiten instalar y/o configurar una red local inalámbrica Wireless Local Area Network (WLAN), cumpliendo con los procedimientos preestablecidos y previniendo situaciones de riesgo.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Configuración e instalación de sistemas operativos",
        items: [
          "Aplicar procedimientos establecidos en manuales del fabricante para la instalación y configuración de sistemas operativos.",
          "Identificar riesgos a prevenir mediante la aplicación de normas de seguridad.",
          "Seleccionar las herramientas a utilizar en los procesos de instalación, armado y configuración de sistemas operativos.",
        ],
      },
    ],
  },
  {
    id: "manejo-info",
    nombre: "Manejo de información y datos informáticos en redes",
    corto: "Manejo de datos",
    descripcion:
      "Conexión y señales en equipos y redes de área local, normas de seguridad y protocolos preestablecidos, y seguridad informática en la red.",
    hue: 25,
    icono: "barcode",
    temario: [
      {
        titulo:
          "Dominio 2.1 · Conexión y señales en equipos y redes de área local: normas de seguridad y protocolos preestablecidos",
        items: [
          "Clasificar materiales, equipos y herramientas de medición y certificación de calidad para realizar pruebas de conexión y señales en una organización.",
          "Determinar acciones para llevar a cabo un plan de direccionamiento que permita establecer direcciones y subredes IP válidas.",
          "Explicar los procedimientos técnicos establecidos para configurar un router (enrutador) utilizando los comandos del sistema operativo del equipo.",
          "Explicar procedimiento de utilización de instrumentos de medición y certificación en la verificación de redes de área local considerando normas de seguridad.",
          "Describir mejoras en una red de área local, a partir de información proporcionada por mediciones de conexión y señales de equipos en red.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Seguridad informática en redes de área local",
        items: [
          "Describir procedimientos y especificaciones técnicas y de seguridad necesarios para administrar recursos compartidos de la red de área local.",
          "Escoger técnicas de filtrado de tráfico, listas de control de acceso u otras que permitan monitorear la red de área local.",
        ],
      },
    ],
  },
  {
    id: "mantenimiento",
    nombre: "Mantenimiento de redes de área local",
    corto: "Mantenimiento",
    descripcion:
      "Planes de mantención preventiva y correctiva de hardware, e instalación de software de productividad y programas utilitarios en la red.",
    hue: 145,
    icono: "truck",
    temario: [
      {
        titulo:
          "Dominio 3.1 · Planes de mantención preventiva y correctiva de hardware en redes de área local",
        items: [
          "Identificar procedimientos de mantención preventiva y/o actualización del hardware de un computador personal y de equipos de comunicación, cumpliendo con normativa, procedimiento y protocolos establecidos.",
          "Identificar procedimientos de mantención correctiva del hardware de computadores personales, cumpliendo con normativa, procedimientos y protocolos establecidos.",
        ],
      },
      {
        titulo:
          "Dominio 3.2 · Instalación de software de productividad y programas utilitarios en redes de área local",
        items: [
          "Reconocer especificaciones técnicas, procedimientos establecidos y requerimientos del usuario y seguridad en el trabajo, necesarias para instalar y actualizar software de productividad en un computador personal.",
          "Describir la instalación o actualización de software de productividad y programas utilitarios en un computador personal.",
          "Describir la configuración y administración de software de productividad y programas utilitarios de acuerdo con protocolos establecidos.",
          "Describir herramientas necesarias para la administración del Sistema operativo.",
        ],
      },
    ],
  },
  {
    id: "respaldo",
    nombre: "Respaldo de informaciones en redes de área local",
    corto: "Respaldo",
    descripcion:
      "Protocolos de respaldo y almacenamiento, gestión de cuentas y perfiles de usuario, y gestión del servicio de Directorio.",
    hue: 0,
    icono: "boxes",
    temario: [
      {
        titulo: "Dominio 4.1 · Soporte e integridad de la información",
        items: [
          "Distinguir protocolos de respaldo y almacenamiento que permitan, en caso de fallas, asegurar la integridad de la información.",
          "Seleccionar herramientas de administración del sistema operativo para gestionar cuentas, perfiles de usuarios y grupos de una red de área local.",
          "Describir procedimientos técnicos, normas y plazos establecidos en la organización para gestionar servicio de Directorio.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de tecnologías de la información y la comunicación en la especialidad de Conectividad y Redes.",
    hue: 80,
    icono: "shield",
    temario: [
      {
        titulo:
          "Dominio 5.1 · Sustentabilidad ambiental en la especialidad de Conectividad y Redes",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Disposición al trabajo en la especialidad de Conectividad y Redes",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 5.3 · Uso de Tecnologías de la Información y la Comunicación-TIC en la especialidad de Conectividad y Redes",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje en la especialidad de Conectividad y Redes.",
    hue: 310,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 6.1 · Currículum de EMTP en la especialidad de Conectividad y Redes",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 6.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Conectividad y Redes",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 6.3 · Evaluación para el aprendizaje EMTP en la especialidad de Conectividad y Redes",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Construcción (Educación Media Técnico Profesional): los trece dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["construccion-tp"] = [
  {
    id: "muestras",
    nombre: "Toma de muestras",
    corto: "Muestras",
    descripcion:
      "Selección de muestras, herramientas y ensayos de uso frecuente en obras de construcción y obras viales, e interpretación de sus resultados.",
    hue: 250,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 1.1 · Análisis de muestras en edificación y obras viales",
        items: [
          "Seleccionar muestras de acuerdo con el ensayo a realizar según normativas.",
          "Identificar herramientas, equipos o maquinaria para la toma de muestras o ejecución de ensayos.",
          "Identificar tipos de ensayos de uso frecuente, requeridos en obras de construcción u obras viales, de acuerdo con la normativa.",
          "Interpretar resultados de ensayos de uso frecuente, requeridos en una obra de construcción u obras viales.",
          "Identificar procedimientos de toma de muestras de acuerdo con los requerimientos de una obra de construcción o vial.",
          "Reconocer los procedimientos para la toma de muestras o ejecución de ensayos de acuerdo con requerimientos estructurales (por ejemplo, materialidad), momento del proceso constructivo (por ejemplo, antes, durante o después de la ejecución de la partida) y normativas.",
        ],
      },
    ],
  },
  {
    id: "faenas_seguridad",
    nombre: "Instalación de faenas y seguridad en obra",
    corto: "Faenas y seguridad",
    descripcion:
      "Instalación de faenas, trazado y carpintería de faenas, y condiciones de seguridad para los trabajadores en obra.",
    hue: 15,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 2.1 · Instalación de faenas",
        items: [
          "Identificar equipos y/o herramientas para la instalación de trabajos de faenas, de acuerdo con la materialidad y sus procedimientos constructivos (prefabricados o in situ).",
          "Identificar condiciones de seguridad y de cuidado del medioambiente en instalaciones de faenas de acuerdo con la normativa según corresponda (OGUC; Manual de carreteras y CCHC Buenas Prácticas).",
          "Identificar las condiciones que determinan el tipo de instalaciones de faenas de acuerdo con las condiciones de contexto y normativas vigentes.",
          "Identificar procedimientos para trazar instalaciones de faenas, de acuerdo con indicaciones de planos y/o normativa vigente.",
          "Reconocer procedimientos para verificar un trazado en una faena.",
          "Identificar materiales para la ejecución de trabajos de carpintería en la instalación de faenas, de acuerdo con procedimientos constructivos.",
          "Detectar errores en obras de carpintería de instalación de faenas según especificaciones técnicas.",
          "Identificar tipo o función de una instalación de faena de acuerdo con planos o bosquejos.",
          "Identificar herramientas y/o maquinarias para trazar instalaciones de faenas, de acuerdo con planos.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Seguridad en obra",
        items: [
          "Identificar errores en el armado y/o uso de infraestructura que afectan la seguridad de los trabajadores, por ejemplo, andamios, rampas, escalas, u otros, de acuerdo con recomendaciones de mutuales de seguridad.",
          "Seleccionar medidas de seguridad para los trabajadores en faenas de edificación, terminaciones u obras viales, según tareas y requerimientos dados, de acuerdo con recomendaciones de mutuales de seguridad.",
          "Identificar EPP en el trabajo de faenas (taller de enfierradura, taller mecánico, maniobras de maquinarias, movimientos de tierra, taller de carpintería, entre otros), considerando la normativa vigente.",
          "Identificar errores en procedimientos de construcción que afectan la seguridad.",
          "Identificar acciones de riesgo de los trabajadores que afectan su seguridad.",
        ],
      },
    ],
  },
  {
    id: "planos",
    nombre: "Planos",
    corto: "Planos",
    descripcion:
      "Lectura e interpretación de planos de obras de edificación, terminaciones y obras viales: cubicación, escala y magnitudes.",
    hue: 200,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 3.1 · Lectura e interpretación de planos",
        items: [
          "Cubicar materiales necesarios para una obra a partir de un plano.",
          "Calcular áreas, distancias, volúmenes, pendientes u otras magnitudes a partir de planos o esquemas.",
          "Determinar magnitudes (áreas, distancias y volúmenes) de partidas de la obra a partir de la escala de un plano.",
          "Interpretar información básica contenida en planos, cortes, detalles u otros, sobre obras de edificación, terminaciones y obras viales (por ejemplo: fundaciones, estructuras de hormigón, muros, muebles, entre otros).",
        ],
      },
    ],
  },
  {
    id: "albanileria",
    nombre: "Albañilería",
    corto: "Albañilería",
    descripcion:
      "Estructuras de albañilería armada y confinada, su trazado, cubicación y los errores habituales del proceso constructivo.",
    hue: 35,
    icono: "warehouse",
    temario: [
      {
        titulo: "Dominio 4.1 · Estructuras de albañilería",
        items: [
          "Identificar tipos de estructuración de muros de albañilería de acuerdo con la disposición del ladrillo (cabeza, soga, pandereta) y/o la estructuración (confinada o armada) y/o el tipo de ladrillo (macizo o hueco).",
          "Explicar la función estructural de los muros de albañilería armada y confinada de acuerdo con sus características constructivas.",
          "Identificar equipos y herramientas para la ejecución o trazado de una obra de albañilería, de acuerdo con especificaciones técnicas.",
          "Interpretar planos de estructuras de albañilería.",
          "Cubicar elementos o materiales de una obra de albañilería, de acuerdo con especificaciones técnicas.",
          "Identificar procedimientos y materiales para la construcción de obras de albañilería considerando el trazado o las especificaciones técnicas.",
          "Identificar errores ocurridos durante el proceso constructivo de una obra de albañilería a partir de fallas detectadas.",
        ],
      },
    ],
  },
  {
    id: "hormigon",
    nombre: "Hormigón",
    corto: "Hormigón",
    descripcion:
      "Estructuras de hormigón armado, enfierradura, procesos constructivos y fallas detectadas en obras de hormigón.",
    hue: 275,
    icono: "landmark",
    temario: [
      {
        titulo: "Dominio 5.1 · Estructuras de hormigón armado",
        items: [
          "Identificar tipos de estructuraciones de hormigón armado utilizado en edificaciones considerando sus funciones.",
          "Identificar equipos, máquinas o herramientas para el trazado o la ejecución de los trabajos en obra de estructuras de hormigón armado, de acuerdo con procedimientos constructivos.",
          "Identificar las fuerzas que actúan sobre las estructuras de hormigón armado.",
          "Explicar procesos constructivos de hormigón armado a partir de las fuerzas que actúan sobre la estructura.",
          "Identificar procesos constructivos de hormigón (armado, pretensado, postensado) de acuerdo con requerimientos dados del proyecto (número de barras, sección, confinamiento, tipo de hormigón, aditivos, entre otros).",
          "Seleccionar aditivos a utilizar, de acuerdo con un propósito determinado (por ejemplo, transporte, condiciones climáticas, u otras).",
          "Identificar procedimientos de enfierradura de acuerdo con la estructura constructiva y sus características.",
          "Identificar las características o funciones de la enfierradura en procesos de construcción.",
          "Interpretar simbología presente en planos o detalles de estructuras de hormigón armado.",
          "Cubicar elementos y materiales para una obra de hormigón armado, de acuerdo con las especificaciones técnicas y/o planos.",
          "Identificar procedimientos o etapas para la construcción de elementos estructurales (fundación, muro, viga, losa, pilar) de acuerdo con requerimientos dados.",
          "Explicar errores ocurridos durante el proceso constructivo de una obra de estructuras de hormigón armado a partir de fallas detectadas.",
          "Detectar fallas en estructuras de hormigón armado.",
        ],
      },
    ],
  },
  {
    id: "carpinteria",
    nombre: "Carpintería para la edificación",
    corto: "Carpintería",
    descripcion:
      "Procesos constructivos de tabiquería y techumbre, su cubicación, materiales y fallas detectadas.",
    hue: 95,
    icono: "truck",
    temario: [
      {
        titulo: "Dominio 6.1 · Tabiquería y techumbre",
        items: [
          "Seleccionar procesos constructivos utilizados en carpintería estructural de tabiquería y/o techumbre, según requerimientos dados.",
          "Interpretar planos de tabiques y techumbres.",
          "Cubicar elementos y materiales para obras de tabiquería o techumbre.",
          "Seleccionar materiales, equipos o herramientas para la ejecución de obras tabiquería o techumbre.",
          "Detectar fallas en estructuras de tabiquería y/o techumbre.",
          "Explicar errores ocurridos durante el proceso constructivo de tabiquería y techumbre a partir de fallas detectadas.",
        ],
      },
    ],
  },
  {
    id: "impermeabilizacion",
    nombre: "Impermeabilización y aislamiento",
    corto: "Impermeabilización",
    descripcion:
      "Operaciones y materiales de impermeabilización y aislación, incluidas cubiertas y evacuación de aguas lluvia.",
    hue: 190,
    icono: "boxes",
    temario: [
      {
        titulo: "Dominio 7.1 · Técnicas de impermeabilización y aislamiento",
        items: [
          "Identificar las operaciones, secuencias y/o criterios de impermeabilización o aislación según requerimientos del proyecto.",
          "Interpretar planos de obras de impermeabilización, aislamiento o de cubiertas y evacuación de aguas lluvia.",
          "Seleccionar materiales, equipos o herramientas para la ejecución de trabajos de impermeabilización o aislamiento.",
          "Cubicar elementos y materiales para obras de impermeabilización o aislación, incluido de cubiertas y evacuación de aguas lluvia.",
          "Identificar materiales para la ejecución de trabajos de impermeabilización o aislamiento.",
        ],
      },
    ],
  },
  {
    id: "revestimientos",
    nombre: "Revestimientos",
    corto: "Revestimientos",
    descripcion:
      "Tipos de revestimientos interiores y exteriores, sus materiales, herramientas y errores habituales.",
    hue: 330,
    icono: "clipboard",
    temario: [
      {
        titulo: "Dominio 8.1 · Técnicas de revestimientos",
        items: [
          "Seleccionar tipos de revestimientos interiores y/o exteriores de acuerdo con criterios de habitabilidad dados y condiciones climáticas.",
          "Interpretar planos de obras de revestimientos.",
          "Identificar materiales, equipos o herramientas para revestimiento de superficies.",
          "Explicar errores ocurridos durante la selección o proceso de revestimiento.",
        ],
      },
    ],
  },
  {
    id: "muebles",
    nombre: "Muebles, puertas y ventanas",
    corto: "Muebles",
    descripcion:
      "Armado e instalación de muebles, puertas y ventanas: cubicación, planos y materiales.",
    hue: 55,
    icono: "contract",
    temario: [
      {
        titulo: "Dominio 9.1 · Armado e instalación de muebles, puertas y ventanas",
        items: [
          "Seleccionar las operaciones, secuencias y/o criterios de armado o instalación de diversos muebles, puertas o ventanas.",
          "Cubicar elementos y materiales para el armado o montaje de muebles, puertas o ventanas, de acuerdo con especificaciones técnicas y/o planos.",
          "Interpretar planos de muebles, puertas o ventanas.",
          "Identificar materiales, equipos o herramientas para armar muebles, puertas o ventanas.",
        ],
      },
    ],
  },
  {
    id: "calzadas",
    nombre: "Conformación de calzadas e infraestructura de protección",
    corto: "Calzadas",
    descripcion:
      "Movimiento de tierras, conformación de calzadas y estructuras de protección de calzada en obras viales.",
    hue: 170,
    icono: "barcode",
    temario: [
      {
        titulo: "Dominio 10.1 · Movimiento de tierras",
        items: [
          "Fundamentar manejos del suelo en función de variaciones de la densidad (masa y volumen).",
          "Identificar la función que cumplen las distintas estructuras de explanación.",
          "Seleccionar maquinarias, equipos y materiales para el movimiento de tierras y/o la construcción de terraplenes y rellenos.",
          "Identificar técnicas y procedimiento para el movimiento de tierra en obras de caminos.",
          "Calcular movimiento de tierra (volumen) para la conformación de una calzada, considerando el estado del suelo.",
        ],
      },
      {
        titulo: "Dominio 10.2 · Conformación de calzadas y estructuras de protección de calzada",
        items: [
          "Identificar las propiedades físicas y mecánicas de los materiales de acuerdo con la función que cumplen en el proceso constructivo del camino.",
          "Seleccionar maquinarias, equipos, materiales o técnicas constructivas para faenas de conformación de calzadas.",
          "Interpretar resultados de ensayos de control de calidad en producto final (obra ya construida).",
          "Explicar errores ocurridos durante el proceso constructivo a partir de fallas detectadas en producto final.",
          "Identificar funciones o propósitos de procedimientos o técnicas constructivas.",
          "Identificar las funciones de las estructuras de drenaje y protección.",
          "Seleccionar técnicas y procedimientos para la construcción y colocación de obras de drenaje y protección.",
          "Detectar errores constructivos a partir de fallas en la funcionalidad de una obra de protección.",
          "Interpretar información contenida en planos de fundaciones, de estructura de calzada, de obras de saneamiento, entre otros.",
        ],
      },
    ],
  },
  {
    id: "mantenimiento_calzadas",
    nombre: "Mantenimiento de calzadas e infraestructura de protección",
    corto: "Mantenimiento vial",
    descripcion:
      "Mantenimiento preventivo y correctivo de carpetas de rodado e infraestructura de protección, y seguridad vial.",
    hue: 5,
    icono: "triangle",
    temario: [
      {
        titulo:
          "Dominio 11.1 · Mantenimiento de carpetas de rodado y de infraestructura de protección",
        items: [
          "Identificar causas o patologías de carpetas de rodado de distintos materiales.",
          "Determinar procedimientos o técnicas utilizados en faenas de mantenimiento preventivo o correctivo.",
          "Seleccionar materiales, maquinaria y equipo para faenas de mantenimiento o reparación de obras viales.",
        ],
      },
      {
        titulo: "Dominio 11.2 · Seguridad vial",
        items: [
          "Seleccionar señalética, dispositivos y elementos de seguridad de acuerdo con requerimientos y características de obras de ejecución vial.",
          "Interpretar señalética de seguridad en obras de ejecución vial.",
          "Reconocer criterios de distribución de señalización, elementos y canalizadores de tránsito de acuerdo con obras de ejecución vial.",
          "Identificar condiciones para la instalación de señalética, por ejemplo, distancia, ubicación, tipo de obras u otras.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de tecnologías de la información y la comunicación en la especialidad de Construcción.",
    hue: 80,
    icono: "coins",
    temario: [
      {
        titulo: "Dominio 12.1 · Sustentabilidad ambiental en la especialidad de Construcción",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 12.2 · Disposición al trabajo en la especialidad de Construcción",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 12.3 · Uso de tecnologías de la Información y Comunicación-TIC en la especialidad de Construcción",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje en la especialidad de Construcción.",
    hue: 310,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 13.1 · Currículum de EMTP en la especialidad de Construcción",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 13.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Construcción",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 13.3 · Evaluación para el aprendizaje EMTP en la especialidad de Construcción",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Construcciones Metálicas (Educación Media Técnico Profesional): los cinco dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["construcciones-metalicas-tp"] = [
  {
    id: "diseno",
    nombre: "Diseño y construcción con piezas metálicas",
    corto: "Diseño",
    descripcion:
      "Lectura y dibujo de planos, trazado y seccionamiento de piezas, mantenimiento de equipos y mecanizado de partes y piezas metálicas.",
    hue: 250,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 1.1 · Lectura y dibujo de planos en construcciones metálicas",
        items: [
          "Distinguir los distintos tipos de uniones en planos de construcciones metálicas basados en la normativa vigente (DIN, ISO, NCh, ICHA).",
          "Distinguir la materialidad de las estructuras en planos de montaje basadas en la normativa vigente (DIN, ISO, NCh, ICHA).",
          "Interpretar las nomenclaturas y simbologías de planos normalizados de proyectos de estructuras metálicas (DIN, ISO, NCh, ICHA).",
          "Identificar las dimensiones de piezas y partes contenidas en un plano de detalle.",
          "Diferenciar las vistas de partes y piezas descritas en un plano de fabricación (proyección ortogonal).",
        ],
      },
      {
        titulo:
          "Dominio 1.2 · Trazado y seccionamiento de partes y piezas en estructuras metálicas",
        items: [
          "Reconocer los criterios y unidades de medida internacionales fundamentales para la ejecución de un trazado en una estructura metálica.",
          "Seleccionar instrumentos y herramientas de corte, desbaste, métricas, de sujeción y mecánicas según los procesos de trazado entregados en el plano normalizado.",
          "Seleccionar el proceso de trazado más adecuado según la información entregada por el plano normalizado.",
          "Interpretar las especificaciones técnicas indicadas en los cuadros explicativos del plano.",
          "Cuantificar la fabricación de piezas indicadas en un plano según las operaciones a ejecutar y material disponible.",
        ],
      },
      {
        titulo: "Dominio 1.3 · Mantenimiento de equipos y herramientas en construcciones metálicas",
        items: [
          "Identificar acciones de mantenimiento preventivo de instrumentos, herramientas, útiles, máquinas, equipos y componentes propios de la especialidad.",
          "Distinguir acciones de mantenimiento correctivo de instrumentos, herramientas, útiles, máquinas, equipos y componentes propios de la especialidad.",
        ],
      },
      {
        titulo: "Dominio 1.4 · Mecanizado de partes y piezas metálicas",
        items: [
          "Determinar el ajuste y tolerancia necesarios en la fabricación de un material.",
          "Reconocer el proceso de medición según la pieza a medir, las pautas y requerimientos del plano normalizado.",
          "Seleccionar instrumentos de medición según la pieza a medir, las pautas y requerimientos del plano normalizado.",
          "Identificar la preparación de máquinas y materiales necesarios para ejecutar una operación de mecanizado en una estructura metálica (por ejemplo, taladrado, esmerilado, aserrado, plegado, cilindrado, doblado y forjadura), según su trazabilidad y optimización de tiempo de proceso.",
          "Seleccionar equipos, instrumentos y herramientas necesarios para la realización de mecanizado en una estructura metálica (por ejemplo, taladrado, esmerilado, aserrado, plegado, cilindrado, doblado y forjadura).",
          "Seleccionar el proceso de fabricación más adecuado a ejecutar en una estructura metálica según las operaciones de mecanizado presentes en la pieza.",
          "Convertir medidas de componentes mecanizados de una estructura metálica según requerimiento.",
          "Interpretar el resultado obtenido en la medición para comparar estado de la estructura metálica con los requerimientos entregados por el plano de fabricación.",
          "Verificar el estado del mecanizado comparando la medición realizada con las tolerancias entregadas en el plano normalizado.",
        ],
      },
    ],
  },
  {
    id: "soldadura",
    nombre: "Procedimientos, aplicación y ensayos de soldadura",
    corto: "Soldadura",
    descripcion:
      "Corte y soldadura, armado y montaje de estructuras metálicas, y protección de estructuras y tratamiento de residuos.",
    hue: 15,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 2.1 · Corte y soldadura en construcciones metálicas",
        items: [
          "Identificar los requerimientos previos para desarrollar un proceso de soldadura tales como tecnología de materiales, tipos de electrodos, tipos de máquinas, posturas de soldaje, etc.",
          "Reconocer las unidades fundamentales de medida necesarias para dimensionar una estructura metálica, según normativa vigente (metros, milímetros, centímetros, pulgada, pie).",
          "Cuantificar materiales e insumos según requerimiento del plano de fabricación de la estructura metálica.",
          "Reconocer el procedimiento de corte y soldadura según plano de fabricación de la estructura metálica.",
          "Determinar el tipo de trabajo según plano de fabricación de la estructura metálica.",
          "Seleccionar el proceso de corte y soldadura más adecuado para realizar las operaciones entregadas en el plano de fabricación.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Armado y montaje en construcciones metálicas",
        items: [
          "Reconocer la simbología normalizada para cada tipo de trabajo de una estructura metálica.",
          "Reconocer el equipamiento requerido para cada procedimiento y su mantenimiento asociado antes y después del proceso.",
          "Verificar los insumos y materiales, y preparar el lugar de trabajo para soldar una estructura metálica.",
          "Identificar los riesgos asociados al proceso de soldadura y utilizar los EPP según manual de seguridad.",
          "Reconocer el procedimiento de unión y reparación según especificaciones técnicas.",
        ],
      },
      {
        titulo: "Dominio 2.3 · Protección de estructuras y tratamientos de residuos",
        items: [
          "Reconocer los diferentes tratamientos superficiales según sus características y aplicabilidad en una estructura metálica.",
          "Identificar los distintos métodos para verificar la calidad de un tratamiento superficial.",
        ],
      },
    ],
  },
  {
    id: "cubicacion",
    nombre: "Cubicación de materiales y cotizaciones",
    corto: "Cubicación",
    descripcion:
      "Cubicación de materiales, insumos y rendimientos, y cálculo de precios unitarios y presupuestos de construcciones metálicas.",
    hue: 180,
    icono: "calculator",
    temario: [
      {
        titulo:
          "Dominio 3.1 · Cubicación de materiales e insumos en construcciones metálicas en trabajos realizados de forma dependiente como independiente",
        items: [
          "Cubicar todos los materiales, insumos y elementos de estructuras metálicas a utilizar según principios matemáticos, planos y especificaciones técnicas del proyecto.",
          "Calcular el rendimiento de cada material y recurso utilizado en la construcción de estructuras metálicas, de acuerdo con los planos y las especificaciones técnicas del proyecto.",
          "Aplicar cálculos con apoyo de TIC, de los precios unitarios y presupuesto de cada partida de construcciones metálicas, de acuerdo con los planos y las especificaciones técnicas del proyecto y los catálogos de los distribuidores.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de tecnologías de la información y la comunicación en la especialidad de Construcciones Metálicas.",
    hue: 80,
    icono: "shield",
    temario: [
      {
        titulo:
          "Dominio 4.1 · Sustentabilidad ambiental en la especialidad de Construcciones Metálicas",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo:
          "Dominio 4.2 · Disposición al trabajo en la especialidad de Construcciones Metálicas",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 4.3 · Uso de tecnologías de la Información y Comunicación-TIC en la especialidad de Construcciones Metálicas",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje en la especialidad de Construcciones Metálicas.",
    hue: 310,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 5.1 · Currículum de EMTP en la especialidad de Construcciones Metálicas",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 5.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Construcciones Metálicas",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 5.3 · Evaluación para el aprendizaje EMTP en la especialidad de Construcciones Metálicas",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Electricidad (Educación Media Técnico Profesional): los seis dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["electricidad-tp"] = [
  {
    id: "proyectos",
    nombre: "Proyectos eléctricos",
    corto: "Proyectos",
    descripcion:
      "Evaluación preliminar, diseño y ejecución de proyectos eléctricos en baja tensión: normativa, cuadros de carga, protecciones, tableros y ahorro energético.",
    hue: 250,
    icono: "clipboard",
    temario: [
      {
        titulo: "Dominio 1.1 · Evaluación preliminar de proyectos eléctricos en baja tensión",
        items: [
          "Identificar los requerimientos técnicos y formales relacionados con la instalación de un proyecto eléctrico (por ejemplo, presencia de fuentes de energía, abastecimiento eléctrico, trámites legales, permisos administrativos, entre otros) de acuerdo con la normativa eléctrica vigente.",
          "Determinar los tipos de materiales y tecnologías que se deben considerar para el proyecto, según la zona geográfica o medio ambiental en que se instalará.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Diseño de proyectos eléctricos en baja tensión",
        items: [
          "Determinar las especificaciones técnicas (tales como tipo de componentes, capacidad eléctrica, de protección, químicas, entre otros) de los componentes y materiales necesarios para la instalación del proyecto eléctrico, considerando normativa vigente.",
          "Seleccionar herramientas e instrumentos a usar en la instalación de acuerdo con las especificaciones técnicas del proyecto.",
          "Realizar cálculos para completar cuadros de carga de alumbrado considerando planos eléctricos o requerimientos técnicos.",
          "Calcular el ahorro energético de una instalación eléctrica al utilizar tecnología LED o convencional.",
          "Comparar instalaciones eléctricas de acuerdo con su eficiencia con base en el consumo eléctrico.",
          "Determinar la cantidad de materiales (componentes eléctricos, canalizaciones, entre otros) de acuerdo con los requerimientos eléctricos del proyecto, planos eléctricos o requerimientos del mandante (o cliente).",
          "Determinar que las potencias proyectadas cumplen con las condiciones técnicas del proyecto eléctrico y la normativa vigente.",
          "Calcular la capacidad de los dispositivos de protección a utilizar que correspondan al circuito eléctrico a instalar.",
          "Interpretar representaciones gráficas (simbología) de circuitos eléctricos.",
        ],
      },
      {
        titulo: "Dominio 1.3 · Ejecución de proyectos eléctricos en baja tensión",
        items: [
          "Detectar errores de conexión de un tablero de alumbrado, considerando la normativa vigente.",
          "Determinar ajustes o correcciones a realizar en la instalación de acuerdo con las condiciones del lugar o terreno.",
          "Identificar elementos de fijación y conectorización de acuerdo con las características de proyecto eléctrico a montar.",
          "Reconocer las características que deben cumplir los dispositivos de protección a usar en una instalación eléctrica.",
        ],
      },
    ],
  },
  {
    id: "circuitos",
    nombre: "Circuitos eléctricos",
    corto: "Circuitos",
    descripcion:
      "Fundamentos de la electricidad, instalación de circuitos y reparación de circuitos: leyes, potencia, instrumentos de medición y diagnóstico de fallas.",
    hue: 25,
    icono: "sigma",
    temario: [
      {
        titulo: "Dominio 2.1 · Fundamentos teóricos de la electricidad",
        items: [
          "Calcular la corriente y/o tensión a partir de variables físicas, tales como la carga del electrón, tiempo u otros.",
          "Identificar las características del átomo a partir de un modelo físico.",
          "Reconocer las características eléctricas de los elementos pasivos utilizados en corriente alterna y/o continua (resistencia, capacitores e inductores).",
          "Identificar conceptos de fundamento de la electricidad, como átomo, carga del electrón, potencia, eficiencia, rendimiento, energía, tensión y corriente.",
          "Reconocer las características de la corriente alterna monofásica y/o trifásica.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Instalación de circuitos eléctricos",
        items: [
          "Identificar etapas y partes de circuitos eléctricos.",
          "Identificar la función de componentes de circuitos eléctricos.",
          "Distinguir diversos tipos de circuitos eléctricos y sus características principales.",
          "Identificar los procedimientos para la instalación y montaje de circuitos eléctricos, de acuerdo con la normativa vigente.",
          "Identificar los componentes para la instalación de circuitos eléctricos de control de alumbrado, de acuerdo con diagrama o plano del proyecto.",
          "Reconocer las medidas de seguridad requeridas para la instalación de circuitos eléctricos, de acuerdo con la normativa vigente.",
          "Reconocer las herramientas e instrumentos de medición requeridos para la instalación de circuitos eléctricos, de acuerdo con la normativa vigente.",
          "Reconocer elementos de protección personal (EPP) requeridos para la instalación de circuitos eléctricos, de acuerdo con la normativa vigente.",
        ],
      },
      {
        titulo: "Dominio 2.3 · Reparación de circuitos eléctricos",
        items: [
          "Identificar las mediciones y cálculos que deben usarse para determinar el correcto (o incorrecto) funcionamiento de un circuito, aplicando leyes fundamentales.",
          "Cuantificar la potencia eléctrica en componentes activos, reactivos y aparentes para definir sobreconsumo.",
          "Seleccionar instrumentos apropiados para el diagnóstico de un circuito eléctrico.",
          "Determinar el estado de operación de componentes de acuerdo con parámetros medidos con instrumentos.",
          "Establecer zonas de análisis del circuito según falla presentada.",
          "Identificar el comportamiento de un circuito eléctrico cuando un determinado componente presenta fallas.",
          "Identificar escalas y regulaciones de instrumentos para efectuar una determinada medición de un circuito eléctrico.",
          "Identificar el tipo de magnitud eléctrica asociada al funcionamiento (anómalo o correcto) de un circuito o dispositivo eléctrico.",
          "Seleccionar los materiales y herramientas a utilizar para reparar un circuito eléctrico, que correspondan con la falla detectada.",
          "Determinar soluciones frente a una falla en un circuito eléctrico.",
        ],
      },
    ],
  },
  {
    id: "maquinas",
    nombre: "Máquinas y equipos eléctricos",
    corto: "Máquinas",
    descripcion:
      "Energías renovables no convencionales, instalación y mantenimiento de motores y equipos eléctricos, partidas y cuadros de carga de fuerza.",
    hue: 145,
    icono: "compass",
    temario: [
      {
        titulo:
          "Dominio 3.1 · Equipos de generación de Energías Renovables No Convencionales (ERNC)",
        items: [
          "Identificar componentes o equipos utilizados en sistemas de energías renovables no convencionales.",
          "Interpretar manuales técnicos u hojas de datos en equipos de energías renovables no convencionales.",
          "Reconocer la estructura de la matriz energética del país de acuerdo con energías renovables no convencionales y convencionales.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Instalación de máquinas y equipos eléctricos",
        items: [
          "Determinar eficiencia de los motores eléctricos a partir de sus características eléctricas, rendimiento y/o factor de potencia.",
          "Identificar las funciones de piezas y partes de máquinas de corriente alterna (monofásicas o trifásicas) o corriente continua de equipos eléctricos.",
          "Interpretar nomenclatura técnica de máquinas (monofásicas o trifásicas) y equipos eléctricos, para realizar su instalación eléctrica (conexionado eléctrico).",
          "Seleccionar conductores, materiales eléctricos y accesorios para montaje y conexión de una máquina (monofásica o trifásica) o equipo eléctrico.",
          "Identificar los sistemas de control o accionamiento eléctrico adecuados para la máquina (monofásica o trifásica) o equipo eléctrico a instalar, de acuerdo con requerimientos.",
          "Determinar el montaje de equipos considerando la placa de características, las especificaciones técnicas y/o la normativa vigente.",
          "Reconocer los distintos puntos de partida de los motores (directa, indirecta, inversión de giro, partida de estrella-triángulo, entre otras), de acuerdo con sus funciones.",
          "Realizar cálculos para completar cuadros de carga de fuerza, considerando planos eléctricos, diagramas o requerimientos técnicos.",
        ],
      },
      {
        titulo: "Dominio 3.3 · Mantenimiento de máquinas y equipos eléctricos",
        items: [
          "Seleccionar herramientas e instrumentos apropiados para el mantenimiento de máquinas y equipos.",
          "Interpretar nomenclatura técnica de máquinas y equipos eléctricos para realizar su mantenimiento.",
          "Identificar magnitudes y variables eléctricas que indican el estado de funcionamiento de un equipo o sistema eléctrico.",
          "Seleccionar los repuestos y los materiales a utilizar para el mantenimiento de máquinas y equipos eléctricos.",
        ],
      },
    ],
  },
  {
    id: "automatizacion",
    nombre: "Automatización",
    corto: "Automatización",
    descripcion: "Manejo, operación y programación de controladores lógicos programables (PLC).",
    hue: 200,
    icono: "chart",
    temario: [
      {
        titulo: "Dominio 4.1 · Manejo y operación de controladores lógicos",
        items: [
          "Identificar tipos de controladores lógicos programables (PLC).",
          "Relacionar la cantidad y tipos de recursos de un PLC con los campos de aplicación posibles.",
          "Interpretar manuales técnicos de controladores lógicos programables (PLC).",
          "Identificar la arquitectura interna de los controladores lógicos programables (PLC).",
          "Identificar las partes y elementos constitutivos de un PLC, y sus funciones.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Programación de controladores lógicos",
        items: [
          "Identificar la función de diversos comandos, considerando el lenguaje de programación de un PLC.",
          "Identificar el tipo de programación a realizar y/o comandos a usar, para un determinado funcionamiento de un PLC.",
          "Identificar lenguaje de programación de acuerdo con un diagrama de programación o a una secuencia de programación.",
          "Interpretar lenguajes de programación utilizados en PLC.",
          "Realizar operaciones lógicas en un diagrama o secuencia de programación.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de tecnologías de la información y la comunicación en la especialidad.",
    hue: 80,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 5.1 · Sustentabilidad ambiental en la especialidad de Electricidad",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Disposición al trabajo en la especialidad de Electricidad",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 5.3 · Uso de Tecnologías de la Información y la Comunicación-TIC en la especialidad de Electricidad",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje en la especialidad de Electricidad.",
    hue: 310,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 6.1 · Currículum de EMTP en la especialidad de Electricidad",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 6.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Electricidad",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 6.3 · Evaluación para el aprendizaje EMTP en la especialidad de Electricidad",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Electrónica (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["electronica-tp"] = [
  {
    id: "circuitos",
    nombre: "Circuitos electrónicos",
    corto: "Circuitos",
    descripcion:
      "Diseño, montaje, diagnóstico y reparación de circuitos electrónicos analógicos y digitales: componentes, fuentes, amplificadores, mediciones e instrumentos.",
    hue: 250,
    icono: "sigma",
    temario: [
      {
        titulo: "Dominio 1.1 · Diseño de circuitos electrónicos",
        items: [
          "Reconocer las características que debe tener un circuito electrónico (analógico o digital) para cumplir una determinada función.",
          "Distinguir las principales características de un circuito electrónico digital de uno analógico.",
          "Cuantificar los materiales requeridos para realizar o implementar un circuito electrónico analógico o digital.",
          "Realizar cálculos y dimensionamiento de componentes de un circuito electrónico analógico o digital.",
          "Identificar las especificaciones técnicas que deben cumplir los materiales y componentes a utilizar en un circuito electrónico determinado (analógico o digital).",
          "Interpretar hojas de datos (data sheet) de componentes utilizados en circuitos electrónicos analógicos y/o digitales.",
          "Interpretar la programación de un circuito digital usando diversos elementos tales como: tablas de verdad, compuertas lógicas (NOR, AND, OR, NOT, y combinaciones), esquemas lógicos, entre otros.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Construcción y montaje de circuitos electrónicos",
        items: [
          "Identificar las medidas de seguridad y precauciones al manipular componentes electrónicos, durante el montaje de un circuito analógico o digital.",
          "Identificar los procedimientos o acciones del montaje del circuito electrónico de acuerdo con especificaciones técnicas.",
          "Seleccionar herramientas e instrumentos apropiados para el montaje y ensamblado de un circuito electrónico determinado.",
          "Seleccionar los materiales y componentes requeridos para el montaje y ensamblado de un circuito electrónico, considerando los diagramas técnicos.",
          "Identificar las características que deben cumplir los materiales y componentes a utilizar en el montaje de un circuito electrónico analógico o digital.",
        ],
      },
      {
        titulo: "Dominio 1.3 · Diagnóstico y reparación de circuitos electrónicos",
        items: [
          "Identificar las etapas de funcionamiento de diversos circuitos electrónicos para realizar el diagnóstico de estos.",
          "Seleccionar las alternativas de solución y reparación del circuito electrónico considerando la falla detectada.",
          "Determinar los componentes y dispositivos que deben ser reemplazados en el circuito electrónico considerando la falla detectada.",
          "Identificar la función de componentes y elementos de circuitos electrónicos analógicos y digitales.",
          "Reconocer el estado de funcionamiento de un componente electrónico considerando parámetros medidos.",
          "Relacionar los parámetros eléctricos medidos en un componente electrónico con el funcionamiento del circuito al que pertenece.",
          "Relacionar los parámetros eléctricos medidos en un componente electrónico con el funcionamiento del equipo al que pertenece.",
          "Calcular la potencia y energía disipada de los componentes electrónicos.",
          "Detectar fallas en un circuito electrónico a partir de los datos entregados por mediciones y cálculos, aplicando leyes fundamentales, tales como ley de Ohm, Norton, entre otras.",
          "Identificar zonas de análisis del circuito electrónico, según falla presentada en el circuito o en un equipo.",
          "Identificar las características físicas que revelan fallas en un componente de un circuito electrónico analógico o digital.",
          "Interpretar manuales técnicos u hojas de datos de los dispositivos que integran un sistema industrial (variadores de frecuencia, partidores suaves, actuadores, sensores y otros).",
          "Interpretar diagramas a partir de las relaciones de funcionamiento entre los componentes de un circuito.",
          "Identificar la función de los dispositivos que integran un sistema industrial basado en la electrónica de potencia, tales como: variadores de frecuencia, partidores suaves, actuadores, sensores y otros.",
          "Seleccionar instrumentos de medición de acuerdo con el parámetro o magnitud eléctrica a medir en un circuito electrónico.",
          "Interpretar manuales técnicos u hojas de datos de instrumentos de medición utilizados en circuitos electrónicos.",
          "Reconocer procedimientos y medidas de precaución en el uso de los instrumentos de medición de un circuito electrónico.",
          "Seleccionar la escala a usar en un instrumento, considerando los valores de magnitud eléctrica a medir en un circuito electrónico.",
          "Interpretar valores obtenidos en mediciones realizadas en un circuito electrónico para tomar decisiones técnicas.",
        ],
      },
      {
        titulo: "Dominio 1.4 · Fundamentos teóricos de la electrónica",
        items: [
          "Reconocer los componentes electrónicos (semiconductores) a partir de su estructura interna.",
          "Calcular la corriente y/o tensión a partir de variables físicas, tales como la carga del electrón, tiempo u otros.",
          "Identificar las características del átomo a partir de un modelo físico.",
          "Reconocer las características eléctricas de los elementos pasivos utilizados en corriente alterna y/o continua (resistencia, capacitores e inductores).",
          "Identificar conceptos fundamentales de la electrónica, como átomo, carga del electrón, banda de valencia, potencia, energía, tensión, corriente, semiconductores, entre otros.",
        ],
      },
    ],
  },
  {
    id: "automatizacion",
    nombre: "Automatización electrónica",
    corto: "Automatización",
    descripcion:
      "PLC, sistemas domóticos y microcontroladores: arquitectura, recursos, lenguajes de programación y lógica digital.",
    hue: 170,
    icono: "compass",
    temario: [
      {
        titulo:
          "Dominio 2.1 · Manejo y operación de programadores lógicos programables (PLC), sistemas domóticos y microcontroladores",
        items: [
          "Identificar tipos de controladores lógicos programables (PLC), sistemas domóticos y microcontroladores.",
          "Identificar las partes y elementos constitutivos de un PLC, sistemas domóticos y microcontroladores con respecto a sus funciones.",
          "Interpretar manuales técnicos de controladores lógicos programables y/o sistemas domóticos.",
          "Identificar la arquitectura interna de los controladores lógicos programables (PLC) y/o microcontroladores.",
          "Relacionar la cantidad y tipos de recursos de un PLC, sistemas domóticos y microcontroladores, con los campos de aplicación posibles.",
          "Identificar el tipo de programación a realizar y/o comandos a usar, para un determinado funcionamiento de un PLC y/o microcontrolador.",
          "Identificar lenguajes de programación de acuerdo con un diagrama de programación o a una secuencia de programación.",
          "Interpretar lenguajes de programación utilizados en microcontroladores y/o PLC.",
          "Identificar la función de diversos comandos considerando el lenguaje de programación de un PLC y/o microcontrolador.",
          "Realizar operaciones lógicas en un diagrama o secuencia de programación.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo, seguridad y uso de TIC en la especialidad de Electrónica.",
    hue: 30,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 3.1 · Sustentabilidad ambiental en la especialidad de Electrónica",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Disposición al trabajo en la especialidad de Electrónica",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 3.3 · Uso de tecnologías de la Información y Comunicación-TIC en la especialidad de Electrónica",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje en la especialidad.",
    hue: 320,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 4.1 · Currículum de EMTP en la especialidad de Electrónica",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 4.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Electrónica",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 4.3 · Evaluación para el aprendizaje EMTP en la especialidad de Electrónica",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Elaboración Industrial de Alimentos (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["alimentos-tp"] = [
  {
    id: "elaboracion",
    nombre: "Técnicas de elaboración y envasado",
    corto: "Elaboración",
    descripcion:
      "Elaboración y conservación industrial de alimentos: tratamientos térmicos, deshidratación, aditivos, envasado y rotulado según el Reglamento Sanitario de los Alimentos.",
    hue: 30,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 1.1 · Elaboración y conservación industrial de alimentos",
        items: [
          "Relacionar parámetros tales como temperatura, presión, tiempo o velocidad de penetración de frío/calor con la calidad (sensorial, microbiológica, nutricional, entre otras) de un alimento.",
          "Identificar ingredientes que se deben agregar a las materias primas, tales como vitaminas, sales minerales u otros, de acuerdo con el RSA.",
          "Identificar el cálculo de base para los distintos tipos de procesos de elaboración, transformación y/o extracción de materias primas, por ejemplo, rendimiento, cantidad de agua evaporada, concentración (grados Brix), porcentaje de agua libre en curvas de secado, u otros.",
          "Identificar la funcionalidad de los ingredientes en la elaboración de un alimento.",
          "Seleccionar distintos tipos de pretratamientos (pelado, blanqueado, azucarado, adición de aditivos, etc.) de acuerdo con el proceso al que será sometida la materia prima.",
          "Seleccionar controles, tales como temperatura, inactivación de enzimas u otro, de acuerdo con el pretratamiento de las materias primas.",
          "Corregir errores, por ejemplo, dosificaciones, mezclas, ingredientes, balance de masa, aplicaciones de temperatura, pérdida de propiedades (por ej. antioxidantes) u otros, en un plan de producción de alimentos de elaboración frecuente.",
          "Seleccionar los aditivos, sus dosis, formas y momentos de incorporación a los alimentos procesados, por ejemplo, productos de nicho o de producción masiva.",
          "Seleccionar tipos de procesos de elaboración o transformación (cocción, destilación, secado, fermentación u otro) y/o extracción (trituración, molienda, extracción mediante calor, secado y filtrado, empleo de disolventes) de acuerdo con características de la materia prima y producto final requerido.",
          "Interpretar datos de proceso obtenidos durante una línea de elaboración (por ej. curvas de secado, humedad crítica, intervalos, entre otros).",
          "Seleccionar tratamientos de conservación de acuerdo con las características de la materia prima y producto final (por ejemplo, pasteurización, esterilización, concentración, secado, deshidratación, refrigeración, congelación, ahumado, cocción, liofilización, filtración, altas presiones y envasado al vacío).",
          "Identificar fenómenos bioquímicos (enzimáticos y no enzimáticos) presentes en los procesos de elaboración de alimentos.",
          "Relacionar procedimientos de elaboración o conservación con fenómenos microbiológicos, fisicoquímicos o de calidad sensorial que se espera obtener.",
          "Identificar alteraciones en los nutrientes o calidad sensorial de un producto debido a errores en procesos de elaboración y conservación.",
          "Identificar factores o condiciones que intervienen en un proceso de pretratamiento, elaboración o conservación.",
          "Relacionar las propiedades de un producto intermedio o final con características o componentes de las materias primas.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Envasado y rotulado de productos alimentarios",
        items: [
          "Utilizar descriptores y/o sellos de advertencia en la rotulación de acuerdo con la normativa vigente (artículo 120 y 120 bis del RSA).",
          "Seleccionar la información necesaria a incluir en la rotulación y etiquetado de alimentos de acuerdo con el articulado del RSA (107, 115, 116, 117, 118).",
          "Identificar aditivos alimentarios que deben ser destacados en las etiquetas de un producto de acuerdo con el RSA.",
          "Aplicar criterios de exclusión de alimentos para llevar sellos de advertencia en el rotulado de acuerdo con el RSA.",
          "Interpretar información nutricional según normas (Guideline Daily Amounts (GDA).",
          "Evaluar la calidad nutricional de un alimento con base en la información nutricional de su etiqueta (por ejemplo, para dietas específicas, tales como libres de gluten, alergias alimentarias, dietas especiales para deportistas, entre otras).",
          "Identificar pasos de la preparación de equipos para el envasado de alimentos de acuerdo con las especificaciones del producto final y aspectos de higiene y seguridad.",
          "Seleccionar tipos de envases para cada producto de acuerdo con especificaciones del producto final.",
          "Seleccionar procesos de porcionamiento y envasado de alimentos, considerando estándares establecidos para cada producto.",
          "Identificar el procedimiento de aplicación y/o la función que cumplen los aditivos que se incorporan a los envases de alimentos procesados.",
          "Identificar errores o fallas de funcionamiento de equipos de envasado de acuerdo con defectos en el producto final.",
          "Evaluar procesos de envasado según los parámetros que lo rigen.",
        ],
      },
    ],
  },
  {
    id: "control",
    nombre: "Control de procesos",
    corto: "Control",
    descripcion:
      "Sistemas de control de calidad (HACCP, muestreo, análisis), manejo de desechos y RILES, e higiene en la industria alimentaria.",
    hue: 150,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 2.1 · Sistemas de control de calidad de productos alimentarios",
        items: [
          "Seleccionar el instrumental para la toma de muestra de acuerdo con el tipo de producto, respetando la normativa de seguridad y las indicaciones del fabricante.",
          "Seleccionar técnicas de toma de muestra y rotulación de acuerdo con las características del producto.",
          "Aplicar protocolos para el traslado de muestras a laboratorios de acuerdo con la naturaleza de estos y resguardando su inalterabilidad.",
          "Interpretar resultados de muestras obtenidos mediante, análisis microbiológico, pH-metro, refractómetro, control de humedad y/o control visual de acuerdo con estándares establecidos por el Reglamento Sanitario de los Alimentos o de tipo tecnológico.",
          "Identificar la aplicación de los siete principios que sustentan al Sistema HACCP en el proceso de producción.",
          "Identificar la aplicación de los programas de prerrequisitos del sistema HACCP en la industria de elaboración de alimentos (Buenas Prácticas de Manufactura, Procedimientos Operacionales Estandarizados de Sanitización y los Procedimientos Operacionales Estandarizados).",
          "Determinar puntos críticos de control en el proceso de elaboración de alimentos de acuerdo con el diagrama de flujo de la producción.",
          "Aplicar criterios para determinar medidas correctivas para los procesos productivos de acuerdo con el protocolo HACCP.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Manejo de desechos",
        items: [
          "Identificar procedimientos para el tratamiento y eliminación de residuos sólidos y líquidos (aguas y aceites) de acuerdo con RSA o DS 609/98 según corresponda.",
          "Seleccionar elementos de protección personal para el manejo de residuos de acuerdo con la normativa vigente.",
        ],
      },
      {
        titulo: "Dominio 2.3 · Higiene",
        items: [
          "Identificar distintos tipos de contaminación dentro de la industria alimentaria según su naturaleza, por ejemplo, microbiológicas, físicas y químicas de acuerdo con la normativa vigente.",
          "Seleccionar acciones para prevenir contaminaciones de alimentos, de acuerdo con el RSA.",
          "Seleccionar acciones correctivas contra peligros microbiológicos, físicos y químicos, de acuerdo con la normativa vigente.",
          "Identificar las enfermedades transmisibles por infestación de plagas en alimentos elaborados o materias primas.",
          "Aplicar procedimientos para el control de distintas plagas que contaminan los alimentos.",
          "Identificar los principales microorganismos que contaminan los alimentos (por ejemplo, S. aureus, E. coli, L. monocytogenes, C. jejuni, B. cereus, hongos, entre otros), sus características y vías de transmisión.",
          "Identificar las principales enfermedades producidas por microorganismos que contaminan los alimentos, por ejemplo, S. aureus, E. coli, L. monocytogenes, C. jejuni, B. cereus, hongos, entre otros.",
          "Seleccionar mecanismos de control de acuerdo con el tipo de alimento y el tipo de microorganismo a controlar.",
          "Relacionar errores en los procedimientos de control y la contaminación de un alimento.",
          "Identificar procedimientos de control de agentes parasitarios de acuerdo con el tipo de alimento y las características del ciclo de vida del parásito a controlar.",
          "Identificar principales agentes parasitarios que contaminan los alimentos (por ejemplo, Taenia solium, Fasciola hepática, Echinococcus granulosus, Toxoplasma gondii, Trichinella spiralis, entre otros), sus características y vías de transmisión.",
        ],
      },
    ],
  },
  {
    id: "recepcion",
    nombre: "Recepción, almacenaje y despacho",
    corto: "Recepción",
    descripcion:
      "Recepción de materias primas, condiciones de almacenaje, sistemas FIFO y LIFO y despacho de productos alimentarios.",
    hue: 210,
    icono: "warehouse",
    temario: [
      {
        titulo: "Dominio 3.1 · Recepción, almacenaje y despacho",
        items: [
          "Evaluar la recepción o rechazo de materias primas, considerando la calidad de éstas (temperatura, grados Brix, pH, características físicas y/o organolépticas) y su consistencia con la producción planificada según normativa vigente.",
          "Seleccionar técnicas de inspección en la recepción de acuerdo con el tipo de materia prima, producción planificada y normativa vigente.",
          "Relacionar las características de la materia prima recepcionada con posibles defectos observables en la inspección.",
          "Identificar requisitos de almacenamiento para cada tipo de insumo, por ejemplo, temperatura, condiciones de humedad, luminosidad, entre otros.",
          "Evaluar la aplicación de procedimientos estándar de movimiento de bodega y/o manejo de productos: FIFO o LIFO.",
          "Aplicar técnicas de almacenaje, registro y despacho de acuerdo con requerimientos y/o características de los productos, por ejemplo, FIFO o LIFO.",
          "Identificar procedimientos para el control de distintas plagas en productos almacenados (por ejemplo, roedores, moscas, cucarachas, pájaros, entre otros)",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo, seguridad y uso de TIC en la especialidad de Elaboración Industrial de Alimentos.",
    hue: 60,
    icono: "clipboard",
    temario: [
      {
        titulo:
          "Dominio 4.1 · Sustentabilidad ambiental en la especialidad de Elaboración Industrial de Alimentos",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo:
          "Dominio 4.2 · Disposición al trabajo en la especialidad de Elaboración Industrial de Alimentos",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 4.3 · Uso de tecnologías de la Información y Comunicación-TIC en la especialidad de Elaboración Industrial de Alimentos",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje en la especialidad.",
    hue: 320,
    icono: "graduation",
    temario: [
      {
        titulo:
          "Dominio 5.1 · Currículum de EMTP en la especialidad de Elaboración Industrial de Alimentos",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 5.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Elaboración Industrial de Alimentos",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 5.3 · Evaluación para el aprendizaje EMTP en la especialidad de Elaboración Industrial de Alimentos",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizaje y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Explotación Minera (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["explotacion-minera-tp"] = [
  {
    id: "tronadura",
    nombre: "Perforación y tronadura",
    corto: "Tronadura",
    descripcion:
      "Perforación de pozos, elementos y procedimientos de tronadura, explosivos, control y muestreo de pozos según el D.S. 132.",
    hue: 30,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 1.1 · Operaciones de perforación de pozos de tronadura",
        items: [
          "Seleccionar los procedimientos de levantamiento y replanteo de pozos de perforación que permitan el control topográfico de acuerdo con los planes de producción.",
          "Aplicar el marco legal minero asociado a las operaciones de perforación de pozos de tronadura.",
          "Interpretar planos y mapas de ubicación de tronaduras y simbología asociada a instrucciones técnicas y de seguridad.",
          "Identificar las acciones de perforación de rocas (percusión, rotación, empuje y barrido).",
          "Seleccionar los principales componentes de un sistema de perforación de rocas (triconos, bits, barras, compresores, etc.).",
          "Identificar equipos de perforación de acuerdo con la ubicación de martillo y usos (minería a rajo abierto y subterránea).",
          "Reconocer indicadores de eficiencia y mecánicos para la gestión de equipos de perforación.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Elementos y procedimientos de tronadura",
        items: [
          "Clasificar diversos explosivos de acuerdo con diferentes propiedades o características (sensibilidad, densidad y resistencia al agua, accesorios y tipos de sistemas de iniciación).",
          "Seleccionar las operaciones de carguío de explosivos en minería a rajo abierto (demarcación, primado de pozos, carguío, tapado, amarre, conexión y disparo) de acuerdo con el DS 132.",
          "Identificar las operaciones de carguío de explosivos en minería subterránea (marcación, primado de pozos, carguío, tapado, amarre, conexión y disparo) de acuerdo con el DS132.",
          "Identificar la información prevoladura de acuerdo con propiedades de los explosivos, propiedades del macizo rocoso, geometría de la voladura y distribución del sistema de iniciación.",
          "Identificar las variables involucradas durante la tronadura de acuerdo con generación de flyrocks, vibraciones, eyección de taco, tiempos de inicio real de detonadores y generación de gases.",
          "Asociar las variables postvoladura de acuerdo con fragmentación, desplazamiento del material, productividad de equipos de carguío y daños producto de tronadura (activación de estructuras, incumplimientos de ancho de bermas, etc.).",
        ],
      },
      {
        titulo: "Dominio 1.3 · Control y muestreo de pozos de tronadura",
        items: [
          "Aplicar términos utilizados en teoría de muestreo (muestra, muestreo, población, muestreo equiprobable, exactitud, precisión, segregación) y tipos de errores en los procesos de muestreo.",
          "Identificar equipos, tipos de muestreo y tipos de control aplicados en muestreo.",
        ],
      },
    ],
  },
  {
    id: "desarrollo",
    nombre: "Desarrollo de minas",
    corto: "Desarrollo",
    descripcion: "Fortificación, drenaje, ventilación, geomecánica e infraestructura de la mina.",
    hue: 150,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 2.1 · Fortificación de minas subterráneas",
        items: [
          "Aplicar los métodos de clasificación de macizo rocoso de acuerdo con sus parámetros de entrada (condición de estructuras, esfuerzos inducidos, dirección de labores, etc.) de acuerdo con su utilización en faenas a rajo abierto y subterránea.",
          "Reconocer conceptos propios de geomecánica y geotecnia (roca intacta, criterios de rotura, factor de seguridad, tipos de fallas, etc.).",
          "Seleccionar los elementos de fortificación (pernos, mallas, shotcrete, marcos de acero, etc.) de acuerdo con sus características, tipos de labores y condiciones del macizo rocoso.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Drenaje de aguas en minería a rajo abierto y subterránea",
        items: [
          "Identificar los conceptos básicos de hidrogeología y recursos hídricos.",
          "Seleccionar los sistemas de drenaje de aguas, bombas y accesorios en minería a rajo abierto y subterránea.",
        ],
      },
      {
        titulo: "Dominio 2.3 · Ventilación de minas",
        items: [
          "Calcular los requerimientos de caudal de acuerdo con cantidad de personas y equipos, condiciones de trabajo, control de polvo, gases, contaminantes y temperatura de acuerdo con la legislación vigente.",
          "Reconocer tipos de ventilación (principal, secundaria, auxiliar), tipos de ventiladores (centrífugos y axiales), instrumentos de medición de condiciones del aire al interior de la mina, reguladores de aire, aforos y punto operacional de trabajo (presión - caudal).",
        ],
      },
      {
        titulo: "Dominio 2.4 · Infraestructura de minas",
        items: [
          "Inferir la información proporcionada en planos y mapas mineros y geológicos y la simbología asociada.",
          "Identificar la infraestructura de servicios de minas para faenas subterráneas y rajos abiertos.",
        ],
      },
    ],
  },
  {
    id: "carguio",
    nombre: "Carguío y transporte",
    corto: "Carguío",
    descripcion: "Equipos de carguío y transporte, productividad, ciclos y seguridad en botaderos.",
    hue: 210,
    icono: "truck",
    temario: [
      {
        titulo: "Dominio 3.1 · Carguío de materiales",
        items: [
          "Seleccionar las variables que permiten definir la cubicación de materiales.",
          "Seleccionar los procedimientos y equipos adecuados de carguío de acuerdo con el DS 132.",
          "Reconocer los indicadores de eficiencia y rendimiento para la gestión de equipos de carguío.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Transporte de materiales",
        items: [
          "Identificar equipos de transporte de materiales y sus procedimientos seguros de trabajo.",
          "Calcular indicadores de eficiencia y rendimiento para la gestión de equipos de transporte.",
        ],
      },
    ],
  },
  {
    id: "chancado",
    nombre: "Alimentación, chancado y conminución",
    corto: "Chancado",
    descripcion: "Chancado, molienda, leyes de conminución y selección de equipos.",
    hue: 270,
    icono: "boxes",
    temario: [
      {
        titulo: "Dominio 4.1 · Alimentación de mineral a chancado",
        items: [
          "Aplicar las variables que rigen los procesos de diseño de equipos de reducción de tamaño (F80, P80, razón de reducción, eficiencia del equipo y determinación de las variables del proceso).",
          "Identificar equipos de chancado grueso y fino y sus procedimientos de trabajo de acuerdo con el DS 132.",
          "Identificar los principios básicos de la teoría de conminución, los tipos de carga que se aplican (impacto, compresión y fricción) y los mecanismos de fractura generados.",
          "Identificar las leyes de conminución (postulado de Rittinger, de Kick y de Bond) y los parámetros que expresan la resistencia de los materiales para ser reducidos de tamaño.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad, disposición al trabajo y uso de TIC en la especialidad de Explotación Minera.",
    hue: 60,
    icono: "clipboard",
    temario: [
      {
        titulo: "Dominio 5.1 · Sustentabilidad ambiental en la especialidad de Explotación Minera",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Disposición al trabajo en la especialidad de Explotación Minera",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 5.3 · Uso de Tecnologías de la Información y la Comunicación-TIC en la especialidad de Explotación Minera",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje.",
    hue: 320,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 6.1 · Currículum de EMTP en la especialidad de Explotación Minera",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 6.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Explotación Minera",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 6.3 · Evaluación para el aprendizaje EMTP en la especialidad de Explotación Minera",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Forestal (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["forestal-tp"] = [
  {
    id: "parametros",
    nombre: "Parámetros forestales",
    corto: "Parámetros",
    descripcion:
      "Mediciones e inventario forestal: DAP, altura, área basal, volumen y legislación.",
    hue: 30,
    icono: "triangle",
    temario: [
      {
        titulo: "Dominio 1.1 · Parámetros forestales",
        items: [
          "Identificar técnicas de medición en terreno, considerando errores de estimación: instalación de parcelas, altura, diámetro, superficies, según corresponda.",
          "Calcular parámetros forestales a nivel del árbol y del rodal (volumen, prendimiento, altura, pendiente, densidad, diversidad, estructura, entre otras).",
          "Seleccionar instrumentos para realizar mediciones dasométricas en el bosque, considerando sistemas de unidades y medidas de uso forestal, pendiente, estado de desarrollo del bosque, entre otras.",
          "Distinguir formaciones boscosas en imágenes satelitales o fotografías aéreas.",
          "Interpretar imágenes con base en sistemas de información geográfica (SIG) debidamente georreferenciadas.",
          "Determinar el objetivo de producción o los manejos a realizar a partir de información de imágenes, SIG y/o de datos dasométricos.",
        ],
      },
    ],
  },
  {
    id: "manejo",
    nombre: "Sistema forestal: caracterización, vivero y manejo",
    corto: "Manejo",
    descripcion:
      "Caracterización del bosque, reproducción y vivero, establecimiento, intervención del rodal y manejo sanitario.",
    hue: 140,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 2.1 · Caracterización de un sistema forestal",
        items: [
          "Relacionar las características del suelo y requerimientos hídricos, según especies de interés forestal.",
          "Reconocer efectos de los factores climáticos según la especie arbórea de interés.",
          "Distinguir diferentes masas forestales, según composición específica y etaria, y el sitio donde se encuentran.",
          "Aplicar criterios taxonómicos para la identificación de especies nativas e introducidas.",
          "Distinguir los procesos fisiológicos fundamentales de las plantas vasculares (C3: respiración, fotosíntesis, nutrición, tropismos, entre otros).",
        ],
      },
      {
        titulo:
          "Dominio 2.2 · Reproducción de especies forestales, manejos en vivero y establecimiento",
        items: [
          "Aplicar técnicas en manejo de semillas (recolección, almacenamiento, pretratamiento y sustrato), considerando la especie a reproducir.",
          "Describir técnicas para el manejo de la latencia mecánica/exógena de la semilla mediante la aplicación de productos químicos.",
          "Describir técnicas para el manejo de la latencia fisiológica/endógena de la semilla mediante la aplicación de técnicas en vivero (estratificación, temperatura, humedad, sustrato, entre otros).",
          "Distinguir conceptos fundamentales del proceso de reproducción de plantas (dispersión, polinización, latencia, germinación, entre otros).",
          "Describir las etapas del proceso de polinización artificial.",
          "Reconocer características propias de distintas técnicas de propagación vegetativa (por acodos, por estacas, por injertos, por yema, micropropagación, etc.).",
          "Aplicar técnicas de manejo de riego, temperatura, control de radiación y/o fertilizantes en el mantenimiento del vivero.",
          "Seleccionar los tipos de contenedores para las plantas, considerando la etapa de desarrollo de la especie.",
          "Describir técnicas para la desinfección del sustrato, fertilización y control de enfermedades, mediante la aplicación de productos químicos utilizados en la producción inicial del vivero forestal.",
          "Seleccionar la configuración del suelo, considerando la especie, sitio y objetivo de producción.",
        ],
      },
      {
        titulo: "Dominio 2.3 · Intervención y manejo del rodal",
        items: [
          "Reconocer los distintos tipos de raleo, de acuerdo con el tipo de plantación, objetivos de producción, entre otros.",
          "Describir los criterios que determinan la marcación dependiendo del objetivo productivo y sanitario.",
          "Reconocer la secuencia periódica de raleos, de acuerdo con la densidad de plantación inicial y final, especie y objetivo productivo.",
          "Reconocer la organización del proceso de poda de especies de acuerdo con el objetivo productivo, altura, especie, intensidad, periodicidad, época, herramientas, tipo de corte, entre otros.",
          "Seleccionar las herramientas para efectuar la poda considerando la especie, objetivo de la poda y objetivos de producción.",
        ],
      },
      {
        titulo: "Dominio 2.4 · Manejo sanitario del bosque",
        items: [
          "Identificar enfermedades o daños causados por agentes bióticos o abióticos, asociadas a la producción de plantas y masas boscosas.",
          "Relacionar signos y síntomas con enfermedades en árboles forestales.",
          "Describir técnicas de muestreo de enfermedades de árboles forestales, según sus signos y síntomas.",
          "Describir los ciclos de reproducción y establecimiento de agentes patógenos que atacan a árboles forestales.",
          "Distinguir la sintomatología de las enfermedades nutricionales de los árboles forestales.",
          "Seleccionar técnicas y manejos para la prevención del ataque y control de agentes que causen biodeterioro en árboles forestales, según tipo de agente y el ciclo de desarrollo de este.",
          "Determinar la cantidad y proporción de elementos nutricionales que serán aplicados, en función de la enfermedad nutricional de la especie forestal.",
          "Reconocer las técnicas y herramientas para el control de enfermedades asociadas a deficiencias nutricionales.",
          "Identificar la normativa vigente que regula los cuidados sanitarios de las especies forestales, considerando el destino de la producción y la sustentabilidad del bosque.",
        ],
      },
    ],
  },
  {
    id: "cosecha",
    nombre: "Cosecha forestal",
    corto: "Cosecha",
    descripcion: "Planificación, equipos, madereo y operaciones de cosecha.",
    hue: 210,
    icono: "truck",
    temario: [
      {
        titulo: "Dominio 3.1 · Planificación de la cosecha forestal",
        items: [
          "Interpretar planos, fotografías aéreas u otras herramientas de localización para determinar la óptima operación de cosecha forestal (hectáreas, especies, volúmenes de árboles, caminos, entre otros).",
          "Determinar caminos, vías de saca, canchas de acopio, entre otros elementos, considerando la normativa medioambiental vigente, seguridad laboral y sustentabilidad del entorno.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Ejecución de la cosecha forestal",
        items: [
          "Reconocer técnicas de volteo, desrame, trozado y madereo, según especie y objetivo productivo.",
          "Reconocer acciones para el mantenimiento de herramientas y maquinarias utilizadas en faenas de cosecha forestal, según manuales de operación.",
          "Seleccionar el procedimiento (incluyendo herramientas y/o maquinarias) más adecuado para realizar la cosecha forestal considerando el objetivo de producción, la especie y las características del terreno.",
          "Calcular la salida de recursos a través de un método de inventarios que considere especie, volumen maderero, capacidad de carga del transporte, control de carguío, etc.",
          "Describir estándares de seguridad en elementos de protección personal para faenas de producción silvícola y cosecha.",
        ],
      },
    ],
  },
  {
    id: "proteccion",
    nombre: "Protección ambiental e incendios",
    corto: "Protección",
    descripcion:
      "Protección del suelo y del agua, normativa y prevención y combate de incendios forestales.",
    hue: 0,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 4.1 · Protección ambiental y sustentabilidad del bosque",
        items: [
          "Evaluar técnicas de protección ambiental y sustentabilidad del bosque, dadas las características del terreno (tipo de suelo, pendiente, exposición, sitio, etc.), considerando la especie y objetivo de producción.",
          "Seleccionar medidas de protección ambiental y sustentabilidad del bosque para minimizar los daños causados por las operaciones de poda, raleo y cosecha forestal.",
          "Identificar las normativas vigentes que garantizan la protección ambiental y sustentabilidad del bosque (DL 701, Ley N° 19.300, Ley N° 20.283, entre otras).",
          "Reconocer estrategias de restauración ecológica, considerando condiciones ecológicas del área, niveles de degradación, estado de conservación de bosques, necesidades sociales, entre otros.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Prevención y combate de incendios",
        items: [
          "Describir técnicas y procedimientos para la confección y mantenimiento de cortafuegos.",
          "Identificar herramientas o equipos, manuales o mecanizados, aéreos o terrestres, o equipos comunicacionales para el combate de incendios.",
          "Identificar las labores culturales y planes de acción de monitoreo y control para la prevención de incendios forestales, considerando clima y condiciones del terreno.",
          "Describir técnicas, procedimientos o planes de acción para la extinción del fuego, considerando las características del incendio, la especie, el terreno, la pendiente, el clima, entre otras.",
          "Reconocer los estándares de seguridad para elementos de protección personal para el combate de incendios forestales",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad, disposición al trabajo y uso de TIC en la especialidad Forestal.",
    hue: 60,
    icono: "clipboard",
    temario: [
      {
        titulo: "Dominio 5.1 · Sustentabilidad ambiental en la especialidad de Forestal",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Disposición al trabajo en la especialidad de Forestal",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 5.3 · Uso de tecnologías de la Información y Comunicación-TIC en la especialidad de Forestal",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje.",
    hue: 320,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 6.1 · Currículum de EMTP en la especialidad de Forestal",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 6.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Forestal",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad. Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo: "Dominio 6.3 · Evaluación para el aprendizaje EMTP, en la especialidad de Forestal",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizaje y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Gastronomía (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["gastronomia-tp"] = [
  {
    id: "planificacion",
    nombre: "Planificación de la Producción Gastronómica",
    corto: "Planificación",
    descripcion: "Diseño de menús, montajes y requerimientos según tipo de servicio.",
    hue: 30,
    icono: "clipboard",
    temario: [
      {
        titulo: "Dominio 1.1 · Servicios gastronómicos",
        items: [
          "Diseñar una propuesta de tipo de menú de acuerdo con características de la producción gastronómica, estándares de calidad y requerimientos del cliente.",
          "Diseñar distintos tipos de menús, considerando requisitos técnicos gastronómicos.",
          "Diseñar distintos tipos de menús, considerando requisitos nutricionales, de acuerdo con edad, estado de salud, nivel de actividad entre otros.",
          "Determinar los requerimientos de materias primas y equipamiento según tipo de servicio gastronómico.",
          "Identificar deficiencias o errores en la planificación de la producción gastronómica de acuerdo con las características del evento.",
          "Seleccionar acciones remediales para corregir errores en la organización de la producción gastronómica.",
          "Seleccionar el tipo de montaje de platos, según tipo de producción gastronómica.",
          "Seleccionar bebidas alcohólicas o no alcohólicas según el tipo de servicio gastronómico.",
          "Diseñar distintos tipos de buffet según los requisitos del cliente.",
        ],
      },
    ],
  },
  {
    id: "higiene",
    nombre: "Higiene y Seguridad en Gastronomía",
    corto: "Higiene y seguridad",
    descripcion: "RSA, HACCP, manipulación y almacenamiento seguro de alimentos.",
    hue: 0,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 2.1 · Higiene y seguridad en la elaboración de alimentos",
        items: [
          "Identificar los protocolos de higiene personal en producción de acuerdo con el Reglamento Sanitario de los Alimentos (RSA).",
          "Identificar tiempos y temperaturas seguras para alimentos perecibles de acuerdo con normativa vigente.",
          "Aplicar procedimientos de manipulación de alimentos para evitar contaminación biológica.",
          "Identificar normas de almacenamiento de alimentos al interior de una cámara de frío.",
          "Seleccionar productos químicos para uso en producción gastronómica de acuerdo con criterios de efectividad e inocuidad ambiental.",
          "Identificar los requerimientos de almacenamiento de productos químicos de acuerdo con la normativa vigente.",
          "Identificar peligros físicos, químicos o biológicos en los procesos de elaboración de alimentos.",
          "Reconocer los fundamentos de los procedimientos de mantención de alimentos, que permiten evitar la contaminación física, química y biológica.",
          "Identificar la aplicación de los siete principios que sustentan al Sistema HACCP en el proceso de producción.",
          "Determinar puntos críticos de control en el proceso de elaboración de alimentos de acuerdo con el diagrama de flujo de la producción.",
        ],
      },
    ],
  },
  {
    id: "tecnicas",
    nombre: "Técnicas Generales de Producción Gastronómica",
    corto: "Técnicas generales",
    descripcion: "Cortes, ayudas de cocina, métodos de cocción y conservación.",
    hue: 200,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 3.1 · Técnicas de elaboración de preparaciones de baja complejidad",
        items: [
          "Seleccionar implementos y/o utensilios necesarios según los requerimientos de una determinada producción gastronómica.",
          "Seleccionar técnicas de corte de acuerdo con ficha técnica.",
          "Seleccionar ayudas de cocina (beurre manie, roux, entre otras), marinado (escabeche, adobo, encurtidos) o apanado (orly, tempura, a la inglesa, entre otros) de acuerdo con ficha técnica.",
          "Seleccionar métodos de cocción de alimentos, de acuerdo con la materia prima y preparación.",
          "Seleccionar salsas y guarniciones de acuerdo con el tipo de carne o ítem principal de la ficha técnica.",
          "Seleccionar condimentos de acuerdo con sus características y/o ficha técnica.",
          "Reconocer las condiciones que debe cumplir un menú para mantener el equilibrio nutricional (proteínas, carbohidratos, grasas, vitaminas, minerales).",
        ],
      },
      {
        titulo: "Dominio 3.2 · Conservación de alimentos",
        items: [
          "Identificar la forma correcta de descongelar alimentos, según su tipo y requerimiento.",
          "Seleccionar técnicas de conservación de alimentos según su naturaleza (congelación, ultracongelación, esterilización, deshidratación, radiaciones ionizantes, sellado al vacío, curado y ahumado, ácidos, alcohol producido por fermentación, sustancias químicas y azúcar).",
        ],
      },
    ],
  },
  {
    id: "bodega",
    nombre: "Técnicas de Bodega",
    corto: "Bodega",
    descripcion: "Recepción, rotulación y rotación de insumos (FIFO, LIFO, PPM).",
    hue: 260,
    icono: "boxes",
    temario: [
      {
        titulo: "Dominio 4.1 · Recepción",
        items: [
          "Reconocer las características organolépticas de los insumos que permiten aceptarlos o rechazarlos al momento de la recepción.",
          "Identificar las condiciones de embalaje exigidas, incluyendo verificación de información de rotulación.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Almacenamiento",
        items: [
          "Seleccionar el lugar y las condiciones de almacenaje de alimentos, insumos y materiales, de acuerdo con sus características.",
          "Aplicar el sistema FIFO, LIFO y PPM en la rotación de los insumos en bodega.",
        ],
      },
    ],
  },
  {
    id: "comedor",
    nombre: "Servicio de Comedor",
    corto: "Comedor",
    descripcion: "Tipos de servicio, montaje de mesa y protocolo de vinos.",
    hue: 320,
    icono: "briefcase",
    temario: [
      {
        titulo: "Dominio 5.1 · Servicio de comedor",
        items: [
          "Definir labores para la brigada de servicio según características del evento a atender.",
          "Identificar distintos tipos de servicio, por ejemplo, emplatados, autoservicio o a la rusa.",
          "Seleccionar el montaje de mesa de acuerdo con el tipo de servicio y normas de protocolo.",
          "Reconocer las etapas del protocolo del servicio del vino.",
        ],
      },
    ],
  },
  {
    id: "cocina",
    nombre: "Técnicas de Producción Gastronómica de Cocina y Coctelería",
    corto: "Cocina y coctelería",
    descripcion: "Cocina chilena e internacional, vanguardia y elaboración de cócteles.",
    hue: 140,
    icono: "chart",
    temario: [
      {
        titulo: "Dominio 6.1 · Técnicas de cocina chilena y otros países",
        items: [
          "Identificar preparaciones, ingredientes o utensilios típicos de distintas regiones o grupos culturales de Chile.",
          "Identificar técnicas de producción gastronómica típicas de la cocina tradicional de distintas zonas de Chile.",
          "Seleccionar los ingredientes para elaborar distintos platos típicos chilenos de acuerdo con sus características.",
          "Identificar preparaciones, ingredientes o utensilios típicos de las cocinas de Perú, México, China, Francia, Italia y Japón.",
          "Identificar técnicas de producción gastronómica representativas de la cocina de Perú, México, China, Francia, Italia, Japón.",
          "Seleccionar los ingredientes para elaborar distintos platos representativos de Perú, México, China, Francia, Italia, Japón.",
          "Reconocer técnicas de cocina de vanguardia (esferificación directa e inversa, espumas y aires, liofilización, sous vide, entre otros).",
          "Identificar procedimientos, insumos y utensilios de técnicas de cocina de vanguardia.",
        ],
      },
      {
        titulo: "Dominio 6.2 · Técnicas de elaboración de cócteles",
        items: [
          "Identificar la mise en place de utensilios y productos para la elaboración de bebidas alcohólicas o analcohólicas.",
          "Identificar los insumos utilizados en la elaboración de bebidas alcohólicas o analcohólicas más comunes de un servicio de bar.",
          "Seleccionar técnicas de producción de tragos, elaboradas con bebidas alcohólicas y analcohólicas.",
          "Reconocer las diferencias entre una bebida alcohólica fermentada, destilada o infusionada.",
          "Reconocer las etapas de la elaboración de un destilado.",
        ],
      },
    ],
  },
  {
    id: "pasteleria",
    nombre: "Técnicas de Producción Gastronómica de Pastelería y Repostería",
    corto: "Pastelería",
    descripcion: "Masas, batidos, semifríos, panificación y repostería.",
    hue: 45,
    icono: "triangle",
    temario: [
      {
        titulo: "Dominio 7.1 · Elaboración de masas y productos de pastelería y repostería",
        items: [
          "Caracterizar los distintos tipos de masa y batidos utilizados en la producción de pastelería y repostería.",
          "Seleccionar técnicas y/o secuencia de procedimientos utilizados en la elaboración de bizcochuelos según recetas estandarizadas.",
          "Seleccionar técnicas y/o secuencia de procedimientos utilizados en la elaboración de distintos tipos de merengues y su aplicación en discos para tortas y pasteles de acuerdo con recetas estandarizadas.",
          "Seleccionar técnicas y/o secuencia de procedimientos utilizados en los procesos de elaboración de los semifríos tales como, cheesecake, tortas de yogur, mousse, entre otros, según recetas estandarizadas.",
          "Seleccionar la maquinaria adecuada para la elaboración de distintos productos de pastelería y repostería.",
          "Seleccionar técnicas y/o secuencia de procedimientos en el proceso de elaboración de postres de leches, aireados, a base de frutas naturales o cocidas, según recetas estandarizadas.",
          "Seleccionar técnicas y/o secuencia de procedimientos utilizados en el proceso de elaboración de postres congelados, tales como helados y sorbetes según recetas estandarizadas.",
          "Seleccionar técnicas y/o secuencia de procedimientos utilizados en el proceso de elaboración de postres a base de masas, tales como creps, panqueques, repollitos, churros, entre otros, según recetas estandarizadas.",
          "Seleccionar rellenos de acuerdo con tipos de torta.",
          "Detectar errores en el proceso de producción de distintos productos de repostería y pastelería de acuerdo con fallas en el producto final.",
          "Reconocer los principios del proceso de fermentación de una masa.",
          "Reconocer técnicas de vanguardia en pastelería y repostería.",
          "Seleccionar técnicas y/o secuencia de procedimientos en las técnicas de elaboración de distintas masas leudadas en panificación.",
          "Distinguir semejanzas y diferencias entre distintos tipos de panes, por ejemplo, procedencia, tipo de masa, métodos de cocción, materia prima, entre otros.",
          "Evaluar críticamente fichas técnicas de panes.",
          "Seleccionar la maquinaria adecuada para la elaboración de distintos productos de panadería.",
          "Detectar errores en el proceso de producción de distintos tipos de panes de acuerdo con fallas en el producto final.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias Genéricas en la Especialidad de Gastronomía",
    corto: "Genéricas",
    descripcion: "Sustentabilidad, trabajo prolijo y uso de TIC en la especialidad.",
    hue: 160,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 8.1 · Sustentabilidad ambiental en la especialidad de Gastronomía",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 8.2 · Disposición al trabajo en la especialidad de Gastronomía",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 8.3 · Uso de tecnologías de la Información y Comunicación-TIC en la especialidad de Gastronomía",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-Aprendizaje y Conocimiento del Currículum de EMTP",
    corto: "Enseñanza",
    descripcion: "Currículum, estrategias didácticas y evaluación para el aprendizaje.",
    hue: 280,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 9.1 · Currículum de EMTP en la especialidad de Gastronomía",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 9.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Gastronomía",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 9.3 · Evaluación para el aprendizaje EMTP en la especialidad de Gastronomía",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Servicios de Hotelería (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["servicios-hoteleria-tp"] = [
  {
    id: "alojamiento",
    nombre: "Tipos de alojamientos y funcionamiento",
    corto: "Alojamientos",
    descripcion:
      "Clasificación de los alojamientos turísticos según la NCh 2760 y organización del personal y las áreas de un establecimiento hotelero.",
    hue: 250,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 1.1 · Características del alojamiento",
        items: [
          "Reconocer las características de diversos tipos de alojamientos turísticos, establecidas en la norma NCh 2760.",
          "Reconocer las calificaciones usadas en las distintas clasificaciones de alojamientos, establecidas en la norma NCh 2760.",
          "Distinguir diferentes tipos de alojamientos turísticos según sus características.",
          "Reconocer características relevantes de habitaciones, servicios de alimentación u otras instalaciones, asociadas a la calificación de un tipo de alojamiento según las NCh correspondientes.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Organización y funcionamiento de alojamientos turísticos",
        items: [
          "Reconocer al personal y/o áreas presentes en los diferentes alojamientos turísticos.",
          "Reconocer al personal básico que conforma el servicio de comedor.",
          "Identificar al personal de alojamientos turísticos a partir de las tareas que debe realizar.",
          "Identificar el rol del personal de alojamientos turísticos (gerente, gobernanta, mucama, entre otras) para la resolución de un problema.",
        ],
      },
    ],
  },
  {
    id: "atencion-clientes",
    nombre: "Atención de clientes",
    corto: "Atención al cliente",
    descripcion:
      "Estrategias de atención y de gestión de quejas con huéspedes y clientes de servicios turísticos, incluidas situaciones especiales.",
    hue: 15,
    icono: "users",
    temario: [
      {
        titulo: "Dominio 2.1 · Estrategias de atención al cliente",
        items: [
          "Reconocer acciones relevantes que favorecen la satisfacción del cliente, considerando las características de la situación.",
          "Reconocer acciones y/o pasos adecuados en la gestión de quejas a nivel de organización, considerando las características de la situación.",
          "Reconocer conceptos asociados a la atención a clientes en una situación de atención.",
          "Reconocer acciones relevantes para la atención de clientes difíciles que favorecen un adecuado manejo de la situación.",
          "Identificar normas de tipo sanitaria, de conservación de patrimonio, migratoria u otras, relevantes para los turistas.",
          "Reconocer acciones relevantes para la atención de clientes de forma adecuada en situaciones especiales.",
          "Describir acciones y/o pasos que favorecen la satisfacción de un cliente o gestionar quejas a nivel de organización.",
        ],
      },
    ],
  },
  {
    id: "alimentos-bebidas",
    nombre: "Alimentos y bebidas",
    corto: "Alimentos y bebidas",
    descripcion:
      "Producción de eventos y servicios de restauración: montaje, tipos de servicio a la mesa, coctelería y maridaje de vinos.",
    hue: 30,
    icono: "clipboard",
    temario: [
      {
        titulo: "Dominio 3.1 · Producción de eventos",
        items: [
          "Determinar dimensiones y/o distribución del espacio físico de acuerdo con los requerimientos del evento, según estándares de la industria.",
          "Determinar el tipo y la cantidad de los alimentos y bebidas de acuerdo con características del evento (asistentes, tipo de evento, entre otros), según estándares de la industria.",
          "Determinar la organización de un evento, según sus características y tiempos entregando un adecuado servicio, según estándares de la industria.",
          "Determinar el equipamiento necesario para el montaje de un evento de acuerdo con sus características.",
          "Definir los cargos, cantidad y/o distribución del personal para la atención de un evento según sus características.",
          "Evaluar medidas de seguridad para la prevención o reacción ante situaciones de emergencia, considerando características del evento.",
          "Detectar errores en una secuencia de servicio considerando el tipo de evento en que se va a realizar.",
          "Identificar medidas de seguridad a considerar para la realización de un evento.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Servicios de restauración",
        items: [
          "Reconocer la forma de disponer alimentos y elementos del big four que correspondan, para diferentes servicios de alimentación (momento del día, organización, entre otras).",
          "Seleccionar el tipo de servicio a la mesa (inglesa, francesa, rusa, entre otras) más adecuado a ejecutar de acuerdo con un requerimiento específico.",
          "Identificar el tipo de servicio a la mesa (inglesa, francesa, rusa, entre otras) por la forma en que se ejecuta.",
          "Reconocer big four (utensilios, cristalería, cubiertos, vajilla y mantelería) asociado a un menú y/o tipos de bebestibles.",
          "Reconocer la ubicación de la cubertería, vajilla y cristalería para distintos montajes y menú.",
          "Reconocer insumos y cantidades utilizadas para la preparación de cócteles alcohólicos y analcohólicos, de acuerdo con modos de elaboración tradicional.",
          "Reconocer procedimientos e implementos para elaborar y servir distintos cócteles de acuerdo con técnicas de elaboración tradicional.",
          "Identificar cócteles según sus características y/o diferentes clasificaciones (tiempo, tamaño, entre otras).",
          "Identificar criterios (ingredientes a mezclar, procedimientos, uso de implementos u otros) para la elaboración de cócteles.",
          "Relacionar características y clasificaciones de vinos con sus propiedades organolépticas.",
          "Relacionar clasificaciones y/o características del vino con sus usos recomendados para acompañar alimentos.",
          "Reconocer características de la producción (suelo, elaboración, forma de guarda, entre otras) de distintos tipos de vinos (tintos, blancos, entre otros) que afectan sus cualidades organolépticas relevantes para el maridaje.",
          "Identificar criterios y/o descripciones que orientan el maridaje de vinos.",
        ],
      },
    ],
  },
  {
    id: "habitaciones",
    nombre: "Habitaciones",
    corto: "Habitaciones",
    descripcion:
      "Administración de reservas, recepción y salida de huéspedes, y servicios de limpieza y orden de habitaciones.",
    hue: 200,
    icono: "warehouse",
    temario: [
      {
        titulo: "Dominio 4.1 · Administración de habitaciones",
        items: [
          "Realizar acciones asociadas a la elaboración de reportes de ocupación a partir de diferentes fuentes de información (reserva, check in, check out, reporte de gobernanta, entre otros).",
          "Reconocer procedimientos y/o acciones asociadas a la reserva, recepción, registro, y/o salida de clientes.",
          "Explicar procedimientos y/o acciones asociadas a la reserva, recepción, registro y/o salida de clientes.",
          "Realizar operaciones asociadas al arqueo de caja de recepción, tales como el cierre de caja y el registro de sobrantes y faltantes.",
          "Realizar operaciones asociadas al cobro de servicios de habitación, considerando diversas formas de pago y normas tributarias aplicables a turistas nacionales o extranjeros.",
          "Identificar normas y criterios básicos de contabilidad usados en la caja de recepción.",
          "Explicar operaciones básicas de contabilidad usadas en la caja de recepción.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Servicios de habitación",
        items: [
          "Reconocer los productos y utensilios necesarios para el orden y limpieza considerando características de la habitación.",
          "Reconocer procedimientos en la aplicación de productos de limpieza para higienizar habitaciones y baños, considerando cantidades, tiempos de espera y/o precauciones de seguridad.",
          "Reconocer la forma de llenado de documentos para el registro del estatus de habitaciones.",
          "Reconocer procedimientos y/o criterios para la limpieza de habitaciones y áreas comunes.",
          "Reconocer procedimientos y/o criterios para el orden de habitaciones.",
          "Determinar los cargos, cantidad y/o distribución del personal para el aseo de habitaciones de acuerdo con la ocupación.",
          "Reconocer procedimientos para la entrega y gestión de ropa a lavandería.",
          "Identificar las razones para la aplicación de procedimientos en el uso de productos de limpieza para higienizar habitaciones y baños.",
          "Identificar las razones para la aplicación de un procedimiento, pasos, técnicas y/o criterios para la limpieza u orden de habitaciones y áreas comunes.",
          "Identificar técnicas y/o criterios para el manejo de implementos para la limpieza de pisos, ventanas, superficies u otros espacios.",
        ],
      },
    ],
  },
  {
    id: "ingles",
    nombre: "Inglés",
    corto: "Inglés",
    descripcion:
      "Comprensión y producción de frases en inglés para la atención y recepción de clientes y para la atención de mesas.",
    hue: 190,
    icono: "book",
    temario: [
      {
        titulo: "Dominio 5.1 · Atención y recepción de clientes",
        items: [
          "Traducir solicitudes en inglés básico asociadas a la recepción y atención de clientes a partir de palabras o frases breves.",
          "Seleccionar frases en inglés que informan correctamente sobre los servicios y horarios de atención del hotel.",
          "Seleccionar frases en inglés que responden a solicitudes de información turística realizadas en el mismo idioma (tal como la ubicación y descripción de atractivos, actividades, entre otros).",
          "Traducir documentos en inglés para la comunicación con operadores turísticos, proveedores, alojamientos u otros servicios turísticos.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Atención de mesas",
        items: [
          "Traducir solicitudes en inglés básico asociadas a la atención de mesas a partir de palabras o frases breves.",
          "Seleccionar frases en inglés que describen correctamente los platos y/o líquidos en preparaciones de un menú.",
          "Seleccionar frases en inglés para responder a solicitudes complejas realizadas en el mismo idioma, asociadas a la atención de mesas.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de tecnologías de la información y la comunicación en la especialidad de Servicios de Hotelería.",
    hue: 80,
    icono: "coins",
    temario: [
      {
        titulo:
          "Dominio 6.1 · Sustentabilidad ambiental en la especialidad de Servicios de Hotelería",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 6.2 · Disposición al trabajo en la especialidad de Servicios de Hotelería",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 6.3 · Uso de tecnologías de la Información y Comunicación-TIC en la especialidad de Servicios de Hotelería",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje en la especialidad de Servicios de Hotelería.",
    hue: 310,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 7.1 · Currículum de EMTP en la especialidad de Servicios de Hotelería",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 7.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Servicios de Hotelería",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 7.3 · Evaluación para el aprendizaje EMTP en la especialidad de Servicios de Hotelería",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Gráfica (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["grafica-tp"] = [
  {
    id: "preimpresion",
    nombre: "Pre-impresión",
    corto: "Pre-impresión",
    descripcion: "Preparación de archivos digitales, color, imposición y salida a matriz.",
    hue: 210,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 1.1 · Preparación y edición de archivos digitales",
        items: [
          "Identificar las funciones de las herramientas del software gráfico para el tratamiento de imágenes de mapa de bits en archivos digitales, tales como retoque, corrección de color, recorte, fotomontaje, entre otras.",
          "Identificar las funciones de las herramientas del software gráfico para modificar imágenes vectoriales.",
          "Determinar el tratamiento adecuado de imágenes de bits o vectoriales para prevenir problemas o errores de impresión.",
          "Determinar el tratamiento adecuado de textos para prevenir problemas o errores de impresión.",
          "Justificar un determinado tratamiento de archivos digitales (imagen o texto) para prevenir errores de impresión.",
          "Identificar soluciones para prevenir errores de impresión, a partir de archivos o imágenes digitales con ajustes o parámetros incorrectos.",
          "Detectar errores o elementos que requieren mejoras en archivos digitales (imágenes o texto), tales como problemas ortográficos, errores ortotipográficos, sangrados o excedentes, imágenes defectuosas, márgenes de seguridad, modo de color erróneos, perfil de color incorrectos, entre otros.",
          "Reconocer parámetros de revisión de archivos (preflight) en contextos, tales como: resolución de archivo, modo de color, perfil asignado, recorte, capas, fuentes tipográficas y formatos para guardar.",
          "Reconocer normas nacionales (NCh3091/1:2007 ISO 12647-1:2004; NCh3091/2:2007 ISO 12647-2:2004; NCh3091/3:2007 ISO 12647-3:2005; NCh3091/6:2007) y/o normas internacionales (ISO 12647-6:2016 y ISO 12647-8:2012) aplicadas a la preimpresión actualmente vigentes.",
          "Identificar secuencias, etapas, procesos y/o criterios para la revisión de archivos digitales, considerando las características del producto y/o requisitos técnicos.",
          "Identificar soluciones a errores o aspectos a mejorar de archivos digitales, de acuerdo con las características del producto final y/o orden de trabajo.",
          "Describir por su función, utilidad u otras características, herramientas usadas para realizar pruebas de color físicas.",
          "Describir los procesos de medición y calibración de una prueba de color (de pantalla o impresa).",
          "Identificar propósitos y/o aplicaciones del uso de sistemas de administración de color, perfilación ICC y/o certificación de color de pruebas (por ejemplo, lo señalado en ISO 12647- 7, entre otras aplicaciones).",
          "Identificar el procedimiento necesario para aplicar el control de una prueba de color de forma colorimétrica (por ejemplo, lo señalado en ISO 12647-7, entre otros procedimientos).",
          "Reconocer normas nacionales (Nch 3108:2008 / ISO 13655:1996, Nch 3114:2008 / ISO 13656:2000) aplicadas a la medición colorimétrica y densitométrica en preimpresión actualmente vigentes y pertinentes a la realización de prueba de color.",
          "Identificar características técnicas y/o teóricas de los diferentes sistemas y espacios de color, aplicados al proceso y control de reproducción del color en la industria gráfica.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Imposición de páginas",
        items: [
          "Seleccionar la imposición a realizar según los requerimientos de la pieza gráfica a producir (por ejemplo, sustratos, operaciones de postimpresión y las especificaciones de la orden de trabajo, entre otras).",
          "Identificar herramientas adecuadas dentro de software para la imposición digital de páginas (Preps u otros) según los requerimientos de la máquina impresora.",
          "Distinguir los elementos principales de una imposición (información técnica): cruces de corte, cruces de calce, tiras de control, marcas de alzado, numeración de páginas, información técnica, huincha densitométrica, líneas de centro, pinzas, etc.",
          "Distinguir tipos de plantillas de imposición según los requerimientos de un producto o pieza gráfica.",
          "Reconocer las variables a considerar en la ejecución de un montaje de imposición de páginas y/o su implicancia para un determinado tipo de encuadernación y/o acabado.",
          "Seleccionar la imposición pertinente respecto del sentido de las páginas, según el tipo de encuadernación del producto o pieza gráfica.",
        ],
      },
    ],
  },
  {
    id: "impresion",
    nombre: "Impresión",
    corto: "Impresión",
    descripcion:
      "Tecnologías, materiales y control de calidad en los distintos sistemas de impresión.",
    hue: 350,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 2.1 · Materiales de impresión",
        items: [
          "Identificar propiedades de las tintas utilizadas en producción gráfica.",
          "Interpretar los resultados de una prueba de viscosidad de tintas determinando condiciones y parámetros reológicos correctos para una impresión de calidad.",
          "Identificar el procedimiento correcto para realizar una prueba de viscosidad de una tinta de uso industrial en producción gráfica.",
          "Seleccionar tintas de acuerdo con los sustratos y la tecnología de impresión utilizada.",
          "Señalar posibles errores en el manejo de tintas a partir de fallas en un impreso.",
          "Justificar técnicas que aseguran calidad en el trabajo con tintas en producción gráfica, desde su control reológico, colorimétrico para el proceso y/u otras propiedades relevantes.",
          "Identificar medidas de cuidado medioambiental en el trabajo con tintas.",
          "Seleccionar insumos (solventes, aditivos o accesorios) para el uso de las tintas de acuerdo con los requerimientos de la tecnología de impresión utilizada.",
          "Identificar propiedades (ópticas, mecánicas u otras) de los sustratos más utilizados en producción gráfica.",
          "Asociar los formatos de papel más utilizados en producción gráfica con sus respectivas dimensiones, en sistemas de medidas basados en tamaños Mercurio y tamaños DIN.",
          "Identificar las características o propiedades (ópticas, mecánicas, funcionales u otras) de un sustrato (papel y sus derivados, plásticos u otros) de acuerdo con los requerimientos del producto o pieza gráfica de las diversas tecnologías de impresión.",
          "Identificar qué sustratos se pueden utilizar en determinadas tecnologías de impresión (offset, flexografía, rotograbado, serigrafía, digital).",
          "Identificar las características o propiedades (ópticas, mecánicas, funcionales u otras) de diferentes sustratos usados en empaques comunes de diversos productos (por ejemplo, envases plásticos para snack o alimentos, envases para líquidos, multicapas como el Tetra Pak, entre otros) impresos a través de las distintas tecnologías de impresión.",
          "Reconocer posibles errores en la elección de sustratos a partir de fallas en un impreso.",
          "Reconocer procedimientos o criterios de control para el trabajo con distintos sustratos (por ejemplo, abastecimiento, alimentación, control de calidad, almacenamiento, entre otros).",
          "Identificar los procedimientos y/o instrumentos utilizados para controlar y medir características de diferentes sustratos.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Tecnologías de impresión",
        items: [
          "Identificar funciones de componentes (piezas de la maquinaria, complementos fungibles) de la maquinaria de impresión láser.",
          "Identificar funciones de componentes (piezas de la maquinaria, complementos fungibles) de la maquinaria de impresión de inyección de tinta.",
          "Identificar el funcionamiento y rol de los componentes en la tecnología de impresión láser e inyección de tinta, incluidos sus efectos en el producto impreso y/o problemas de impresión (bandeo, problemas de color o tono u otros).",
          "Justificar la elección de tecnología de impresión digital (láser e inyección de tinta) y/o insumos según los requerimientos de la pieza gráfica.",
          "Seleccionar el uso de la impresión digital de acuerdo con las características del producto u otro aspecto relevante.",
          "Describir el funcionamiento de la tecnología de impresión serigráfica.",
          "Seleccionar la tecnología de impresión (flexografía, serigrafía, rotograbado o impresión tipográfica) de acuerdo con parámetros técnicos y/o característica de un producto.",
          "Identificar secuencias, pasos, criterios o ajustes de operación para la obtención de un impreso bajo tecnologías de impresión tipo Impact (flexografía, rotograbado, serigrafía, tipografía).",
          "Distinguir las herramientas y el funcionamiento de máquinas que permiten la realización de una impresión serigráfica.",
          "Describir el funcionamiento de la tecnología de impresión rotograbado.",
          "Distinguir las herramientas y el funcionamiento de máquinas que permiten la realización de la tecnología de impresión rotograbado.",
          "Describir el funcionamiento de la tecnología de impresión tipográfica.",
          "Identificar funciones de componentes (piezas de la maquinaria, complementos fungibles) de la maquinaria de impresión flexográfica.",
          "Describir el funcionamiento de la tecnología de impresión flexográfica.",
          "Identificar los tipos de productos que se realizan, combinando sustratos y recubrimientos de estructuras (tetra pak, pouches, bilaminados, fancy cut, etc.), en la tecnología de impresión flexográfica y/o rotograbado.",
          "Fundamentar la secuencia de operaciones, pasos, criterios o decisiones, para la obtención de un impreso bajo tecnología de impresión impact (flexográfica, rotograbado o serigrafía).",
          "Identificar secuencias, pasos, criterios o ajustes para la realización del control de color del impreso, durante el proceso de producción (uso cabina de luz, medición con espectrofotómetro, colorímetro, entre otros).",
          "Identificar secuencias, pasos, criterios o ajustes de operación para la obtención de productos combinando sustratos y recubrimiento de estructuras (tetra, pouches, bilaminados, fancy cut, etc.) bajo tecnologías de impresión Impact (flexografía, rotograbado u otra).",
          "Identificar funciones de componentes (piezas de la maquinaria, complementos fungibles) de la maquinaria de impresión offset.",
          "Describir el funcionamiento de la tecnología offset.",
          "Fundamentar la secuencia de operaciones, pasos, criterios o decisiones, para la obtención de un impreso bajo tecnología de impresión offset.",
          "Identificar medidas de seguridad personal en impresión offset, incluidas las establecidas en la normativa de seguridad.",
          "Justificar la elección de tecnología de impresión offset para un determinado producto.",
          "Identificar pasos o criterios en procedimientos de trabajo con sistemas de impresión offset.",
        ],
      },
    ],
  },
  {
    id: "postimpresion",
    nombre: "Post-impresión",
    corto: "Post-impresión",
    descripcion: "Terminación, encuadernación y acabados de productos gráficos.",
    hue: 30,
    icono: "boxes",
    temario: [
      {
        titulo: "Dominio 3.1 · Técnicas de terminación gráfica",
        items: [
          "Distinguir los aspectos que se deben considerar en el proceso de plegado, tales como sentido de la fibra, humedad, cargas electroestáticas y elasticidad, entre otros.",
          "Identificar las características de los sistemas de plegado (plegadoras de cuchilla, plegadoras de bolsa, plegadoras combinadas) por su funcionamiento, aplicación u otra característica relevante.",
          "Identificar las tecnologías, materiales e insumos usados en encuadernación de acuerdo con su función, forma, requerimiento de producción u otra característica relevante.",
          "Identificar los procedimientos, pasos, criterios y/o ajustes realizados durante la encuadernación para la obtención de un producto.",
          "Identificar las tecnologías, materiales e insumos a utilizar en el proceso de troquelado, de acuerdo con su función, forma, requerimiento de producción u otra característica relevante.",
          "Distinguir los elementos del troquel (cortes, plisados, prepicados, hendidos, etc.) y sus características técnicas.",
          "Interpretar plantilla utilizada para el troquelado de un producto (su diagramación, correspondencia con flejes, dobleces, cortes, forma tridimensional que se asocia, entre otros).",
          "Identificar la función o finalidad de los procesos de acabado para un producto gráfico.",
          "Distinguir características distintivas en diversos tipos de acabados, tales como termo laminado o polilaminado, hot-stamping o folia, recubrimientos (barniz UV, lacas acuosas).",
          "Reconocer el proceso, maquinarias y/o insumos involucrados en la técnica de terminación para llevar a cabo diversos tipos de acabados, tales como termolaminado o polilaminado, hot-stamping o folia, recubrimientos (barniz UV, lacas acuosas).",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias Genéricas",
    corto: "Genéricas",
    descripcion:
      "Competencias genéricas de empleabilidad y cuidado del medio ambiente en la especialidad.",
    hue: 160,
    icono: "briefcase",
    temario: [
      {
        titulo: "Dominio 4.1 · Sustentabilidad ambiental en la especialidad de Gráfica",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Disposición al trabajo en la especialidad de Gráfica",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 4.3 · Uso de Tecnologías de la Información y la Comunicación-TIC en la especialidad de Gráfica",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-Aprendizaje",
    corto: "Enseñanza",
    descripcion: "Didáctica, currículum EMTP y evaluación de los aprendizajes de la especialidad.",
    hue: 280,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 5.1 · Currículum de EMTP en la especialidad de Gráfica",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 5.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Gráfica",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo: "Dominio 5.3 · Evaluación para el aprendizaje EMTP en la especialidad de Gráfica",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Instalaciones Sanitarias (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["instalaciones-sanitarias-tp"] = [
  {
    id: "estudio",
    nombre: "Estudio de Proyectos Sanitarios y de Gas",
    corto: "Estudio de proyectos",
    descripcion:
      "Lectura de planos y cubicación de redes domiciliarias de agua potable, gas y alcantarillado.",
    hue: 210,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 1.1 · Lectura de planos",
        items: [
          "Identificar simbología y nomenclatura incluida en los planos de redes domiciliarias de agua potable.",
          "Identificar simbología y nomenclatura incluida en los planos de redes domiciliarias de gas.",
          "Identificar simbología y nomenclatura incluida en los planos de redes domiciliarias de alcantarillado.",
          "Verificar que la representación en el plano de la red domiciliaria de agua potable y de los artefactos asociados cumple con los requerimientos definidos por la normativa vigente (RIDAA: Reglamento de Instalaciones Sanitarias, en DS MOP Nº50/2003).",
          "Verificar que la representación en el plano de la red domiciliaria de gas y los artefactos asociados cumple con los requerimientos definidos por la normativa vigente (DS N.º 66/2007).",
          "Verificar que la representación en el plano de la red domiciliaria de alcantarillado y artefactos asociados cumple con los requerimientos definidos por la normativa vigente (RIDAA: Reglamento de Instalaciones Sanitarias, en DS MOP Nº50/2003).",
        ],
      },
      {
        titulo: "Dominio 1.2 · Cubicación",
        items: [
          "Calcular las partidas para una red domiciliaria de agua potable de acuerdo con los requerimientos del proyecto.",
          "Calcular las partidas para una red domiciliaria de alcantarillado de acuerdo con los requerimientos del proyecto y considerando aspectos técnicos relacionados con movimientos de tierra.",
          "Calcular las partidas para una red domiciliaria de gas de acuerdo con los requerimientos del proyecto.",
        ],
      },
    ],
  },
  {
    id: "instalacion",
    nombre: "Instalación de Proyectos Sanitarios",
    corto: "Instalación",
    descripcion:
      "Instalación de redes y artefactos de agua potable, gas y alcantarillado domiciliario.",
    hue: 350,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 2.1 · Instalación de redes",
        items: [
          "Seleccionar materiales, equipos, herramientas e insumos para la instalación de una red domiciliaria de agua potable de acuerdo con los requerimientos del proyecto.",
          "Aplicar los principios o fundamentos técnicos de instalaciones domiciliarias de agua potable en una red de riego.",
          "Reconocer los fundamentos técnicos que definen la ubicación de los componentes de una red domiciliaria de agua potable (ej. cálculo asociado a las distancias).",
          "Reconocer la secuencia de instalación y puesta en servicio de una red domiciliaria de agua potable (excavaciones, colocación de tuberías, rellenos compactados, rellenos de escombros, entre otros).",
          "Reconocer las características y procedimientos de las pruebas que se deben realizar para determinar el estado de operación de una red domiciliaria de agua potable y sus artefactos.",
          "Identificar situaciones de riesgo y las medidas de prevención que deben aplicarse durante la instalación de redes de agua potable domiciliarias.",
          "Reconocer que la red domiciliaria de agua potable y sus componentes cumplen con lo establecido por el RIDAA.",
          "Seleccionar materiales, herramientas, equipos e insumos para la instalación de una red domiciliaria de alcantarillado, de acuerdo con los requerimientos del proyecto (clases de tubos, entre otros materiales).",
          "Identificar las funciones de los componentes en distintos tipos de redes de alcantarillado particular o domiciliario (por ejemplo: con o sin fosa, cámaras desengrasadoras, entre otros).",
          "Reconocer los procedimientos para la instalación y puesta en servicio de una red domiciliaria de alcantarillado (excavaciones, tuberías de evacuación, cámaras de inspección, entre otros).",
          "Reconocer las pruebas adecuadas, sus procedimientos y características, para verificar que la red domiciliaria de alcantarillado funcione correctamente, considerando la normativa vigente (pruebas de estanqueidad, pruebas con esfera, con humo, con luz).",
          "Identificar situaciones de riesgo y las medidas de prevención que deben aplicarse durante la instalación de redes domiciliarias de alcantarillado.",
          "Reconocer que la red domiciliaria de alcantarillado y sus componentes cumplen con lo establecido por la normativa vigente.",
          "Verificar que el sistema primario y secundario de una red de alcantarillado particular cumple con la normativa del DT 236.",
          "Reconocer los fundamentos técnicos que definen la ubicación de los componentes de una red de alcantarillado particular o domiciliaria (ej. pendientes, procedimientos, ubicación).",
          "Seleccionar materiales, insumos y herramientas para la instalación de una red domiciliaria de gas de media y/o baja presión.",
          "Identificar las pruebas adecuadas sus procedimientos y características (para cada etapa) para verificar que la red domiciliaria de gas funciona correctamente durante la instalación, considerando la normativa vigente (prueba de presión, de estanqueidad, etc.).",
          "Identificar situaciones de riesgos y las medidas de prevención que deben aplicarse durante la instalación de redes domiciliarias de gas.",
          "Reconocer que la red domiciliaria de gas y sus componentes cumplen con lo establecido por DS Nº 66/2007.",
          "Reconocer los fundamentos técnicos que definen la ubicación de los componentes de una red domiciliaria de gas.",
          "Verificar que la relación de la ubicación entre las redes (gas, agua potable y alcantarillado) cumple con los requisitos definidos por la normativa vigente (por ejemplo, distancias, cruces, entre otros).",
        ],
      },
      {
        titulo: "Dominio 2.2 · Instalación de artefactos",
        items: [
          "Identificar las condiciones (distancias mínimas, sellos de unión, entre otros) que deben cumplirse para la instalación de artefactos de gas clase A, considerando las normas SEC.",
          "Identificar las condiciones (tipo de ducto, diámetro, entre otros) que deben cumplirse para la instalación de artefactos de gas clase B, considerando normas SEC.",
          "Realizar los cálculos de volúmenes para instalar el sistema de ventilación y evacuación de gases, considerando el DS Nº 66/2007.",
          "Distinguir los procedimientos para la instalación de artefactos sanitarios, lavaplatos y otros accesorios.",
          "Reconocer las características que indican que un artefacto de gas es de clase A o B.",
        ],
      },
    ],
  },
  {
    id: "mantenimiento",
    nombre: "Mantenimiento de Redes y Artefactos Sanitarios y de Gas",
    corto: "Mantenimiento",
    descripcion: "Diagnóstico, reparación y mantención de redes y artefactos sanitarios y de gas.",
    hue: 30,
    icono: "shield",
    temario: [
      {
        titulo:
          "Dominio 3.1 · Mantenimiento y reparación de redes y artefactos sanitarios y de gas",
        items: [
          "Reconocer las características y procedimientos de las pruebas e instrumentos que se deben utilizar para determinar el estado de operación de una red de gas domiciliaria y sus artefactos.",
          "Identificar los procedimientos, técnicas y herramientas para la reparación y mantenimiento de una red de gas domiciliaria de acuerdo con la falla detectada.",
          "Identificar la causa de una falla en una red domiciliaria de gas.",
          "Plantear una solución según la falla o problema detectado en el funcionamiento de los artefactos conectados a la red de gas.",
          "Seleccionar los instrumentos y procedimientos a utilizar para determinar el estado de operación, el mantenimiento y la reparación de una red domiciliaria de agua potable y de alcantarillado.",
          "Identificar los elementos, procedimientos y técnicas para la reparación de una red domiciliaria de agua potable o de alcantarillado, de acuerdo con la falla detectada (cortar o unir cañerías, retirar agua, cambiar piezas, soldar).",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias Genéricas en la Especialidad de Instalaciones Sanitarias",
    corto: "Competencias genéricas",
    descripcion:
      "Prevención de riesgos, sustentabilidad y herramientas tecnológicas aplicadas a la especialidad.",
    hue: 160,
    icono: "briefcase",
    temario: [
      {
        titulo:
          "Dominio 4.1 · Sustentabilidad ambiental en la especialidad de Instalaciones Sanitarias",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo:
          "Dominio 4.2 · Disposición al trabajo en la especialidad de Instalaciones Sanitarias",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 4.3 · Uso de Tecnologías de la Información y la Comunicación-TIC en la especialidad de Instalaciones Sanitarias",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-Aprendizaje y Conocimiento del Currículum de EMTP",
    corto: "Enseñanza-aprendizaje",
    descripcion: "Didáctica, evaluación y currículum de la Educación Media Técnico Profesional.",
    hue: 280,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 5.1 · Currículum de EMTP en la especialidad de Instalaciones Sanitarias",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 5.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Instalaciones Sanitarias",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 5.3 · Evaluación para el aprendizaje EMTP en la especialidad de Instalaciones Sanitarias",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Mecánica Automotriz (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["mecanica-automotiz-tp"] = [
  {
    id: "motores",
    nombre: "Motores de Combustión Interna",
    corto: "Motores",
    descripcion: "Mantenimiento, diagnóstico y reparación de motores a gasolina y diésel.",
    hue: 10,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 1.1 · Ajuste de motores",
        items: [
          "Identificar partes, piezas y funciones de un motor de combustión interna Otto, diésel según manual del fabricante.",
          "Reconocer el principio de funcionamiento de cada sistema del motor considerando su función y las especificaciones técnicas del fabricante.",
          "Distinguir la diferencia de funcionamiento de motores de combustión interna tanto convencionales como de inyección electrónica, según el combustible utilizado (gasolina o diésel).",
          "Diagnosticar elementos mecánicos y sistemas del motor, a partir de mediciones con instrumentación apropiada, de acuerdo con especificaciones técnicas del fabricante.",
          "Describir técnicas para la correcta reparación de un motor de combustión interna, incorporando normas de protección medioambiental.",
          "Distinguir las causas del desgaste de elementos mecánicos de un motor de combustión interna, de acuerdo con lo establecido por el manual del fabricante.",
          "Reconocer principales residuos de vehículos automotrices y sus formas de desecho según normativa ambiental vigente.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Mantención de motores",
        items: [
          "Identificar sistemas de inyección de combustible para motores diésel o gasolina considerando especificaciones técnicas del fabricante.",
          "Distinguir sensores y actuadores que intervienen en el sistema de control de emisiones de un motor diésel y gasolina, según manual del fabricante.",
          "Identificar normativa vigente relativa a la emisión de contaminantes aplicables al ámbito de actuación de la especialidad (por ejemplo, ley 19.300 del Ministerio de Medio Ambiente; Decretos 4, 54, 55 y 129 del Ministerio de Transporte, entre otras).",
          "Seleccionar técnicas para la detección de fallas en el funcionamiento mecánico, eléctrico y/o electrónico del motor diésel o gasolina.",
          "Interpretar datos de mediciones realizadas con instrumentos analógicos y digitales para evaluar el funcionamiento de motores diésel y gasolina.",
          "Seleccionar técnicas para el mantenimiento correctivo y/o programado a motores diésel y gasolina, de acuerdo con lo establecido en el manual del fabricante.",
          "Establecer diferencias entre manuales de operación, manuales de servicio, cartillas de mantenimiento y catálogos de repuestos según requerimiento.",
        ],
      },
    ],
  },
  {
    id: "electricos",
    nombre: "Sistemas Eléctricos y Electrónicos",
    corto: "Eléctricos",
    descripcion: "Carga, arranque, inyección electrónica, climatización y confort.",
    hue: 45,
    icono: "chart",
    temario: [
      {
        titulo: "Dominio 2.1 · Mantenimiento de los sistemas eléctricos y electrónicos",
        items: [
          "Reconocer las leyes eléctricas fundamentales (ley de Ohm, ley de potencia, leyes de Kirchhoff, divisor de corrientes, divisor de voltaje) que intervienen en el funcionamiento de un automóvil.",
          "Identificar componentes en planos o circuitos eléctricos y electrónicos (por ejemplo, norma UNE-EN 60617).",
          "Interpretar datos de mediciones realizadas con instrumentos analógicos y digitales en circuitos eléctricos y electrónicos de acuerdo con un plan de diagnóstico propuesto con base en el manual del fabricante.",
          "Reconocer nomenclatura vigente, simbología y esquema en plano de los sistemas eléctrico y electrónico.",
          "Identificar fallas en los sistemas de arranque y carga considerando datos de diagnóstico de los circuitos eléctricos.",
          "Evaluar el funcionamiento general de los sistemas eléctricos de arranque y carga, considerando datos de diagnóstico de los circuitos eléctricos.",
          "Seleccionar técnicas para el mantenimiento preventivo y correctivo a los sistemas eléctricos de carga y arranque.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Mantenimiento de sistemas de seguridad y confortabilidad",
        items: [
          "Reconocer componentes de los sistemas de seguridad activa y pasiva incorporados en el automóvil según datos del manual del fabricante.",
          "Identificar principios de funcionamiento de los sistemas de seguridad pasiva incorporados en el automóvil.",
          "Clasificar distintos componentes de los sistemas de seguridad incorporados en el automóvil según tipo: activo o pasivo.",
          "Seleccionar acciones para elaborar un procedimiento de diagnóstico, mantenimiento y/o reparación de los sistemas de seguridad activa y pasiva incorporados en el automóvil considerando especificaciones técnicas del fabricante y normas de seguridad vigentes.",
          "Identificar componentes de los sistemas de confortabilidad incorporados en el automóvil a partir del manual del fabricante.",
          "Reconocer principios de funcionamiento de los sistemas de confortabilidad incorporados en el automóvil considerando condiciones estructurales del vehículo y especificaciones técnicas del fabricante.",
          "Seleccionar acciones de diagnóstico de los sistemas de confortabilidad incorporados en el automóvil, considerando normas de seguridad y especificaciones técnicas del manual del fabricante.",
          "Explicar el procedimiento para un mantenimiento a los sistemas de confortabilidad incorporados en el automóvil, respetando las normas de seguridad.",
          "Seleccionar acciones de reparación de sistemas de confortabilidad incorporados en el automóvil, considerando tipo de falla y las normas de seguridad.",
        ],
      },
    ],
  },
  {
    id: "control",
    nombre: "Sistemas de Control, Suspensión, Dirección y Frenos",
    corto: "Control y frenos",
    descripcion: "Alineación, suspensión, dirección y sistemas de frenado.",
    hue: 200,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 3.1 · Sistemas de dirección y suspensión",
        items: [
          "Identificar componentes principales y funcionamiento del sistema de dirección mecánica y asistida de vehículos livianos y semipesados.",
          "Seleccionar acciones para identificar fallas de componentes del sistema de dirección de vehículos livianos y semipesados según especificaciones técnicas del fabricante.",
          "Reconocer procedimientos de mantenimiento del sistema de dirección de vehículos livianos y semipesados.",
          "Identificar los componentes principales y funcionamiento de los diferentes sistemas de suspensiones de vehículos livianos y semipesados.",
          "Evaluar los procesos de inspección y fallas de componentes del sistema de suspensión de vehículos livianos y semipesados, según especificaciones técnicas del fabricante.",
          "Describir el procedimiento para un mantenimiento al sistema de suspensión de vehículos livianos y semipesados considerando normas de seguridad vigentes.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Sistemas de transmisión y frenos",
        items: [
          "Reconocer el funcionamiento del sistema de embrague de un vehículo liviano considerando especificaciones técnicas del fabricante.",
          "Reconocer los componentes del sistema de embrague de un vehículo liviano considerando especificaciones técnicas del manual del fabricante.",
          "Seleccionar acciones para un procedimiento de diagnóstico y mantenimiento del sistema de embrague de un vehículo liviano, considerando las especificaciones técnicas del fabricante.",
          "Reconocer principios mecánicos de funcionamiento del sistema de transmisión mecánica de un vehículo liviano.",
          "Identificar componentes del sistema de transmisión mecánica de un vehículo liviano a partir del manual del fabricante.",
          "Reconocer el procedimiento de diagnóstico y mantenimiento del sistema de transmisión mecánica de un vehículo liviano considerando las normas de seguridad.",
          "Identificar principios mecánicos de funcionamiento del sistema de transmisión automática de un vehículo liviano.",
          "Identificar componentes del sistema de transmisión automática de un vehículo liviano a partir del manual del fabricante.",
          "Reconocer el procedimiento de diagnóstico y mantenimiento del sistema de transmisión automática de un vehículo liviano, considerando las normas de seguridad.",
          "Identificar el funcionamiento del sistema de embrague de un vehículo semipesado.",
          "Reconocer los componentes del sistema de embrague de un vehículo semipesado, a partir del manual del fabricante.",
          "Distinguir el procedimiento de diagnóstico y mantenimiento del sistema de embrague de un vehículo semipesado, considerando las normas de seguridad.",
          "Identificar el principio de funcionamiento del sistema de transmisión mecánica de un vehículo semipesado.",
          "Reconocer los componentes del sistema de transmisión mecánica de un vehículo semipesado, a partir del manual del fabricante.",
          "Reconocer el procedimiento de diagnóstico y mantenimiento del sistema de transmisión mecánica de un vehículo semipesado considerando las normas de seguridad.",
          "Identificar el principio de funcionamiento del sistema de transmisión automática de un vehículo semipesado.",
          "Reconocer los componentes del sistema de transmisión automática de un vehículo semipesado, con la ayuda de un manual de servicio.",
          "Reconocer el procedimiento de diagnóstico y mantenimiento del sistema de transmisión automática de un vehículo semipesado, considerando las normas de seguridad.",
          "Explicar el funcionamiento del sistema de frenos hidráulicos de un vehículo liviano.",
          "Reconocer las diferencias de funcionamiento entre sistemas de frenos hidráulicos convencionales y sistemas de frenos antibloqueo en vehículos livianos a partir de especificaciones técnicas contenidas en los manuales del fabricante.",
          "Seleccionar acciones para un procedimiento de mantenimiento del sistema de frenos de vehículos livianos considerando las normas de seguridad. Explicar el funcionamiento del sistema de frenos hidráulicos de un vehículo semipesado a partir de especificaciones técnicas contenidas en los manuales del fabricante.",
          "Comparar el funcionamiento entre sistema de frenos hidráulicos convencionales y sistemas de frenos antibloqueo de un vehículo semipesado a partir de las especificaciones técnicas contenidas en el manual del fabricante.",
          "Explicar el procedimiento para un mantenimiento al sistema de frenos de vehículos semipesados, respetando las normas de seguridad.",
          "Identificar acciones de mantenimiento de un vehículo semipesado a partir de información diagnóstica proporcionada previamente y considerando especificaciones técnicas del fabricante.",
        ],
      },
    ],
  },
  {
    id: "hidraulica",
    nombre: "Hidráulica y Neumática",
    corto: "Hidráulica",
    descripcion: "Principios, simbología y circuitos hidráulicos y neumáticos aplicados.",
    hue: 260,
    icono: "boxes",
    temario: [
      {
        titulo: "Dominio 4.1 · Mantenimiento de los sistemas hidráulicos y neumáticos",
        items: [
          "Reconocer las leyes fundamentales de la hidráulica y neumática (Ley de Boyle/Mariotte, ley de Gay Lussac, principio de Pascal, ley de continuidad, entre otras) aplicadas a tareas propias de la especialidad.",
          "Identificar las propiedades de los fluidos de un circuito hidráulico y neumático en situaciones habituales del ámbito de actuación de la especialidad.",
          "Interpretar datos de mediciones realizadas con instrumentos en circuitos hidráulicos y neumáticos.",
          "Identificar normas y componentes en planos o circuitos hidráulicos y neumáticos, para planificar tareas de diagnóstico considerando especificaciones técnicas del fabricante y normas ISO 1219-1 y 1219-2 (UNE 101149 86) (DIN 24300).",
          "Determinar acciones preventivas o correctivas de fallas a partir de datos diagnósticos del funcionamiento de diferentes circuitos hidráulicos y neumáticos.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias Genéricas en la Especialidad de Mecánica Automotriz",
    corto: "Genéricas",
    descripcion: "Seguridad laboral, manejo de residuos y uso de TIC en el taller.",
    hue: 320,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 5.1 · Sustentabilidad ambiental en la especialidad de Mecánica Automotriz",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Disposición al trabajo en la especialidad de Mecánica Automotriz",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 5.3 · Uso de tecnologías de la Información y Comunicación-TIC en la especialidad Mecánica Automotriz",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-Aprendizaje y Conocimiento del Currículum de EMTP",
    corto: "Enseñanza",
    descripcion: "Currículum, estrategias didácticas y evaluación para el aprendizaje.",
    hue: 280,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 6.1 · Currículum de EMTP en la especialidad de Mecánica Automotriz",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 6.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Mecánica Automotriz",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 6.3 · Evaluación para el aprendizaje EMTP en la especialidad de Mecánica Automotriz",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Mecánica de Aeronaves (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["mecanica-de-aeronaves-tp"] = [
  {
    id: "ingles",
    nombre: "Inglés Técnico en el Mantenimiento Aeronáutico",
    corto: "Inglés técnico",
    descripcion: "Comprensión de lectura técnica en inglés aplicada al mantenimiento de aeronaves.",
    hue: 205,
    icono: "book",
    temario: [
      {
        titulo: "Dominio 1.1 · Terminología técnica aeronáutica en inglés",
        items: [
          "Comprender el significado de palabras escritas en idioma inglés relacionadas con la aeronave y sus sistemas considerados en los manuales y publicaciones técnicas aplicables al mantenimiento de una aeronave.",
          "Describir acciones de mantenimiento escritas en idioma inglés, contenidas en los manuales de mantenimiento y/o publicaciones técnicas de una aeronave.",
          "Identificar las partes de una aeronave y sus sistemas, escritas en idioma inglés, presentes en los manuales de mantenimiento y/o publicaciones técnicas relacionadas.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Manejo de publicaciones técnicas en mantenimiento de aeronaves",
        items: [
          "Identificar las publicaciones técnicas usadas para el mantenimiento de una aeronave, motor o hélice de acuerdo a la normativa vigente.",
          "Seleccionar un procedimiento de las publicaciones técnicas de acuerdo con el tipo de mantenimiento que se requiera efectuar a una aeronave, motor o hélice.",
        ],
      },
    ],
  },
  {
    id: "fundamentos",
    nombre: "Fundamentos del Mantenimiento Aeronáutico",
    corto: "Fundamentos",
    descripcion:
      "Principios básicos de aerodinámica, materiales, estructuras y motores aplicados a la aeronave.",
    hue: 262,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 2.1 · Principios aerodinámicos",
        items: [
          "Reconocer los principales conceptos aerodinámicos aplicables en una aeronave y sus sistemas considerando los principios aerodinámicos y publicaciones técnicas relacionadas.",
          "Relacionar las cargas aerodinámicas en vuelo con las funciones de los componentes estructurales de una aeronave considerando los principios del vuelo.",
          "Describir el funcionamiento de las unidades estructurales de una aeronave, considerando los principios aerodinámicos.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Dibujo técnico aeronáutico",
        items: [
          "Distinguir los diferentes tipos de símbolos y líneas utilizados en un plano aeronáutico considerando las publicaciones técnicas aplicables al mantenimiento de aeronaves.",
          "Identificar los diferentes tipos de diagramas utilizados en dibujo técnico aeronáutico considerando las normas técnicas nacionales e internacionales.",
        ],
      },
      {
        titulo: "Dominio 2.3 · Materiales usados en el mantenimiento de aeronaves",
        items: [
          "Identificar los materiales ferrosos y no ferrosos utilizables en el mantenimiento de aeronaves de acuerdo con las técnicas descritas en las publicaciones técnicas aplicables.",
          "Seleccionar el tratamiento térmico que debe recibir un material ferroso y/o no ferroso utilizado en el mantenimiento de una aeronave considerando las técnicas descritas en las publicaciones técnicas aplicables.",
          "Identificar los tipos de materiales compuestos existentes en una estructura de aeronave considerando las técnicas establecidas en las publicaciones técnicas aplicables.",
        ],
      },
      {
        titulo: "Dominio 2.4 · Procesos metal-mecánicos utilizados en mantenimiento de aeronaves",
        items: [
          "Identificar los diferentes tipos de ferretería de aviación usada en el mantenimiento de aeronaves considerando los principios establecidos en las publicaciones técnicas aplicables y manuales de mantenimiento de las aeronaves.",
          "Seleccionar el tipo de remache de acuerdo con las especificaciones del componente estructural de una aeronave y considerando las publicaciones técnicas y manuales de la aeronave.",
          "Seleccionar el procedimiento de afianzamiento que se debe aplicar en una unión estructural, considerando las publicaciones técnicas y manuales de la aeronave.",
        ],
      },
      {
        titulo:
          "Dominio 2.5 · Herramientas e instrumentos de medición usados en el mantenimiento de aeronaves",
        items: [
          "Identificar las herramientas de mano que se utilizan durante el mantenimiento de una aeronave considerando las publicaciones técnicas aplicables.",
          "Identificar los instrumentos de medición que se ocupan durante el mantenimiento de una aeronave considerando las publicaciones técnicas aplicables.",
          "Determinar el instrumento de medición a utilizar durante el mantenimiento o inspección de una aeronave, motor o hélice, considerando el manual de mantenimiento y las publicaciones técnicas aplicables.",
        ],
      },
      {
        titulo: "Dominio 2.6 · Técnicas de inspección en el mantenimiento de aeronaves",
        items: [
          "Describir las técnicas de inspecciones visuales y no destructivas aplicables al mantenimiento de una aeronave considerando los principios descritos en las publicaciones técnicas aplicables.",
          "Seleccionar la técnica de inspección de acuerdo con el tipo de material y componentes estructurales de una aeronave considerando el manual de mantenimiento y las publicaciones técnicas aplicables.",
        ],
      },
      {
        titulo: "Dominio 2.7 · Corrosión en las aeronaves",
        items: [
          "Identificar los tipos de corrosión existentes en una estructura de aeronave considerando el manual de mantenimiento y las publicaciones técnicas aplicables.",
          "Establecer las condiciones que causan la corrosión en una aeronave considerando el manual de mantenimiento y las publicaciones técnicas aplicables.",
        ],
      },
      {
        titulo: "Dominio 2.8 · Pesaje y balanceamiento de aeronaves",
        items: [
          "Determinar las condiciones para efectuar un pesaje o balanceamiento de una aeronave considerando el manual de mantenimiento y las publicaciones técnicas aplicables.",
          "Describir los conceptos utilizados en el proceso de pesaje de una aeronave considerando el manual de mantenimiento y las publicaciones técnicas aplicables.",
        ],
      },
    ],
  },
  {
    id: "mantenimiento",
    nombre: "Mantenimiento de Aeronaves",
    corto: "Mantenimiento",
    descripcion:
      "Procedimientos de inspección, reparación y mantenimiento de estructuras, motores y sistemas de la aeronave.",
    hue: 24,
    icono: "truck",
    temario: [
      {
        titulo: "Dominio 3.1 · Mantenimiento de elementos estructurales de una aeronave",
        items: [
          "Caracterizar aspectos físicos y mecánicos de los materiales utilizados en la fabricación y mantenimiento de los elementos estructurales de una aeronave de acuerdo con el manual de reparaciones estructurales de la aeronave y publicaciones técnicas relacionadas.",
          "Detectar fallas en los elementos estructurales en una aeronave considerando los manuales de reparaciones estructurales o publicaciones técnicas relacionadas.",
          "Determinar el tipo de reparación estructural de acuerdo con el componente dañado considerando los manuales de mantenimiento estructural y publicaciones técnicas aplicables.",
          "Identificar los equipos y herramientas a utilizar en una reparación estructural considerando los manuales de mantenimiento estructural y publicaciones técnicas aplicables.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Mantenimiento de los sistemas de una aeronave",
        items: [
          "Conocer el funcionamiento de los controles de vuelo según los principios que afectan a una aeronave de ala fija tanto en vuelo como en tierra.",
          "Conocer el funcionamiento de los controles de vuelo según los principios que afectan a una aeronave de ala rotatoria tanto en vuelo como en tierra.",
          "Identificar fallas en los controles de vuelo, según lo establecido en el manual de mantenimiento de la aeronave o publicaciones técnicas aplicables.",
          "Seleccionar procedimientos de reequilibrio de superficies de control de vuelo, de acuerdo con el manual de mantenimiento de la aeronave o publicaciones técnicas aplicables.",
          "Identificar las herramientas e instrumentos utilizados en los procedimientos de balanceamiento de superficies de control de vuelo, considerando los procedimientos descritos en los manuales de mantenimiento y publicaciones técnicas aplicables de una aeronave.",
          "Conocer las leyes y principios que rigen el funcionamiento de sistemas eléctricos y electrónicos en una aeronave, considerando el manual de mantenimiento y publicaciones técnicas aplicables a la aeronave.",
          "Identificar fallas en los componentes de los sistemas eléctricos y electrónicos considerando los manuales de mantenimiento y publicaciones técnicas aplicables a la aeronave.",
          "Seleccionar instrumentos o equipos que permiten visualizar fallas en los sistemas eléctricos y electrónicos de una aeronave considerando los manuales de mantenimiento y publicaciones técnicas aplicables a la aeronave.",
          "Describir el funcionamiento de los componentes eléctricos y electrónicos instalados en una aeronave considerando los manuales de mantenimiento y publicaciones técnicas aplicables a la aeronave.",
        ],
      },
      {
        titulo: "Dominio 3.3 · Mantenimiento de motores recíprocos y a reacción",
        items: [
          "Identificar los diferentes componentes de un motor recíproco o de reacción considerando los manuales de mantenimiento y/o las publicaciones técnicas aplicables.",
          "Diferenciar las funciones de los componentes y sistemas de un motor recíproco, considerando el manual de mantenimiento del fabricante y las publicaciones técnicas aplicable.",
          "Identificar fallas en las unidades y sistemas asociados al motor recíproco de acuerdo con los procedimientos establecidos en el manual de mantenimiento y publicaciones técnicas aplicables.",
          "Identificar fallas en las unidades y sistemas asociados al motor a reacción de acuerdo con los procedimientos establecidos en el manual de mantenimiento y publicaciones técnicas aplicables.",
          "Diferenciar las funciones de los componentes y sistemas de un motor a reacción, considerando el manual de mantenimiento del fabricante y las publicaciones técnicas aplicables.",
          "Identificar herramientas e instrumentos utilizados para el desarme, arme y prueba de motores a reacción o recíprocos.",
        ],
      },
    ],
  },
  {
    id: "normativa",
    nombre: "Normativa para el Mantenimiento de Aeronaves",
    corto: "Normativa",
    descripcion:
      "Regulaciones DGAC/DAN y procedimientos documentales del mantenimiento aeronáutico.",
    hue: 142,
    icono: "contract",
    temario: [
      {
        titulo: "Dominio 4.1 · Normativa aplicable al mantenimiento aeronáutico",
        items: [
          "Aplicar los requisitos normativos durante la ejecución del mantenimiento de una aeronave en una Organización de Mantenimiento Aeronáutico (OMA) de acuerdo con la normativa aeronáutica vigente.",
          "Reconocer los requisitos normativos que se deben cumplir en una organización de mantenimiento aeronáutico, de acuerdo con la normativa aeronáutica vigente.",
          "Describir los registros de mantenimiento aplicables a una aeronave, motor y/o hélice de acuerdo con lo establecido en la normativa aeronáutica vigente.",
          "Aplicar las técnicas relacionadas con factores humanos en las actividades de mantenimiento considerando las normas de seguridad operacional vigentes.",
        ],
      },
      {
        titulo:
          "Dominio 4.2 · Normas de seguridad y medioambientales aplicables en el mantenimiento aeronáutico",
        items: [
          "Describir los riesgos existentes en el lugar de trabajo durante la realización de un trabajo de mantenimiento aeronáutico, de acuerdo con las normas y procedimientos vigentes.",
          "Identificar el impacto ambiental de la actividad de mantenimiento de aeronaves considerando la normativa medioambiental aeronáutica vigente.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias Genéricas en la Especialidad de Mecánica de Aeronaves",
    corto: "Genéricas",
    descripcion:
      "Seguridad laboral, equipos de protección personal y gestión ambiental en el taller aeronáutico.",
    hue: 48,
    icono: "shield",
    temario: [
      {
        titulo:
          "Dominio 5.1 · Sustentabilidad ambiental en la especialidad de Mecánica de Mantenimiento de Aeronaves",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo:
          "Dominio 5.2 · Disposición al trabajo en la especialidad Mecánica de Mantenimiento de Aeronaves",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 5.3 · Uso de Tecnologías de la Información y la Comunicación-TIC en la especialidad Mecánica de Mantenimiento de Aeronaves",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-Aprendizaje y Conocimiento del Currículum de EMTP",
    corto: "Enseñanza",
    descripcion:
      "Gestión curricular, didáctica y evaluación en la especialidad de Mecánica de Aeronaves.",
    hue: 330,
    icono: "graduation",
    temario: [
      {
        titulo:
          "Dominio 6.1 · Currículum de EMTP en la especialidad de Mecánica de Mantenimiento de Aeronaves",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza- aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 6.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Mecánica de Mantenimiento de Aeronaves",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 6.3 · Evaluación para el aprendizaje EMTP, en la especialidad de Mecánica de Mantenimiento de Aeronaves",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Mecánica Industrial (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */

/** Ejes de Mecánica Industrial (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["mecanica-industrial-tp"] = [
  {
    id: "medicion",
    nombre: "Medición y Control de Calidad",
    corto: "Medición",
    descripcion:
      "Interpretación de planos y esquemas de sistemas mecánicos y electromecánicos, y medición de variables mecánicas y eléctricas con los instrumentos pertinentes.",
    hue: 210,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 1.1 · Medición y verificación de componentes",
        items: [
          "Interpretar planos normalizados o esquemas, incluidos vistas y cortes, de sistemas mecánicos, de matricerías, incluidas tolerancias, ajustes y soldaduras.",
          "Interpretar planos normalizados o esquemas, incluidos vistas y cortes de sistemas electromecánicos (eléctricos, neumáticos o hidráulicos).",
          "Identificar técnicas, procedimientos o herramientas en software de dibujo para la representación de piezas o conjuntos mecánicos.",
          "Identificar el proceso de medición y/o instrumentos usados para la medición de variables en conjuntos mecánicos o matrices (tolerancias, ajustes, velocidad, longitud, diámetro, dureza, entre otros).",
          "Identificar el proceso de medición y/o instrumentos usados para la medición de variables de equipos eléctricos (tensión, voltaje, amperaje, entre otros).",
          "Reconocer las relaciones básicas de los componentes de un sistema electromecánico (incluidos neumáticos e hidráulicos).",
        ],
      },
    ],
  },
  {
    id: "corte",
    nombre: "Corte y Soldadura",
    corto: "Corte y soldadura",
    descripcion:
      "Selección de parámetros, equipos y procesos de soldadura y corte, e identificación de errores y riesgos asociados a su uso.",
    hue: 0,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 2.1 · Unión y corte de piezas mecánicas",
        items: [
          "Seleccionar herramientas, accesorios y parámetros de funcionamiento de una máquina soldadora según piezas a unir.",
          "Reconocer criterios de operación de máquinas soldadoras en función de las operaciones requeridas por la pieza a unir.",
          "Identificar errores en procedimientos de soldadura a partir de fallas en los resultados obtenidos.",
          "Identificar situaciones de riesgo o prácticas de seguridad, asociadas al uso de materiales y equipos utilizados en soldadura.",
          "Seleccionar el proceso de soldadura para realizar las operaciones de unión.",
          "Identificar situaciones de riesgo o prácticas de seguridad, asociadas al uso de materiales y equipos utilizados en el corte.",
          "Seleccionar procedimientos, herramientas, equipos o materiales de corte de acuerdo con características del material a cortar y/o calidad de acabado.",
          "Identificar errores en procedimientos de corte a partir de procesos, secuencias, criterios aplicados o fallas en los resultados obtenidos.",
        ],
      },
    ],
  },
  {
    id: "banco",
    nombre: "Mecánica de Banco",
    corto: "Banco",
    descripcion:
      "Sujeción de piezas, selección de herramientas manuales e hidroneumáticas, y su mantenimiento y almacenamiento.",
    hue: 30,
    icono: "warehouse",
    temario: [
      {
        titulo: "Dominio 3.1 · Herramientas, elementos de sujeción y área de trabajo",
        items: [
          "Determinar la sujeción de una pieza mecánica de acuerdo con sus características o procedimiento a realizar.",
          "Identificar procedimientos y/o normas de seguridad en el uso de herramientas (manuales o no manuales, incluidas hidráulicas y neumáticas) en función de la tarea (ajustes, acabados superficiales, entre otras).",
          "Seleccionar las herramientas (manuales o no manuales, incluidas hidráulicas y neumáticas) apropiadas en función de la tarea, como ajustes, acabados superficiales y otros.",
          "Identificar procesos, pasos o criterios en el mantenimiento, orden y/o almacenamiento de herramientas (manuales o no manuales, incluidas hidráulicas y neumáticas).",
        ],
      },
    ],
  },
  {
    id: "electromecanicos",
    nombre: "Estado de Componentes Electromecánicos",
    corto: "Electromecánica",
    descripcion:
      "Componentes de sistemas electromecánicos, hidráulicos y neumáticos, y diagnóstico de su estado a partir de mediciones y comportamiento.",
    hue: 260,
    icono: "sigma",
    temario: [
      {
        titulo: "Dominio 4.1 · . Componentes electromecánicos, neumáticos e hidráulicos",
        items: [
          "Reconocer partes y componentes de sistemas electromecánicos, hidráulicos o neumáticos (tablero de control y potencia, reductores de velocidades, motores eléctricos, entre otros).",
          "Aplicar principios o leyes hidráulicas o neumáticas a la medición y/o análisis del funcionamiento de equipos o sistemas electromecánicos.",
          "Aplicar principios o leyes eléctricas a la medición y/o análisis del funcionamiento de equipos o sistemas electromecánicos.",
          "Interpretar información técnica presentada en manuales u otros soportes (por ejemplo, planos o esquemas) para el diagnóstico del funcionamiento de equipos electromecánicos, hidráulicos o neumáticos.",
          "Identificar el estado de los sistemas electromecánicos, hidráulicos o neumáticos a partir de mediciones y/o comportamiento del sistema.",
          "Seleccionar información (como comportamientos, mediciones u otros) para realizar un diagnóstico en un sistema electromecánico, hidráulico o neumático.",
          "Seleccionar herramientas o instrumentos de análisis de falla para diagnosticar la anomalía presente en un sistema electromecánico, hidráulico o neumático.",
        ],
      },
    ],
  },
  {
    id: "mantenimiento",
    nombre: "Mantenimiento de Sistemas",
    corto: "Mantenimiento",
    descripcion:
      "Mantenimiento preventivo, correctivo y predictivo de sistemas hidráulicos, neumáticos y eléctricos a partir de información técnica.",
    hue: 170,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 5.1 · Mantenimiento de sistemas hidráulicos y neumáticos",
        items: [
          "Interpretar información técnica presentada en manuales u otros soportes (como planos o esquemas) para realizar procesos de mantenimiento.",
          "Determinar procedimiento, secuencia, herramienta y/o recurso para el mantenimiento y/o reparación de sistemas hidráulicos y neumáticos.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Mantenimiento de sistemas eléctricos",
        items: [
          "Interpretar información técnica presentada en manuales u otros soportes (como planos o esquemas) para realizar procesos de mantenimiento de sistemas eléctricos.",
          "Determinar el tipo de mantenimiento (preventivo, correctivo, predictivo) a ejecutar según nivel de criticidad del equipo electromecánico.",
          "Determinar procedimiento, secuencia, herramienta y/o recurso para el mantenimiento y/o reparación de sistemas eléctricos.",
        ],
      },
    ],
  },
  {
    id: "fabricacion",
    nombre: "Fabricación de Piezas Mecánicas",
    corto: "Fabricación",
    descripcion:
      "Fabricación de piezas con máquinas convencionales (torno, fresadora, taladradora, rectificadora) y mediante tecnología CNC y CAD-CAM.",
    hue: 140,
    icono: "calculator",
    temario: [
      {
        titulo: "Dominio 6.1 · Fabricación de piezas con máquinas convencionales",
        items: [
          "Seleccionar herramientas, máquinas, accesorios y/o parámetros de funcionamiento de equipos convencionales según pieza a fabricar.",
          "Realizar los cálculos y/o mediciones necesarias para la fabricación de piezas o conjuntos según las especificaciones técnicas.",
          "Determinar proceso de mecanizado a partir de especificaciones técnicas, planos o esquemas (de tolerancia dimensional, calidad superficial, entre otras).",
          "Determinar procedimientos, pasos o criterios en máquinas convencionales (torno, fresadora, taladradora y rectificadora) para la fabricación de piezas o componentes.",
          "Determinar correcciones en procesos de mecanizado en máquina convencional de acuerdo con características técnicas de pieza a fabricar.",
          "Identificar normas o procedimientos de seguridad y/o de protección del medio ambiente aplicables a la fabricación de piezas.",
        ],
      },
      {
        titulo: "Dominio 6.2 · Fabricación de piezas mediante tecnología CNC, CAD – CAM",
        items: [
          "Interpretar programación de proyectos de mecanizado CNC, CAD - CAM (torno y fresadora).",
          "Identificar procedimientos, pasos o criterios de reglaje de piezas (mediante coordenadas, cero pieza) y decalaje de herramientas en máquinas de programación CNC (torno, fresadora).",
          "Determinar correcciones en procesos de mecanizado en CNC de acuerdo con características técnicas de pieza a fabricar.",
        ],
      },
    ],
  },
  {
    id: "matrices",
    nombre: "Fabricación de Matrices y Moldes",
    corto: "Matrices y moldes",
    descripcion:
      "Diseño, selección, montaje y mantenimiento de matrices y moldes, e identificación y corrección de fallas en su uso.",
    hue: 290,
    icono: "boxes",
    temario: [
      {
        titulo: "Dominio 7.1 · Diseño de matrices y moldes",
        items: [
          "Definir las características (tipo de material a usar, dimensiones u otros) de las piezas a fabricar y/o sus parámetros, de acuerdo con las condiciones de uso de la pieza a fabricar.",
          "Determinar parámetros de molde o matriz (dimensiones, contracción, entre otros), de acuerdo con las piezas a fabricar.",
          "Determinar máquina a usar y/o parámetros de funcionamiento, de acuerdo con características de piezas a fabricar (prensas o inyectoras).",
          "Seleccionar el tipo de matriz o molde a utilizar de acuerdo con características de la pieza a producir.",
        ],
      },
      {
        titulo: "Dominio 7.2 · Mantenimiento de matrices y moldes",
        items: [
          "Determinar los accesorios, herramientas y parámetros más adecuados para el funcionamiento de la máquina de moldaje o matrices.",
          "Determinar procesos, pasos o criterios en el montaje y mantenimiento de moldes o matrices.",
          "Identificar fallas y/o sus causas en la fabricación de piezas mediante matrices o moldes.",
          "Corregir errores o fallas en la fabricación de piezas mediante matrices o moldes.",
          "Identificar normas o procedimientos de seguridad y/o de protección del medio ambiente aplicables a la producción con matrices o moldes.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias Genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de TIC en la especialidad de Mecánica Industrial.",
    hue: 45,
    icono: "clipboard",
    temario: [
      {
        titulo: "Dominio 8.1 · Sustentabilidad ambiental en la especialidad de Mecánica Industrial",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 8.2 · Disposición al trabajo en la especialidad de Mecánica Industrial",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 8.3 · Uso de tecnologías de la Información y Comunicación-TIC en la especialidad de Mecánica Industrial",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-Aprendizaje y Currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje en la especialidad de Mecánica Industrial.",
    hue: 320,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 9.1 · Currículum de EMTP en la especialidad de Mecánica Industrial",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 9.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Mecánica Industrial",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 9.3 · Evaluación para el aprendizaje EMTP en la especialidad de Mecánica Industrial",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Agropecuaria mención Agricultura (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["agropecuaria-agricultura-tp"] = [
  {
    id: "suelos-riego",
    nombre: "Suelos y riego",
    corto: "Suelos y riego",
    descripcion:
      "Diagnóstico y preparación de suelos para la producción de cultivos, requerimientos hídricos y técnicas de riego y drenaje.",
    hue: 30,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 1.1 · Diagnósticos y usos de suelo",
        items: [
          "Interpretar resultados de análisis de suelo para determinar el tipo de suelo, sus características y posibles usos productivos.",
          "Seleccionar el procedimiento adecuado de toma de muestras del suelo, para determinar sus características y posibles usos productivos.",
          "Identificar las distintas propiedades del suelo (físicas, químicas y biológicas) y sus características principales.",
          "Relacionar las propiedades del suelo (físicas, químicas y/o biológicas) con el efecto sobre el desarrollo y producción de cultivos y frutales.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Preparación de suelos para la producción de cultivos",
        items: [
          "Seleccionar el tipo de enmienda, abono o fertilizante y/o sus procedimientos y técnicas de aplicación, para preparar el suelo, considerando sus características y su uso productivo.",
          "Identificar los procedimientos y técnicas de aplicación de enmienda, abono o fertilizante en el suelo, de acuerdo con los requerimientos detectados.",
          "Seleccionar prácticas de conservación o de mejoramiento de la calidad del suelo a utilizar durante la preparación de suelos, según condiciones edafoclimáticas.",
          "Seleccionar el tipo de maquinaria a utilizar para la preparación del suelo, de acuerdo con el procedimiento a realizar (ej. arado, rastra, subsolador, etc.).",
          "Reconocer las consecuencias que tienen las distintas configuraciones de terreno en el establecimiento de especies vegetales (suelo plano, camellones, curvas de nivel, terrazas) sobre la conservación del recurso suelo.",
        ],
      },
      {
        titulo: "Dominio 2.1 · Requerimientos hídricos",
        items: [
          "Determinar requerimientos hídricos de un cultivo, considerando características edafoclimáticas.",
          "Identificar instrumentos, técnicas y procedimientos para medir los requerimientos hídricos de la especie vegetal (bandejas de evapotranspiración, tensiómetro, entre otros).",
        ],
      },
      {
        titulo: "Dominio 2.2 · Técnicas de riego y drenaje",
        items: [
          "Identificar las condicionantes que justifican la elección de un determinado tipo de riego (gravitacional o tecnificado).",
          "Reconocer los procedimientos y técnicas para efectuar riego gravitacional o riego tecnificado, de acuerdo con los requerimientos de la especie vegetal.",
          "Identificar características del terreno que justifican la implementación de obras de drenaje.",
          "Determinar frecuencias de riego de acuerdo con las características edafoclimáticas y especies a cultivar.",
        ],
      },
    ],
  },
  {
    id: "cultivo-reproduccion",
    nombre: "Reproducción y manejo de cultivos",
    corto: "Cultivos",
    descripcion:
      "Reproducción de especies vegetales, manejo de frutales, hortalizas y cereales, y regulación de carga frutal mediante conducción, poda y raleo.",
    hue: 100,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 3.1 · Procedimientos y técnicas de reproducción",
        items: [
          "Seleccionar el material y/o técnica de reproducción, considerando la especie vegetal, variedad, las condiciones edafoclimáticas y los objetivos de producción.",
          "Distinguir las condiciones y manejos que debe cumplir el material vegetal para su recolección, propagación y/o almacenaje, según técnica a utilizar, el tipo de especie y uso productivo.",
          "Identificar las características que deben tener los sustratos y contenedores para la propagación de especies vegetales, según técnicas utilizadas.",
          "Seleccionar los procedimientos señalados por la normativa vigente (por ejemplo, SAG) a aplicar en el proceso de reproducción vegetal.",
        ],
      },
      {
        titulo:
          "Dominio 6.1 · Manejo de especies vegetales (frutales, hortalizas, cereales, entre otros)",
        items: [
          "Reconocer el efecto de las condiciones edafoclimáticas sobre el desarrollo y producción de especies vegetales (características del suelo, régimen hídrico, temperatura, fotoperiodo, horas frío, entre otras).",
          "Reconocer técnicas de establecimiento de especies vegetales de acuerdo con el tipo de cultivo.",
          "Planificar el uso del suelo para el cultivo de especies vegetales en un corto, mediano o largo plazo, de acuerdo con las condiciones edafoclimáticas, tipo de cultivo, productividad, sustentabilidad, entre otros.",
          "Calcular la cantidad de semillas o plantas necesarias para establecer un cultivo o un huerto, considerando la población esperada, calidad de la semilla, condiciones del suelo, sistema de siembra a utilizar, distancias HE y DSH o marcos de plantación.",
          "Determinar la configuración que debe tener el terreno para el establecimiento de cultivos o un huerto, de acuerdo con las condiciones edafoclimáticas y los requerimientos de la especie en cuestión (plantación en camellón, en terrazas, curvas de nivel, suelo plano, pedregosidad, presencia de napa freática superficial, etc.).",
          "Calcular la producción esperada de un cultivo o frutal utilizando componentes de rendimiento.",
          "Identificar la influencia de factores del medio y de manejo, sobre el resultado del proceso de siembra de hortalizas o cereales (tipo de suelo, precipitaciones postsiembra y preemergencia del cultivo, humedad de siembra, grado de mullimiento, profundidad de siembra, entre otros).",
          "Seleccionar infraestructura para efectuar el cultivo de hortalizas de acuerdo con la especie y condiciones ambientales (ej. invernaderos, túneles, camas calientes, estercoleros).",
          "Seleccionar las prácticas culturales a realizar al cultivo de especies vegetales, según estado de desarrollo, condiciones ambientales, destino de la producción u otra particularidad (por ejemplo, aporca, escarda, raleo, poda).",
          "Relacionar los síntomas de un trastorno (nutricional o fisiológico) en especies vegetales con la causa u origen que corresponde (ej. deficiencia de fósforo, de potasio, de nitrógeno; toxicidad por cloruros, boro u otros, o problemas en la translocación de elementos como calcio u otros).",
          "Seleccionar los manejos para solucionar trastornos nutricionales en especies vegetales (deficiencia o toxicidad), en un contexto determinado y considerando la etapa de desarrollo de la especie vegetal.",
          "Calcular la cantidad de herbicida en una superficie determinada para el control de malezas, de acuerdo con las indicaciones de la etiqueta.",
          "Identificar el tipo de plaguicida de acuerdo con su modo de acción (sistémico, contacto, translaminar), para el control de plagas.",
          "Identificar los periodos críticos de riego para cada especie vegetal, considerando el rendimiento a obtener y los efectos en el estado de desarrollo de la especie.",
        ],
      },
      {
        titulo: "Dominio 7.1 · Conducción, poda y raleo de frutales",
        items: [
          "Reconocer los distintos tipos de poda o manejos, según el efecto esperado (poda de formación, producción, raíces, anillado, deshoje, etc.).",
          "Seleccionar el tipo de corte en la poda (ej. despunte, raleo de ramas o ramillas, deshoje, entre otros), considerando los efectos esperados sobre los frutales (ej.: sombreamiento, estructura, entre otros).",
          "Determinar el o los momentos y la intensidad del raleo de frutales, considerando factores como especie, variedad, edad, vigor u otros para conseguir un propósito de producción (rendimiento, carga, tamaño del fruto, otros).",
          "Seleccionar la maquinaria y/o productos químicos a utilizar para realizar el raleo de frutales, según tipo de raleo y estado de desarrollo del frutal.",
          "Determinar los sistemas de conducción que se utilizan para la producción de distintas especies frutales, de acuerdo con la variedad, destino de producción, entre otros.",
        ],
      },
    ],
  },
  {
    id: "fitosanitario",
    nombre: "Control fitosanitario",
    corto: "Fitosanitario",
    descripcion:
      "Enfermedades, plagas y malezas de las especies vegetales, y sus manejos y tratamientos en los cultivos.",
    hue: 150,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 4.1 · Enfermedades, plagas y malezas",
        items: [
          "Relacionar síntomas, signos o daños en las especies vegetales con una determinada enfermedad, plaga y/o agente causal.",
          "Reconocer los principales grupos de malezas que afectan a los cultivos o frutales (por ejemplo: anuales, bianuales, perennes, herbáceas, leñosas) y sus formas de reproducción.",
        ],
      },
      {
        titulo:
          "Dominio 4.2 · Control y tratamiento de plagas, enfermedades y malezas en los cultivos de especies vegetales",
        items: [
          "Identificar estrategias de prevención de enfermedades de especies vegetales, según causas posibles, ciclo de la enfermedad y objetivo productivo.",
          "Seleccionar el manejo de una plaga o enfermedad en especies vegetales, considerando su ciclo de vida (de la especie vegetal y del agente causal) y el nivel de daño económico para la producción (evitar, excluir, erradicar, proteger, MIP, entre otros).",
          "Seleccionar métodos de control (ej. mecánico, químico), tipo de herbicidas (sistémicos, de contacto, suelo activo, presiembra, preemergencia, postemergencia, etc.) y equipos utilizados en el control de malezas.",
        ],
      },
    ],
  },
  {
    id: "manejo-animal",
    nombre: "Manejo y alimentación animal",
    corto: "Manejo animal",
    descripcion: "Aspectos básicos de manejos ganaderos y de nutrición y alimentación animal.",
    hue: 20,
    icono: "truck",
    temario: [
      {
        titulo: "Dominio 5.1 · Manejos ganaderos",
        items: [
          "Seleccionar técnicas de contención o sujeción de acuerdo con la especie y con el manejo a realizar.",
          "Identificar métodos de marcaje animal de acuerdo con la especie e interés productivo.",
          "Reconocer tipos de arreo, carga y traslado animal de acuerdo con especie y sistema de producción animal.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Nutrición y alimentación",
        items: [
          "Identificar aspectos relevantes de la anatomía y fisiología digestiva de acuerdo con la especie (rumiantes, no rumiantes y aves) y su objetivo de producción.",
          "Identificar el cálculo para la formulación de raciones de acuerdo con requerimientos proteicos y/o energéticos con base en insumos disponibles.",
          "Reconocer el manejo de control y evolución del peso en especies animales de interés productivo.",
        ],
      },
    ],
  },
  {
    id: "cosecha-maquinaria",
    nombre: "Cosecha, postcosecha y maquinaria",
    corto: "Cosecha",
    descripcion:
      "Fundamentos y manejos para la cosecha y la postcosecha, y características, usos y seguridad de maquinarias y equipos agrícolas.",
    hue: 210,
    icono: "warehouse",
    temario: [
      {
        titulo: "Dominio 8.1 · Fundamentos, criterios y manejos para la cosecha",
        items: [
          "Identificar criterios e índices de cosecha según especie y objetivo (destino) de la producción (azúcar, acidez, color, presión, madurez fisiológica, entre otros).",
          "Reconocer daños, defectos de calidad y condición de la especie a cosechar considerando estándares y destino de la producción (tales como: color, daño físico, daños de insectos, heridas abiertas, signos de enfermedades, entre otros).",
          "Identificar técnicas, maquinaria e implementos agrícolas a utilizar en labores de cosecha (ej. distintos tipos de cosechadoras, recipiente de cosecha, baldes, mallas raschel, escaleras, etc.), según especie y objetivo de la producción.",
        ],
      },
      {
        titulo: "Dominio 8.2 · Manejos postcosecha",
        items: [
          "Relacionar aspectos fisiológicos que controlan y/o aceleran la maduración de productos cosechados con el manejo de postcosecha y las tecnologías de almacenaje (ej. regulación de temperatura, humedad, gases, entre otros).",
          "Identificar los principales aspectos regulados por las normativas asociadas a la exportación (ej.: BPA, Global-GAP, HACCP, entre otras) según mercado de destino.",
          "Relacionar los tipos de embalaje a utilizar con los procesos para mantener la calidad de la cosecha durante su traslado.",
          "Identificar medidas de control fitosanitario a aplicar durante el almacenamiento de los productos cosechados.",
          "Identificar las principales consecuencias derivadas de malas condiciones de almacenamiento o postcosecha en los productos cosechados (deshidratación, desorden fisiológico, problemas patológicos, entre otros).",
          "Distinguir las características de diversos sistemas de conservación de productos almacenados, de acuerdo con el producto y el mercado de destino.",
          "Identificar las operaciones que se realizan durante el proceso de packing y su secuencia.",
        ],
      },
      {
        titulo: "Dominio 9.1 · Características generales y usos de maquinarias y equipos agrícolas",
        items: [
          "Identificar los diferentes tipos de maquinarias y equipos según sus funciones en el proceso productivo.",
          "Calcular rendimiento (capacidad de trabajo) de una maquinaria específica al realizar una labor agrícola, considerando tiempos, distancia, área de trabajo y funcionamiento.",
          "Calcular la calibración de maquinarias agrícolas aplicadoras de productos (fertilizantes, plaguicidas), acorde con el tipo de cultivo, dosis y área de trabajo.",
          "Identificar los mantenimientos básicos que requiere la maquinaria agrícola, según manual del fabricante, frecuencia de uso, desgaste, entre otros.",
        ],
      },
      {
        titulo: "Dominio 9.2 · Seguridad en el uso de maquinarias y equipos agrícolas",
        items: [
          "Identificar causas frecuentes de accidentes en el uso de maquinaria agrícola.",
          "Identificar medidas de seguridad para utilizar maquinarias y equipos para la aplicación de agroquímicos.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de TIC en la especialidad de Agropecuaria mención Agricultura.",
    hue: 60,
    icono: "clipboard",
    temario: [
      {
        titulo:
          "Dominio 10.1 · Sustentabilidad ambiental en la especialidad de Agropecuaria mención Agricultura",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo:
          "Dominio 10.2 · Disposición al trabajo en la especialidad de Agropecuaria mención Agricultura",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 10.3 · Uso de tecnologías de la Información y Comunicación-TIC en la especialidad de Agropecuaria mención Agricultura",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje en la especialidad.",
    hue: 320,
    icono: "graduation",
    temario: [
      {
        titulo:
          "Dominio 11.1 · Currículum de EMTP en la especialidad de Agropecuaria mención Agricultura",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 11.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Agropecuaria mención Agricultura",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 11.3 · Evaluación para el aprendizaje EMTP en la especialidad de Agropecuaria mención Agricultura",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Acuicultura (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["acuicultura-tp"] = [
  {
    id: "reproduccion",
    nombre: "Reproducción de especies hidrobiológicas",
    corto: "Reproducción",
    descripcion:
      "Tipos de especies hidrobiológicas cultivadas y técnicas de reproducción empleadas en acuicultura.",
    hue: 200,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 1.1 · Tipos de especies",
        items: [
          "Reconocer características de los ciclos reproductivos de diferentes especies hidrobiológicas.",
          "Identificar etapas de reproducción artificial para las distintas especies hidrobiológicas, considerando características biológicas y manejo asociado.",
          "Seleccionar acciones para mantener las condiciones ambientales óptimas para los reproductores de distintas especies, considerando las funciones orgánicas y parámetros de cada especie.",
          "Clasificar estadios larvales según criterios biológicos y de cultivo.",
          "Seleccionar manejos asociados a los factores endógenos y exógenos que gatillan el proceso reproductivo en especies hidrobiológicas.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Técnicas de reproducción",
        items: [
          "Seleccionar técnicas que aseguran prolijidad y eficiencia en la cría de embriones y larvas, considerando puntos críticos en el desarrollo larval de las especies hidrobiológicas.",
          "Explicar tareas de manejo (obtención y fecundación de gametos) en reproductores de especies hidrobiológicas considerando necesidades productivas.",
          "Identificar técnicas de manejo (obtención y fecundación de gametos) en reproductores de especies hidrobiológicas considerando condiciones sanitarias (higiene-profilaxis).",
          "Relacionar técnicas empleadas en la captación de semillas con una determinada especie, considerando ubicación geográfica y plan de manejo.",
        ],
      },
    ],
  },
  {
    id: "crecimiento",
    nombre: "Crecimiento y sanidad del cultivo",
    corto: "Crecimiento",
    descripcion:
      "Operaciones de mantenimiento de cultivos, control sanitario y alimentación de especies hidrobiológicas durante su crecimiento.",
    hue: 150,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 2.1 · Operaciones de mantenimiento de cultivos",
        items: [
          "Seleccionar técnicas de flotabilidad, anclaje y nudaje para la captación de semillas y fondeo de acuerdo con las especificaciones técnicas.",
          "Identificar labores de mantenimiento primario de equipos de captación de semillas para diferentes especies hidrobiológicas.",
          "Seleccionar materiales para la construcción de sistemas de captación de semillas y de fondeo de acuerdo con las especificaciones técnicas.",
          "Describir componentes y equipos de instalaciones básicas de captación de semillas de diferentes especies hidrobiológicas según su funcionalidad.",
          "Identificar tareas de mantenimiento de equipos y embarcaciones utilizadas en explotaciones acuícolas.",
          "Identificar las funciones que permiten la operación de los equipos de telecomunicaciones más frecuentemente utilizados en las embarcaciones de cultivo.",
          "Reconocer maniobras de navegación adecuadas para embarcaciones utilizadas en unidades de cultivo.",
          "Seleccionar sistemas, equipos y maquinarias para la realización de labores de cultivo de especies hidrobiológicas considerando la normativa vigente.",
          "Distinguir técnicas de desplazamiento superficial y subacuático de las labores de cultivo aplicadas en la extracción, instalación y mantenimiento de una producción acuícola, siguiendo las normas de seguridad y estándares de calidad vigentes.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Control sanitario",
        items: [
          "Analizar protocolos de higiene y profilaxis en centros de cultivos según normativa vigente.",
          "Relacionar características fisicoquímicas del agua con la prevalencia de enfermedades.",
          "Identificar procedimientos para el tratamiento de enfermedades en distintas especies hidrobiológicas.",
          "Evaluar la sintomatología de enfermedades que afectan a diversas especies hidrobiológicas.",
          "Identificar las principales enfermedades que afectan al desarrollo de las especies hidrobiológicas en las distintas etapas de crecimiento.",
          "Seleccionar prácticas de manejo que permiten minimizar o prevenir la ocurrencia de enfermedades en sistemas de cultivos.",
        ],
      },
      {
        titulo: "Dominio 2.3 · Alimentación",
        items: [
          "Identificar los requerimientos nutricionales de las distintas especies hidrobiológicas.",
          "Seleccionar los ingredientes para la elaboración de dietas (vivas y/o inertes) de modo de suplir los requerimientos nutricionales de las distintas especies según etapa de desarrollo, sistema de cultivo y condiciones medioambientales.",
          "Calcular la cantidad de alimento a suministrar de acuerdo con un factor de conversión establecido.",
          "Determinar labores de manejo para la fase de engorda (selección, técnicas de alimentación, desdoble, tratamiento y muestreo) utilizando información disponible.",
        ],
      },
    ],
  },
  {
    id: "cosecha",
    nombre: "Cosecha de especies hidrobiológicas",
    corto: "Cosecha",
    descripcion: "Técnicas de cosecha de especies hidrobiológicas cultivadas.",
    hue: 30,
    icono: "warehouse",
    temario: [
      {
        titulo: "Dominio 3.1 · Técnicas de cosecha",
        items: [
          "Identificar técnicas de preservación, embalaje, almacenamiento y despacho de productos cosechados.",
          "Identificar labores de cosecha de distintas especies hidrobiológicas de acuerdo con un plan de manejo y normativa vigente.",
          "Seleccionar el procedimiento de cosecha viva, según tipo de especie y normativa vigente.",
        ],
      },
    ],
  },
  {
    id: "seguridad",
    nombre: "Seguridad y medio ambiente",
    corto: "Seguridad",
    descripcion:
      "Relación de la actividad acuícola con el medio ambiente, faenas de buceo y trámites asociados a la acuicultura.",
    hue: 220,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 4.1 · Actividades de acuicultura y su relación con el medio",
        items: [
          "Comparar situaciones propias del contexto sociolaboral y productivo de la especialidad con la legislación ambiental vigente.",
          "Reconocer el material fungible y dado de baja, aplicando la normativa ambiental vigente (RAMA).",
          "Analizar impactos ambientales de la actividad acuícola, considerando su alcance territorial (local, ecoregional).",
        ],
      },
      {
        titulo: "Dominio 4.2 · Faena de buceo",
        items: [
          "Identificar los componentes de un equipo de buceo para labores de cultivo acuícola.",
          "Reconocer técnicas de inmersión y descompresión propias de las actividades de buceo, de acuerdo con las especificaciones técnicas, criterios de seguridad (respecto de inmersión, mezclas de gases y tablas de descompresión, entre otras) y normativa vigente.",
          "Distinguir tareas subacuáticas a desarrollar en profundidad de hasta 20 metros (extraer mortalidad, instalar y mantener redes y estructuras subacuáticas, etc.) de acuerdo con el plan de prevención de riesgos de la unidad de cultivo y las normas de la Autoridad Marítima.",
        ],
      },
      {
        titulo: "Dominio 4.3 · Trámites asociados a la Acuicultura",
        items: [
          "Identificar instituciones y trámites para solicitar concesiones en acuicultura, según normativa vigente.",
          "Reconocer factores que influyen en la selección de sitios adecuados para labores de Acuicultura para las diferentes especies hidrobiológicas. .",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de TIC en la especialidad de Acuicultura.",
    hue: 60,
    icono: "clipboard",
    temario: [
      {
        titulo: "Dominio 5.1 · Sustentabilidad ambiental en la especialidad de Acuicultura",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Disposición al trabajo en la especialidad de Acuicultura",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 5.3 · Uso de tecnologías de la Información y Comunicación-TIC en la especialidad de Acuicultura",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje en la especialidad.",
    hue: 320,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 6.1 · Currículum de EMTP en la especialidad de Acuicultura",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 6.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Acuicultura",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 6.3 · Evaluación para el aprendizaje EMTP en la especialidad de Acuicultura",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Agropecuaria mención Vitivinícola (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["agropecuaria-vitivinicola-tp"] = [
  {
    id: "suelos-riego",
    nombre: "Suelos y riego",
    corto: "Suelos y riego",
    descripcion:
      "Diagnóstico y preparación de suelos para la producción de cultivos, requerimientos hídricos y técnicas de riego y drenaje.",
    hue: 30,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 1.1 · Diagnósticos y usos de suelo",
        items: [
          "Interpretar resultados de análisis de suelo para determinar el tipo de suelo, sus características y posibles usos productivos.",
          "Seleccionar el procedimiento adecuado de toma de muestras del suelo, para determinar sus características y posibles usos productivos.",
          "Identificar las distintas propiedades del suelo (físicas, químicas y biológicas) y sus características principales.",
          "Relacionar las propiedades del suelo (físicas, químicas y/o biológicas) con el efecto sobre el desarrollo y producción de cultivos y frutales.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Preparación de suelos para la producción de cultivos",
        items: [
          "Seleccionar el tipo de enmienda, abono o fertilizante y/o sus procedimientos y técnicas de aplicación, para preparar el suelo, considerando sus características y su uso productivo.",
          "Identificar los procedimientos y técnicas de aplicación de enmiendas, abonos o fertilizantes en el suelo, de acuerdo con los requerimientos detectados.",
          "Seleccionar prácticas de conservación o de mejoramiento de la calidad del suelo a utilizar durante la preparación de suelos, según condiciones edafoclimáticas.",
          "Seleccionar el tipo de maquinaria a utilizar para la preparación del suelo, de acuerdo con el procedimiento a realizar (ej. arado, rastra, subsolador, etc.).",
          "Reconocer las consecuencias que tienen las distintas configuraciones de terreno en el establecimiento de especies vegetales (suelo plano, camellones, curvas de nivel, terrazas) sobre la conservación del recurso suelo.",
        ],
      },
      {
        titulo: "Dominio 2.1 · Requerimientos hídricos",
        items: [
          "Determinar los requerimientos hídricos de un cultivo, considerando características edafoclimáticas.",
          "Identificar instrumentos, técnicas y procedimientos para medir los requerimientos hídricos de la especie vegetal (bandejas de evapotranspiración, tensiómetro, entre otros).",
        ],
      },
      {
        titulo: "Dominio 2.2 · Técnicas de riego y drenaje",
        items: [
          "Identificar las condicionantes que justifican la elección de un determinado tipo de riego (gravitacional o tecnificado).",
          "Reconocer los procedimientos y técnicas para efectuar riego gravitacional o riego tecnificado, de acuerdo con los requerimientos de la especie vegetal.",
          "Identificar características del terreno que justifican la implementación de obras de drenaje.",
          "Determinar las frecuencias de riego de acuerdo con las características edafoclimáticas y especies a cultivar.",
        ],
      },
    ],
  },
  {
    id: "cultivo-reproduccion",
    nombre: "Reproducción y manejo de cultivos",
    corto: "Cultivos",
    descripcion:
      "Reproducción de especies vegetales, control fitosanitario, y técnicas de cultivo y cosecha de vides viníferas.",
    hue: 100,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 3.1 · Procedimientos y técnicas de reproducción",
        items: [
          "Seleccionar el material y/o técnica de reproducción, considerando la especie vegetal, variedad, las condiciones edafoclimáticas y los objetivos de producción.",
          "Distinguir las condiciones y/o manejos que debe cumplir el material vegetal para su recolección, propagación y/o almacenaje, según la técnica a utilizar, el tipo de especie y uso productivo.",
          "Identificar las características que deben tener los sustratos y contenedores para la propagación de especies vegetales, según técnicas utilizadas.",
          "Seleccionar los procedimientos señalados por la normativa vigente (por ejemplo, SAG) a aplicar en el proceso de reproducción vegetal.",
        ],
      },
      {
        titulo: "Dominio 4.1 · Enfermedades, plagas y malezas",
        items: [
          "Relacionar síntomas, signos o daños en las especies vegetales con una determinada enfermedad, plaga y/o agente causal.",
          "Reconocer los principales grupos de malezas que afectan a los cultivos o frutales (ej. anuales, bianuales, perennes, herbáceas, leñosas) y sus formas de reproducción.",
        ],
      },
      {
        titulo:
          "Dominio 4.2 · Control y tratamiento de plagas, enfermedades y malezas en los cultivos de especies vegetales",
        items: [
          "Identificar estrategias de prevención de enfermedades de especies vegetales, según causas posibles, ciclo de la enfermedad y objetivo productivo.",
          "Seleccionar el manejo de una plaga o enfermedad en especies vegetales, considerando su ciclo de vida (de la especie vegetal y del agente causal) y el nivel de daño económico para la producción (evitar, excluir, erradicar, proteger, MIP, entre otros).",
          "Seleccionar métodos de control (ej. mecánico, químico), tipo de herbicidas (sistémicos, de contacto, suelo activo, presiembra, preemergencia, postemergencia, etc.) y equipos utilizados en el control de malezas.",
        ],
      },
      {
        titulo:
          "Dominio 6.1 · Manejo de especies vegetales (frutales, hortalizas, cereales, entre otros)",
        items: [
          "Inferir información sobre el estado de los viñedos (requerimientos hídricos, nivel de clorofila, temperatura) a partir de reportes de sistemas de agricultura de precisión.",
          "Identificar consecuencias de sobre fertilización o subfertilización en vides viníferas en cuanto a desarrollo vegetativo y/o reproductivo, según los productos de fertilización utilizados.",
          "Relacionar los principios fisiológicos y del estado fenológico con la mejora de la calidad de las uvas viníferas que produce el déficit hídrico controlado.",
          "Identificar las características de un sistema de conducción de vides determinado, por disposición de la canopia, exposición de la fruta, capacidad productiva, entre otras características.",
          "Seleccionar un sistema de conducción de acuerdo con los objetivos productivos (cantidad y calidad de la composición de la uva) y variables ambientales (radiación y pendiente).",
          "Seleccionar un tipo de poda de acuerdo con los resultados de un análisis de yema y otras variables, tales como: cantidad de frutas, momento de brotación, riesgo de heladas, cepa, entre otras.",
          "Identificar características, acciones o procedimientos de los manejos en verde más frecuentes en vides viníferas para mejorar la producción.",
          "Relacionar la maduración del racimo de vides viníferas con los cambios composicionales que ocurren en la baya y las técnicas de muestreo para su prospección.",
          "Identificar los requerimientos climáticos de variedades de uva vinífera de mayor producción en el país, utilizando indicadores bioclimáticos como el índice de Winkler.",
          "Determinar aspectos de la plantación de vides viníferas tales como el marco de plantación o la orientación cardinal y clon, según la sumatoria térmica, el sistema de conducción, tipo de suelo u otros factores relevantes.",
          "Identificar aspectos sobre la zonificación vitícola o la denominación de origen de uvas y vinos, para la plantación de vides viníferas en Chile.",
        ],
      },
      {
        titulo: "Dominio 6.2 · Cuidado sanitario de vides viníferas",
        items: [
          "Seleccionar un producto de control fitosanitario para aplicar a un plantel, de acuerdo con su estado fenológico, la plaga o enfermedad, los impactos que tendrá en la producción (efectividad, carencia, entre otras), condiciones productivas (tradicionales u orgánicas) y condiciones climáticas.",
          "Identificar signos o síntomas de plagas o enfermedades que pueden representar un riesgo económico para la producción vitivinícola nacional.",
        ],
      },
      {
        titulo: "Dominio 6.3 · Cosecha",
        items: [
          "Inferir características sensoriales de un vino terminado a partir de índices de madurez de racimos de uva (acidez, grados Brix, madurez fenólica y aromática).",
          "Seleccionar acciones o procedimientos para optimizar una cosecha, considerando factores tales como las condiciones fitosanitarias, la estrategia de cosecha, adición de SO2, manejo de temperatura, aspectos logísticos, los objetivos de la producción o el tipo de uva.",
          "Distinguir momentos para realizar una cosecha diferenciada de diferentes zonas dentro de un mismo cuartel de vides para vinificación (sectorización), con base en informes de agricultura de precisión.",
        ],
      },
    ],
  },
  {
    id: "manejo-animal",
    nombre: "Manejo y alimentación animal",
    corto: "Manejo animal",
    descripcion: "Aspectos básicos de manejos ganaderos y de nutrición y alimentación animal.",
    hue: 20,
    icono: "truck",
    temario: [
      {
        titulo: "Dominio 5.1 · Manejos ganaderos",
        items: [
          "Seleccionar técnicas de contención o sujeción de acuerdo con la especie y al manejo a realizar.",
          "Identificar métodos de marcaje animal de acuerdo con la especie e interés productivo.",
          "Reconocer tipos de arreo, carga y traslado animal de acuerdo con especie y sistema de producción animal.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Nutrición y alimentación",
        items: [
          "Identificar aspectos relevantes de la anatomía y fisiología digestiva de acuerdo con la especie (rumiantes, no rumiantes y aves) y su objetivo de producción.",
          "Identificar el cálculo para la formulación de raciones de acuerdo con requerimientos proteicos y/o energéticos en base a insumos disponibles.",
          "Reconocer el manejo de control y evolución del peso en especies animales de interés productivo.",
        ],
      },
    ],
  },
  {
    id: "vinificacion",
    nombre: "Elaboración de vinos",
    corto: "Vinificación",
    descripcion:
      "Transporte y recepción de uvas, procesos de vinificación de tintos y blancos, y envasado, guarda y etiquetado de vinos.",
    hue: 280,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 7.1 · Transporte y recepción de uvas",
        items: [
          "Identificar aspectos normados sobre el movimiento de uvas, por ejemplo, restricciones de movimiento entre zonas geográficas y condiciones del cubrimiento.",
          "Identificar acciones o procedimientos que forman parte de protocolos de recepción de la vendimia en bodega (mediciones de grados Brix, densidad, pesaje, inspección visual, equipos de descarga, entre otras).",
          "Calcular el grado alcohólico probable de una vendimia con base en resultados de mediciones de grados Brix realizadas en la recepción y rendimiento fermentativo de la levadura.",
        ],
      },
      {
        titulo: "Dominio 7.2 · Principales procesos de vinificación de tintos y blancos",
        items: [
          "Identificar características del funcionamiento general de maquinarias utilizadas en las operaciones del patio de recepción enológico (despalillado, molienda y prensado), considerando normativas de seguridad.",
          "Determinar las diferencias entre operaciones de despalillado, molienda o prensado según tipo de vino a producir y características de la materia prima.",
          "Identificar acciones o procedimientos de la preparación de levaduras para su inoculación en mostos y las consecuencias que podría generar en el vino, considerando normativas de seguridad.",
          "Identificar acciones o procedimientos de algún tipo de fermentación especial (espumantes o rosé).",
          "Identificar las propiedades fermentativas, tecnológicas y sensoriales de interés para la vinificación, de levaduras utilizadas en la fermentación de mostos (nativas, comerciales y sus respectivos subtipos).",
          "Identificar los compuestos de interés enológico cuya extracción se debe potenciar mediante maceración prefermentativa o post fermentativa para obtener un vino con características determinadas.",
          "Identificar los cambios en la composición de vinos tintos que producen los remontajes durante la fermentación alcohólica, dependiendo de las técnicas y tiempos utilizados.",
          "Inferir información sobre el estado de la fermentación según los resultados de mediciones realizadas al mosto o vino en fermentación, tales como: densidad, temperatura, alcohol real, acidez volátil, azúcares reductores.",
          "Relacionar la reducción de desviaciones sensoriales y de pérdidas de calidad producidas con el control de las condiciones ambientales durante una fermentación maloláctica.",
          "Identificar acciones o procedimientos que forman parte de manejos de barricas para la crianza de vinos, tales como el control de condiciones ambientales, hidratación, trasiegos, sulfitados y relleno.",
          "Identificar características (magnitud, velocidad de entrega, momento de uso y dosis referenciales) de productos alternativos a la barrica utilizados en la crianza de vinos.",
          "Identificar los cambios fisicoquímicos en la composición de un vino que ocurren durante la crianza y que permiten obtener características sensoriales específicas en un vino terminado, dependiendo del origen de las maderas utilizadas.",
          "Identificar procedimientos o acciones de los procesos de clarificación, estabilización, filtración y ósmosis inversa (eliminación de acidez volátil o de alcohol) de vinos, considerando los efectos de estos procesos en el vino y los riesgos de seguridad asociados.",
          "Relacionar la obtención de determinados objetivos de clarificación en un vino con la acción y utilización de un agente clarificante.",
          "Calcular la cantidad de producto (metabisulfito de potasio u otra fuente de sulfuroso) que se debe añadir al vino para corregir niveles de anhídrido sulfuroso, considerando las medidas de seguridad para su manipulación.",
        ],
      },
      {
        titulo: "Dominio 7.3 · Envasado, guarda y etiquetado de vinos",
        items: [
          "Identificar requerimientos ambientales de la guarda de vinos envasados.",
          "Identificar problemas en la línea de envasado mediante la interpretación de resultados de análisis completos realizados al vino inmediatamente después de la primera filtración.",
          "Distinguir información obligatoria de aquella que es opcional en el etiquetado de vinos, de acuerdo con la normativa vigente y los análisis de exportación.",
          "Identificar parámetros de calidad del tapado de botellas de vino según el tipo de envase y tapón utilizado.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de TIC en la especialidad de Agropecuaria mención Vitivinícola.",
    hue: 60,
    icono: "clipboard",
    temario: [
      {
        titulo:
          "Dominio 8.1 · Sustentabilidad ambiental en la especialidad de Agropecuaria mención Vitivinícola",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo:
          "Dominio 8.2 · Disposición al trabajo en la especialidad Agropecuaria mención Vitivinícola",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 8.3 · Uso de Tecnologías de la Información y la Comunicación-TIC en la especialidad Agropecuaria mención Vitivinícola",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje en la especialidad.",
    hue: 320,
    icono: "graduation",
    temario: [
      {
        titulo:
          "Dominio 9.1 · Currículum de EMTP en la especialidad de Agropecuaria mención Vitivinícola",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 9.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Agropecuaria mención Vitivinícola",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 9.3 · Evaluación para el aprendizaje EMTP en la especialidad de Agropecuaria mención Vitivinícola",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Agropecuaria mención Pecuaria (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["agropecuaria-pecuaria-tp"] = [
  {
    id: "suelos-praderas",
    nombre: "Suelos, riego y manejo de praderas",
    corto: "Suelos y praderas",
    descripcion:
      "Diagnóstico y preparación de suelos, requerimientos hídricos, técnicas de riego y drenaje, y manejo de praderas y maquinaria agrícola.",
    hue: 30,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 1.1 · Diagnósticos y usos de suelo",
        items: [
          "Interpretar resultados de análisis de suelo para determinar el tipo de suelo, sus características y posibles usos productivos.",
          "Seleccionar el procedimiento adecuado de toma de muestras del suelo, para determinar sus características y posibles usos productivos.",
          "Identificar las distintas propiedades del suelo (físicas, químicas y biológicas) y sus características principales.",
          "Relacionar las propiedades del suelo (físicas, químicas y/o biológicas) con el efecto sobre el desarrollo y producción de cultivos y frutales.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Preparación de suelos para la producción de cultivos",
        items: [
          "Seleccionar el tipo de enmienda, abono o fertilizante y/o sus procedimientos y técnicas de aplicación, para preparar el suelo, considerando sus características y su uso productivo.",
          "Identificar los procedimientos y técnicas de aplicación de enmienda, abono o fertilizante en el suelo, de acuerdo con los requerimientos detectados.",
          "Seleccionar prácticas de conservación o de mejoramiento de la calidad del suelo a utilizar durante la preparación de suelos, según condiciones edafoclimáticas.",
          "Seleccionar el tipo de maquinaria a utilizar para la preparación del suelo, de acuerdo con el procedimiento a realizar (ej. arado, rastra, subsolador, etc.).",
          "Reconocer las consecuencias que tienen las distintas configuraciones de terreno en el establecimiento de especies vegetales (suelo plano, camellones, curvas de nivel, terrazas) sobre la conservación del recurso suelo.",
        ],
      },
      {
        titulo: "Dominio 2.1 · Requerimientos hídricos",
        items: [
          "Determinar requerimientos hídricos de un cultivo, considerando características edafoclimáticas.",
          "Identificar instrumentos, técnicas y procedimientos para medir los requerimientos hídricos de la especie vegetal (bandejas de evapotranspiración, tensiómetro, entre otros).",
        ],
      },
      {
        titulo: "Dominio 2.2 · Técnicas de riego y drenaje",
        items: [
          "Identificar las condicionantes que justifican la elección de un determinado tipo de riego (gravitacional o tecnificado).",
          "Reconocer los procedimientos y técnicas para efectuar riego gravitacional o riego tecnificado, de acuerdo con los requerimientos de la especie vegetal.",
          "Identificar características del terreno que justifican la implementación de obras de drenaje.",
          "Determinar frecuencias de riego de acuerdo con las características edafoclimáticas y especies a cultivar.",
        ],
      },
      {
        titulo: "Dominio 9.1 · Características generales y usos de maquinarias y equipos agrícolas",
        items: [
          "Identificar atributos nutricionales de especies forrajeras, productividad de acuerdo con especie y sistema de producción animal.",
          "Seleccionar el uso que se le puede dar a una pradera forrajera según el tipo de suelo, tipo de pradera (natural, natural mejorada, y siembra directa), especies forrajeras disponibles, manejo de estiércol, la especie a alimentar u otros factores relevantes.",
          "Identificar condiciones de conservación de un tipo de forraje determinado, según especie, condiciones óptimas, características organolépticas u otros factores.",
          "Reconocer aspectos de interés productivo y elección de un método de conservación de forraje en un contexto determinado.",
        ],
      },
    ],
  },
  {
    id: "cultivo-fitosanitario",
    nombre: "Reproducción vegetal y control fitosanitario",
    corto: "Cultivos",
    descripcion:
      "Reproducción de especies vegetales y control de enfermedades, plagas y malezas en los cultivos.",
    hue: 150,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 3.1 · Procedimientos y técnicas de reproducción",
        items: [
          "Seleccionar el material y/o técnica de reproducción, considerando la especie vegetal, variedad, las condiciones edafoclimáticas y los objetivos de producción.",
          "Distinguir las condiciones y/o manejos que debe cumplir el material vegetal para su recolección, propagación y/o almacenaje, según técnica a utilizar, el tipo de especie y uso productivo.",
          "Identificar las características que deben tener los sustratos y contenedores para la propagación de especies vegetales, según técnicas utilizadas.",
          "Seleccionar los procedimientos señalados por la normativa vigente (por ejemplo, SAG) a aplicar en el proceso de reproducción vegetal.",
        ],
      },
      {
        titulo: "Dominio 4.1 · Enfermedades, plagas y malezas",
        items: [
          "Relacionar síntomas, signos o daños en las especies vegetales con una determinada enfermedad, plaga y/o agente causal.",
          "Reconocer los principales grupos de malezas que afectan a los cultivos o frutales (ej. anuales, bianuales, perennes, herbáceas, leñosas) y sus formas de reproducción.",
        ],
      },
      {
        titulo:
          "Dominio 4.2 · Control y tratamiento de plagas, enfermedades y malezas en los cultivos de especies vegetales",
        items: [
          "Identificar estrategias de prevención de enfermedades de especies vegetales, según causas posibles, ciclo de la enfermedad y objetivo productivo.",
          "Seleccionar el manejo de una plaga o enfermedad en especies vegetales, considerando su ciclo de vida (de la especie vegetal y del agente causal) y el nivel de daño económico para la producción (evitar, excluir, erradicar, proteger, MIP, entre otros).",
          "Seleccionar métodos de control (ej. mecánico, químico), tipo de herbicidas (sistémicos, de contacto, suelo activo, presiembra, preemergencia, postemergencia, etc.) y equipos utilizados en el control de malezas.",
          "DOMINIO 5: ASPECTOS BÁSICOS DE MANEJO Y ALIMENTACIÓN ANIMAL",
          "5.1. Manejos ganaderos",
          "Seleccionar técnicas de contención o sujeción de acuerdo con la especie y al manejo a realizar.",
          "Identificar métodos de marcaje animal de acuerdo con la especie e interés productivo.",
          "Reconocer tipos de arreo, carga y traslado animal de acuerdo con especie y sistema de producción animal.",
          "5.2. Nutrición y alimentación",
          "Identificar aspectos relevantes de la anatomía y fisiología digestiva de acuerdo con la especie (rumiantes, no rumiantes y aves) y su objetivo de producción.",
          "Identificar el cálculo para la formulación de raciones de acuerdo con requerimientos proteicos y/o energéticos con base en insumos disponibles.",
          "Reconocer el manejo de control y evolución del peso en especies animales de interés productivo.",
        ],
      },
    ],
  },
  {
    id: "zootecnia",
    nombre: "Zootecnia",
    corto: "Zootecnia",
    descripcion: "Manejos productivos de animales de granja y sanidad animal general.",
    hue: 20,
    icono: "truck",
    temario: [
      {
        titulo: "Dominio 6.1 · Manejos productivos de animales de granja",
        items: [
          "Identificar aspectos de interés productivo de la fisiología reproductiva y digestiva de animales de sistema intensivo confinado (aves y cerdos).",
          "Seleccionar manejos generales o específicos según la etapa, en el ciclo productivo de especies en sistema intensivo confinado (aves y cerdos).",
          "Inferir características de una producción de especies animales en sistema intensivo confinado con base en sus indicadores.",
          "Identificar manejos ambientales en planteles de sistemas intensivos confinados con base en una situación dada, de acuerdo con la normativa legal vigente.",
          "Identificar características de manejos de huevos de venta a granel (colecta, limpieza, categorización o almacenamiento), considerando el sistema de producción, características de aves ponedoras, ciclo productivo y condiciones ambientales. Identificar consecuencias de manejos mal ejecutados en planteles de sistemas intensivos confinados (aves y cerdos).",
          "Determinar acciones o procedimientos de manejos tradicionales y específicos de bovinos de carne con base en el sistema de producción, la etapa reproductiva y las características de los bovinos (condición corporal, calidad de patas, de pezuñas, entre otras).",
          "Identificar los fundamentos (técnicos, fisiológicos, ambientales y económicos) asociados a la producción de bovinos de carne en relación con su ciclo productivo, sistema de producción y características del bovino.",
          "Evaluar técnicamente el sistema productivo de bovinos en base a sus indicadores de producción y/o reproductivos, en un contexto dado.",
        ],
      },
      {
        titulo: "Dominio 6.2 · Sanidad animal general",
        items: [
          "Identificar procedimientos de administración de medicamentos y vacunas de acuerdo con la especie y el tipo de medicamento.",
          "Determinar selección de procedimientos de administración de medicamentos, con base en sus ventajas y desventajas.",
          "Seleccionar medidas de seguridad personal y/o higiene para administrar medicamentos, vacunas o control de vectores previniendo accidentes, zoonosis, enfermedades profesionales, entre otros.",
          "Determinar la implementación de procedimientos de bioseguridad a partir de fallas o posibles mejoras en la producción de animales.",
          "Seleccionar medidas de procedimientos de bioseguridad para evitar o disminuir la difusión de enfermedades en la producción animal de mayor interés zootécnico en el país (por ejemplo: enfermedades de notificación obligatorias al SAG y zoonosis más comunes).",
          "Identificar causas, manejos preventivos o curativos de patologías que afectan las patas de vacas lecheras.",
        ],
      },
    ],
  },
  {
    id: "produccion-leche",
    nombre: "Producción de leche",
    corto: "Leche",
    descripcion: "Sistemas de producción de leche en animales de granja.",
    hue: 200,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 7.1 · Sistemas de producción de leche",
        items: [
          "Identificar aspectos de la fisiología de los bovinos de leche relevantes para su ciclo productivo, considerando manejos tradicionales, como por ejemplo el reemplazo de hembras.",
          "Determinar la realización de manejos específicos de rumiantes de leche considerando la etapa, ciclo productivo, edad, características de alimentación, calidad de leche, sistema de producción y número de partos.",
          "Seleccionar tipos de salas de ordeña de acuerdo con los requerimientos del sistema productivo. Identificar procedimientos de ordeña (por ejemplo: higiene de la ubre y de equipos de ordeña, calibración de equipos, entre otros), resguardando el bienestar animal.",
          "Inferir información sobre las características de la producción de leche con base en indicadores de eficiencia en la producción de rumiantes de leche (litro de leche por vaca, relación concentrado/forraje, entre otros).",
          "Identificar los respectivos procedimientos de limpieza, productos utilizados y estándares recomendados, tanto en estanque acumulador como máquinas de ordeña.",
          "Identificar causas y principales síntomas de enfermedades metabólicas en rumiantes productores de leche, por ejemplo, acidosis, meteorismo, hipocalcemia, entre otros.",
          "Seleccionar manejos para el control de enfermedades infecciosas (incluyendo mastitis) y metabólicas en rumiantes de leche.",
          "Reconocer causas y manejos asociados a la prevención o control de mastitis clínica y subclínicas.",
          "Identificar procedimientos de aplicación del California Mastitis Test (CMT).",
          "Interpretar resultados de la aplicación del California Mastitis Test (CMT).",
        ],
      },
    ],
  },
  {
    id: "reproduccion-animal",
    nombre: "Reproducción animal",
    corto: "Reproducción",
    descripcion: "Reproducción de animales de granja.",
    hue: 320,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 8.1 · Reproducción de animales de granja",
        items: [
          "Identificar las funciones y particularidades de los ciclos sexuales, gestación y lactancia de hembras de las especies de mayor interés zootécnico en el país.",
          "Identificar los procedimientos de manejos reproductivos como capacidad reproductiva de semental, manejos del semen.",
          "Identificar acciones o procedimientos de manejo reproductivo (sincronización, detección de celos o programación de montas).",
          "Inferir características de una producción con base en indicadores de eficiencia reproductiva (lapso parto/preñez, lapso parto/celo, número de inseminaciones, índice de repetición, entre otros).",
          "Reconocer características y usos de las técnicas de inseminación artificial y transferencia de embriones.",
          "Identificar modificaciones que ocurren durante la preñez, el parto o el postparto en el sistema reproductor de las hembras bovinas, porcinas u ovinas.",
          "Identificar características y manejos de partos normales o distócicos, considerando la especie, tiempos y etapas del parto.",
          "Identificar acciones o procedimientos de manejos de madres y crías considerando exámenes físicos, retiro de placentas, extracción de calostro, control de enfermedades metabólicas, entre otros, de acuerdo con una situación dada.",
          "Identificar aspectos de interés productivo de la fisiología reproductiva de bovinos, ovinos y porcinos. Relacionar manejos productivos con los distintos estados del desarrollo de la gestación de bovinos, porcinos u ovinos.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de TIC en la especialidad de Agropecuaria mención Pecuaria.",
    hue: 60,
    icono: "clipboard",
    temario: [
      {
        titulo:
          "Dominio 10.1 · Sustentabilidad ambiental en la especialidad de Agropecuaria mención Pecuaria",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo:
          "Dominio 10.2 · Disposición al trabajo en la especialidad de Agropecuaria mención Pecuaria",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 10.3 · Uso de Tecnologías de la Información y la Comunicación-TIC en la especialidad de Agropecuaria mención Pecuaria",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje en la especialidad.",
    hue: 280,
    icono: "graduation",
    temario: [
      {
        titulo:
          "Dominio 11.1 · Currículum de EMTP en la especialidad de Agropecuaria mención Pecuaria",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza- aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 11.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Agropecuaria mención Pecuaria",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizajes de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y selecciona estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 11.3 · Evaluación para el aprendizaje EMTP en la especialidad de Agropecuaria mención Pecuaria",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Asistencia en Geología (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["asistencia-geologia-tp"] = [
  {
    id: "campamentos-exploracion",
    nombre: "Exploración minera e instalación de campamentos geológicos",
    corto: "Campamentos",
    descripcion:
      "Instalación y mantención de campamentos geológicos, equipos e instrumentos de exploración, y lectura de mapas geológicos y topográficos.",
    hue: 30,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 1.1 · Campamentos geológicos",
        items: [
          "Reconocer conceptos básicos asociados a geografía, clima, topografía y/o las características sociales que se relacionan a la instalación de campamentos.",
          "Identificar las disposiciones legales que regulan la instalación de un campamento geológico, asociadas a protección de medio ambiente, pueblos originarios.",
          "Interpretar las condiciones topográficas y geográficas de una zona representadas en planos o mapas para el diseño y/o instalación de un campamento.",
          "Determinar la ubicación del campamento considerando las características topográficas y geográficas de una zona, cumpliendo con las disposiciones de seguridad y legales si corresponde.",
          "Determinar el diseño y/o disposición del campamento y sus instalaciones, de acuerdo con las características del terreno, requerimientos u otras características relevantes.",
          "Reconocer los factores de riesgo que es necesario considerar para la habilitación de un campamento geológico.",
          "Reconocer condiciones de peligro o riesgo que pueden afectar al personal de un campamento, dadas las características de sus instalaciones (distribución de espacios, disposición de materiales u otras características relevantes).",
          "Identificar procedimientos, requisitos o condiciones para la habilitación de un campamento geológico, de acuerdo con disposiciones de seguridad, sanitarias, medio ambientales, entre otras, establecidas por la normativa vigente.",
          "Identificar los procedimientos legales para la obtención de permisos, notificaciones u otra acción necesaria para la instalación de campamentos geológicos.",
          "Seleccionar requerimientos y/o características de un campamento, como recursos, equipamiento, medios de transporte requeridos u otros, de acuerdo con las condiciones y/o objetivo del proyecto (ubicación, personal, labores a realizar u otros).",
        ],
      },
      {
        titulo: "Dominio 1.2 · Equipos e instrumentos de exploración",
        items: [
          "Identificar equipos, herramientas e instrumentos utilizados en el proceso de exploración geológica.",
          "Identificar los procedimientos de trabajo de los principales equipos, herramientas e instrumentos utilizados para la exploración geológica.",
          "Seleccionar los equipos, herramientas e instrumentos necesarios para realizar el proceso de exploración, según lo requerido en cada proyecto.",
          "Reconocer los índices operacionales asociados a los equipos, herramientas e instrumentos utilizados en el proceso de exploración geológica.",
          "Evaluar los requerimientos de mantención de los equipos, herramientas e instrumentos utilizados en el proceso de exploración geológica, de acuerdo con índices operacionales, factores humanos, de la operación, entre otros.",
          "Identificar procedimientos para el transporte, instalación y operación de equipos utilizados en campañas de exploración (por ejemplo, equipos geofísicos, generadores y de comunicación, entre otros).",
        ],
      },
      {
        titulo: "Dominio 1.3 · Mapas geológicos y topográficos",
        items: [
          "Identificar los procedimientos a realizar en el levantamiento de datos para la elaboración de mapas geológicos.",
          "Identificar los conceptos asociados a la elaboración e interpretación de un mapa geológico.",
          "Aplicar la información obtenida de levantamientos en terreno (como imágenes, descripciones u otras) y/o la interpretación de planos topográficos y mapas geológicos para orientar la toma de decisiones, según lo requerido en cada proyecto.",
          "Identificar errores y/o soluciones en la representación realizada en planos y/o mapas geológicos o topográficos.",
          "Analizar información obtenida de levantamientos en terreno (descripciones, imágenes, mediciones u otras) para su representación en planos y mapas.",
        ],
      },
    ],
  },
  {
    id: "sondajes-rocas",
    nombre: "Sondajes y clasificación de rocas y minerales",
    corto: "Sondajes",
    descripcion:
      "Clasificación de rocas y minerales, y equipamiento utilizado en sondajes geológicos.",
    hue: 210,
    icono: "wrench",
    temario: [
      {
        titulo: "Dominio 2.1 · Clasificación de rocas y minerales",
        items: [
          "Identificar los conceptos, modelos o fenómenos básicos asociados a la formación de rocas y minerales.",
          "Identificar las principales características diagnósticas (físicas y químicas) de los minerales, tales como color, hábito, dureza, brillo, exfoliación, entre otras.",
          "Distinguir los procesos mecánicos de ruptura de distintos tipos de rocas.",
          "Clasificar distintas muestras geológicas según sus características diagnósticas (físicas, químicas u otras de relevancia).",
          "Identificar criterios o procedimientos para determinar el porcentaje de minerales de una roca.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Equipamientos para sondajes",
        items: [
          "Reconocer distintos tipos de mallas de sondajes.",
          "Seleccionar la malla de sondaje más idónea, según el lugar que se sondeará, las características litológicas del lugar, entre otras.",
          "Identificar los equipos, herramientas e instrumentos necesarios para realizar sondajes con recuperación de detritus y de testigos, y sus principales características, partes, entre otras.",
          "Interpretar información técnica (parámetros de funcionamiento, esquemas o diagramas, ficha técnica, u otra) de equipos, herramientas e instrumentos necesarios para realizar sondajes.",
          "Identificar los procedimientos de operación de equipos utilizados en los sondajes con recuperación de detritus y/o de testigos.",
          "Determinar índices operacionales asociados a los equipos utilizados para el proceso de sondaje, evaluando los requerimientos de mantención.",
          "Identificar los procesos asociados a la ejecución del sondaje, considerando el tipo de perforación, la longitud del sondaje, las tasas de avance establecidas en el informe geológico, según el objetivo de la exploración.",
          "Seleccionar equipos de sondaje según los estudios geológicos que posee el macizo rocoso.",
          "Analizar las condiciones del terreno y de los equipos, para evitar riesgos de accidentes en la ejecución del sondaje.",
          "Identificar consideraciones legales para tener en cuenta en la ejecución de procedimientos de sondaje, por ejemplo, de prevención de riesgos, medio ambientales, sociales u otras.",
        ],
      },
    ],
  },
  {
    id: "muestreo-registros",
    nombre: "Muestreo y registros geológicos",
    corto: "Muestreo",
    descripcion:
      "Técnicas, herramientas e instrumentos de muestreo geológico, y registro y transferencia de información geológica.",
    hue: 150,
    icono: "clipboard",
    temario: [
      {
        titulo: "Dominio 3.1 · Técnicas de muestreo geológico",
        items: [
          "Identificar los conceptos, modelos o fenómenos básicos sobre muestreo de rocas y acuíferos.",
          "Identificar las distintas técnicas de muestreo de rocas y acuíferos, de acuerdo con su propósito, procedimientos, herramienta u otras características relevantes.",
          "Determinar los procedimientos y técnicas de muestreo, según las condiciones del área a muestrear, requerimientos u otras características relevantes a considerar.",
          "Identificar riesgos, procedimientos y/o normas de seguridad aplicables a los procedimientos y técnicas de muestreo geológico.",
          "Identificar efectos en los resultados de muestreos, producidos por errores o fallas en los procedimientos, técnicas y manipulaciones en el muestreo geológico.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Herramientas, equipos e instrumentos de muestreo geológicos",
        items: [
          "Seleccionar los instrumentos, herramientas y/o equipos de muestreo de acuerdo con la operación a realizar, su objetivo, áreas de muestreo, entre otros.",
          "Identificar los procedimientos, tareas a realizar o criterios para acondicionar una zona de muestreo, de acuerdo con las características del terreno, objetivos u otras características relevantes a considerar.",
          "Identificar procedimientos de trabajo de los equipos, herramientas e instrumentos utilizados en el muestreo geológico.",
          "Identificar errores en los procedimientos, técnicas y manipulaciones en el muestreo geológico.",
        ],
      },
      {
        titulo: "Dominio 3.3 · Registro y transferencia de información geológica",
        items: [
          "Identificar los procedimientos para el etiquetado y almacenaje de las muestras, considerando protocolos y códigos del muestreo.",
          "Identificar muestras geológicas representativas útiles para diferentes propósitos (reconocer fallas, mineralización, de resistencia u otras), mediante imágenes, representaciones o descripciones.",
          "Aplicar criterios para organizar información extraída de muestras y testigos de acuerdo con los requerimientos del informe geológico.",
          "Identificar funcionalidad de equipos y/o aplicaciones utilizadas en labores de registro de información en campañas de exploración geológica.",
          "Identificar procedimientos, características o criterios para la obtención de información sobre muestras geológicas.",
          "Identificar procedimientos y/o criterios para el manejo de información obtenida de muestras geológicas.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de TIC en la especialidad de Asistencia en Geología.",
    hue: 60,
    icono: "shield",
    temario: [
      {
        titulo:
          "Dominio 4.1 · Sustentabilidad ambiental en la especialidad de Asistencia en Geología",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Disposición al trabajo en la especialidad de Asistencia en Geología",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 4.3 · Uso de Tecnologías de la Información y la Comunicación-TIC en la especialidad de Asistencia en Geología",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum",
    corto: "Enseñanza",
    descripcion:
      "Currículum de EMTP, estrategias de enseñanza-aprendizaje y evaluación en la especialidad de Asistencia en Geología.",
    hue: 280,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 5.1 · Currículum de EMTP en la especialidad de Asistencia en Geología",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 5.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Asistencia en Geología",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 5.3 · Evaluación para el aprendizaje EMTP en la especialidad de Asistencia en Geología",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Atención de Enfermería (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["atencion-enfermeria-tp"] = [
  {
    id: "cuidados-basicos",
    nombre: "Cuidados básicos de enfermería",
    corto: "Cuidados básicos",
    descripcion:
      "Conceptos y modelos de la disciplina, derechos y deberes del paciente, y técnicas básicas de enfermería.",
    hue: 30,
    icono: "clipboard",
    temario: [
      {
        titulo: "Dominio 1.1 · Conceptos y modelos de la disciplina",
        items: [
          "Identificar los conceptos de salud y enfermedad según la OMS, en contextos de desempeño de la especialidad.",
          "Relacionar los conceptos de entorno, persona y salud, según principales modelos de atención en enfermería en el contexto de cuidado en un paciente.",
          "Explicar la función de promoción de salud y prevención de enfermedades que cumple un técnico en enfermería en distintos contextos y niveles de atención.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Derechos y deberes del paciente",
        items: [
          "Identificar situaciones y grupos objetivos con derecho de atención preferente o pertinencia cultural, en distintos contextos de la disciplina (Ley 20584).",
          "Reconocer las características del ejercicio de la autonomía de las personas en su atención de salud, el derecho a la información y la reserva de la ficha clínica.",
          "Identificar la información relevante para el registro de la atención en la ficha clínica, en distintos contextos de la disciplina y según el rol del técnico en enfermería.",
        ],
      },
      {
        titulo: "Dominio 1.3 · Técnicas básicas de enfermería",
        items: [
          "Reconocer los procedimientos y técnicas de diagnóstico de necesidades alteradas, acorde con el rol del técnico de enfermería.",
          "Reconocer los procedimientos y técnicas de satisfacción de necesidades alteradas, de acuerdo con el rol del técnico de enfermería.",
          "Identificar el rol del técnico en enfermería en la asistencia a la realización de procedimientos por otros miembros del equipo de salud, de acuerdo con el contexto de atención del paciente.",
        ],
      },
    ],
  },
  {
    id: "parametros-salud",
    nombre: "Medición y control de parámetros de salud",
    corto: "Parámetros vitales",
    descripcion: "Anatomía y fisiología del cuerpo humano, y medición de parámetros vitales.",
    hue: 210,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 2.1 · Anatomía y fisiología del cuerpo humano",
        items: [
          "Identificar aspectos básicos de la estructura (anatomía) y función (fisiología) de los sistemas que componen el cuerpo humano (digestivo, circulatorio, respiratorio, etc.).",
          "Relacionar la alteración de parámetros vitales con la fisiología del paciente y los cuidados de enfermería que requiere.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Parámetros vitales",
        items: [
          "Identificar los procedimientos para el control de signos vitales (presión arterial, frecuencia cardiaca y temperatura corporal, entre otros).",
          "Identificar insumos y procedimientos para la medición antropométrica del usuario.",
          "Explicar los parámetros vitales (frecuencia cardiaca, frecuencia respiratoria, temperatura corporal, presión arterial, entre otros) asociados a los cuidados de enfermería.",
        ],
      },
    ],
  },
  {
    id: "higiene-bioseguridad",
    nombre: "Higiene y normas de bioseguridad",
    corto: "Bioseguridad",
    descripcion: "Normas de bioseguridad e infecciones asociadas a la atención de salud.",
    hue: 150,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 3.1 · Bioseguridad",
        items: [
          "Identificar procedimientos para la mantención del aseo e higiene de los recintos de salud, según normativa vigente.",
          "Reconocer las precauciones estándares (lavado de manos clínico, uso de elementos de protección personal) para la protección del paciente y personal de salud.",
          "Identificar los elementos y procedimientos para el manejo, segregación y eliminación de residuos de establecimientos de atención de salud (REAS), según la normativa vigente.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Infecciones asociadas a la atención de salud",
        items: [
          "Reconocer el manejo de IAAS, según Norma 124 (MINSAL).",
          "Reconocer procedimientos para la preparación y el manejo del instrumental, de acuerdo con las normas de asepsia y antisepsia.",
          "Identificar la alteración en el estado del paciente que indica infecciones asociadas a su condición de salud.",
        ],
      },
    ],
  },
  {
    id: "atencion-enfermeria",
    nombre: "Atención de enfermería",
    corto: "Atención",
    descripcion:
      "Primeros auxilios y atención de urgencias, técnicas de enfermería y preparación del entorno clínico.",
    hue: 0,
    icono: "wrench",
    temario: [
      {
        titulo: "Dominio 4.1 · Primeros auxilios y atención de urgencias",
        items: [
          "Identificar los procedimientos para la evaluación inicial del trauma A, B, C, D, E según normas vigentes.",
          "Seleccionar técnicas de primeros auxilios ante heridas, hemorragias o quemaduras.",
          "Seleccionar técnicas de primeros auxilios ante lesiones musculoesqueléticas (incluye inmovilización).",
          "Identificar el procedimiento de RCP básico en distintos contextos y etapas del ciclo vital.",
          "Reconocer técnicas de O.V.A.C.E. en recién nacidos, niños y adultos.",
          "Identificar signos y síntomas de alteración en la salud de pacientes hospitalizados en estado crítico o sometidos a procedimientos invasivos.",
          "Seleccionar la acción pertinente al rol del técnico de enfermería ante la detección de alteración en el estado de salud de un paciente hospitalizado o sometido a procedimientos invasivos.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Técnicas de enfermería",
        items: [
          "Identificar las técnicas, vías y cuidados asociados a la administración de medicamentos en distintos contextos de la disciplina, según el rol del técnico en enfermería.",
          "Identificar los objetivos y procedimientos establecidos en el plan nacional de inmunización.",
          "Seleccionar los procedimientos para realizar curaciones, considerando las características del paciente y el contexto de desempeño de la disciplina.",
        ],
      },
      {
        titulo: "Dominio 4.3 · Preparación del entorno clínico",
        items: [
          "Reconocer los procedimientos para instalar unidades de paciente con los equipos y materiales requeridos para la hospitalización, según la patología diagnosticada o las indicaciones médicas.",
          "Seleccionar los insumos, materiales y equipos necesarios para realizar la atención de enfermería indicada.",
          "Reconocer procedimientos para el inventario y almacenamiento de insumos y equipos necesarios para la atención de salud.",
        ],
      },
    ],
  },
  {
    id: "adulto-mayor",
    nombre: "Adulto mayor",
    corto: "Adulto mayor",
    descripcion:
      "Necesidades psicosociales y fisiológicas del adulto mayor, y prevención de riesgos y primeros auxilios.",
    hue: 260,
    icono: "users",
    temario: [
      {
        titulo: "Dominio 5.1 · Necesidades psicosociales",
        items: [
          "Identificar las principales características del proceso de envejecimiento, en sus ámbitos psicológicos, sociales, biológicos y/o familiares.",
          "Seleccionar acciones con el fin de apoyar y mantener las capacidades físicas, sociales o psicológicas de un adulto mayor, según la situación y contexto de cuidado.",
          "Reconocer información relevante sobre los beneficios de recursos comunitarios (cajas de compensación, municipios, programas SERNATUR, etc.) con el fin de comunicarlos al adulto mayor y fomentar su participación.",
          "Identificar signos que dan cuenta de necesidades no cubiertas en el adulto mayor, en distintos contextos.",
          "Reconocer las medidas de seguridad para realizar actividades recreativas o de desarrollo integral del adulto mayor, en distintos contextos.",
          "Identificar signos que dan cuenta de la tolerancia del adulto mayor a la realización de actividades recreativas o de desarrollo integral, en distintos contextos.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Necesidades fisiológicas",
        items: [
          "Seleccionar los ingredientes, implementos, materiales y procedimientos para la preparación de alimentos del adulto mayor, siguiendo normas sanitarias básicas.",
          "Identificar los procedimientos para la administración de alimentos al adulto mayor, por vía tradicional o especial.",
          "Identificar los procedimientos para realizar el aseo bucal del adulto mayor, en distintos contextos.",
          "Identificar alteraciones de salud que perjudiquen la higiene y confort del adulto mayor (movilidad, daño cutáneo, visión, entre otros).",
          "Reconocer signos que reflejan el nivel de autovalencia y funcionalidad de un adulto mayor.",
          "Identificar técnicas y procedimientos para la higiene y confort del adulto mayor, resguardando su privacidad, siguiendo normas de asepsia y antisepsia, en distintos contextos de la especialidad.",
        ],
      },
      {
        titulo: "Dominio 5.3 · Prevención de riesgos y primeros auxilios en adulto mayor",
        items: [
          "Identificar procedimientos para mantener estable a un adulto mayor en caso de emergencia, según rol del técnico en enfermería.",
          "Seleccionar acciones para asistir y colaborar con otros profesionales de la salud en la atención del adulto mayor, según el rol del técnico en enfermería.",
          "Identificar riesgos para la salud, higiene o confort del adulto mayor en distintos contextos.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de TIC en la especialidad de Atención de Enfermería.",
    hue: 60,
    icono: "briefcase",
    temario: [
      {
        titulo:
          "Dominio 6.1 · Sustentabilidad ambiental en la especialidad de Atención de Enfermería",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 6.2 · Disposición al trabajo en la especialidad de Atención de Enfermería",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 6.3 · Uso de tecnologías de la Información y Comunicación-TIC en la especialidad de Atención de Enfermería",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum",
    corto: "Enseñanza",
    descripcion:
      "Currículum de EMTP, estrategias de enseñanza-aprendizaje y evaluación en la especialidad de Atención de Enfermería.",
    hue: 280,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 7.1 · Currículum de EMTP en la especialidad de Atención de Enfermería",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 7.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Atención de Enfermería",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 7.3 · Evaluación para el aprendizaje EMTP en la especialidad de Atención de enfermería",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Metalurgia Extractiva (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["metalurgia-extractiva-tp"] = [
  {
    id: "conminucion",
    nombre: "Conminución",
    corto: "Conminución",
    descripcion:
      "Chancado y molienda de minerales: equipos, parámetros de operación y reducción de tamaño de partícula.",
    hue: 25,
    icono: "wrench",
    temario: [
      {
        titulo: "Dominio 1.1 · Chancado",
        items: [
          "Aplicar los postulados de conminución según Rittinger, Bond, Kick, de acuerdo con los requerimientos del proceso.",
          "Clasificar las etapas de chancado primaria, secundaria y terciaria de acuerdo con características del proceso.",
          "Identificar los equipos necesarios para el chancado de minerales.",
          "Reconocer la normativa legal, de seguridad y medioambiental vigente para procesos de chancado.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Molienda",
        items: [
          "Aplicar los fundamentos asociados a la caracterización, tamaño de partículas y modelos de distribución.",
          "Aplicar los fundamentos de fragmentación de partículas, mecanismos, leyes de conminución y cinética de molienda.",
          "Identificar los tipos de molienda y los usos para los cuales está definido cada tipo.",
          "Reconocer los equipos principales y complementarios de molienda.",
          "Aplicar las normativas legales, de seguridad y medioambientales asociadas a los procesos de molienda.",
        ],
      },
    ],
  },
  {
    id: "procesamiento-oxidos",
    nombre: "Procesamiento de óxidos de cobre",
    corto: "Óxidos de cobre",
    descripcion:
      "Lixiviación de minerales solubles de cobre, extracción por solvente y electro-obtención.",
    hue: 200,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 2.1 · Lixiviación de minerales solubles de cobre",
        items: [
          "Reconocer métodos de lixiviación apropiados de acuerdo con las características del mineral procesado.",
          "Seleccionar técnicas para la preparación de minerales para procesos de lixiviación.",
          "Aplicar la normativa legal y medioambiental asociada al proceso de lixiviación.",
          "Aplicar los parámetros básicos metalúrgicos de recuperación mediante balance de masa.",
          "Identificar reacciones químicas en el proceso de lixiviación de mineral oxidado.",
          "Identificar técnicas de adición de reactivos para tratamiento de minerales oxidados.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Tratamiento de extracción por solvente",
        items: [
          "Relacionar la separación de fases según los productos a obtener.",
          "Identificar técnicas de preparación de reactivos para extracción por solvente.",
          "Reconocer fases de los equipos de extracción por solventes (S-X).",
        ],
      },
      {
        titulo: "Dominio 2.3 · Tratamiento de electro-obtención",
        items: [
          "Identificar las celdas de electro obtención (E-W) y sus componentes.",
          "Identificar los fenómenos físicos y químicos que intervienen en el proceso de electro obtención (E-W).",
          "Aplicar la normativa legal, ambiental y de seguridad relativa a los procesos de electro obtención.",
          "Determinar la relación de distancia entre ánodo y cátodo.",
          "Reconocer técnicas de aplicación de la energía eléctrica para iniciar el proceso de manejo de celdas electrolíticas.",
          "Aplicar las técnicas de cosecha, lavado y/o análisis de calidad de cátodos (limpieza y protección de productos).",
        ],
      },
    ],
  },
  {
    id: "procesamiento-sulfuros",
    nombre: "Procesamiento de sulfuros de cobre",
    corto: "Sulfuros de cobre",
    descripcion:
      "Principios de flotación de minerales, reactivos y etapas del proceso de flotación.",
    hue: 280,
    icono: "triangle",
    temario: [
      {
        titulo: "Dominio 3.1 · Principio de flotación de minerales",
        items: [
          "Identificar los fundamentos de flotación de minerales.",
          "Identificar los procesos metalúrgicos en el tratamiento de minerales sulfurados.",
          "Seleccionar los equipos para filtración y secado de concentrados.",
          "Aplicar técnicas para la obtención del concentrado seco.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Reactivos y etapas de flotación",
        items: [
          "Identificar los reactivos de flotación según tratamiento mineralógico.",
          "Clasificar los reactivos de flotación según objetivos de la etapa de flotación.",
        ],
      },
    ],
  },
  {
    id: "fundicion-refineria",
    nombre: "Procesos de fundición y refinería",
    corto: "Fundición y refinería",
    descripcion: "Fusión y conversión de concentrados, y procesos de refinación del cobre.",
    hue: 15,
    icono: "chart",
    temario: [
      {
        titulo: "Dominio 4.1 · Fusión y conversión",
        items: [
          "Distinguir las características de los procesos extractivos a alta temperatura (tasas de reacción, equilibrio de reacción, sulfuros metálicos como combustibles, entre otras).",
          "Identificar los principios de balance de masa y calor y sus reglas generales; Ley de conservación de la materia y Ley de conservación de energía.",
          "Reconocer normativa legal y medioambiental aplicada a los procesos pirometalúrgicos.",
          "Distinguir procesos químicos de materias primas y productos obtenidos en tratamiento pirometalúrgico.",
          "Reconocer equipos y diagramas de flujo de equipos de fusión y conversión.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Refinación",
        items: [
          "Identificar los fundamentos del proceso de refinación a fuego (RAF).",
          "Reconocer equipos básicos utilizados en refinación.",
          "Distinguir procesos químicos de fusión y conversión para el tratamiento de escoria, según producto obtenido para posterior refinación.",
          "Identificar valores del control de calidad, de productos finales, ánodos y escorias.",
        ],
      },
    ],
  },
  {
    id: "operacion-laboratorio",
    nombre: "Operación de laboratorio",
    corto: "Laboratorio",
    descripcion:
      "Manejo de muestras, análisis químico y control de inventario en el laboratorio metalúrgico.",
    hue: 160,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 5.1 · Manejo de muestras",
        items: [
          "Distinguir procedimientos de muestreo aplicados en procesos metalúrgicos para la obtención de muestras de productos intermedios y finales.",
          "Seleccionar los protocolos de muestreo y rotulado de acuerdo con requerimientos y normativa vigente.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Ejecución de análisis químico de muestras",
        items: [
          "Aplicar pruebas de caracterización a un tipo de muestra, tales como: humedad en minerales, gravedad específica, pH, densidad de pulpas y análisis granulométricos.",
          "Interpretar los parámetros involucrados en el proceso de flotación a nivel de laboratorio.",
          "Interpretar los parámetros involucrados en el proceso de lixiviación a nivel de laboratorio.",
        ],
      },
      {
        titulo: "Dominio 5.3 · Control de inventario",
        items: [
          "Aplicar el control de inventarios y pérdidas de materiales, insumos y sustancias utilizados, de acuerdo con requerimientos.",
          "Identificar procedimientos para manejar pasivos ambientales de procesos metalúrgicos.",
          "Aplicar procedimientos de manejo y almacenamiento de sustancias peligrosas de acuerdo con normativa legal vigente.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas de la especialidad",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de tecnologías de la información y comunicación aplicadas al contexto laboral de Metalurgia Extractiva.",
    hue: 80,
    icono: "shield",
    temario: [
      {
        titulo:
          "Dominio 6.1 · Sustentabilidad ambiental en la especialidad de Metalurgia Extractiva",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 6.2 · Disposición al trabajo en la especialidad de Metalurgia Extractiva",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 6.3 · Uso de Tecnologías de la Información y la Comunicación-TIC en la especialidad de Metalurgia Extractiva",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Currículum, enseñanza y evaluación EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de EMTP, estrategias de enseñanza-aprendizaje y evaluación en la especialidad de Metalurgia Extractiva.",
    hue: 310,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 7.1 · Currículum de EMTP en la especialidad de Metalurgia Extractiva",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 7.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Metalurgia Extractiva",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 7.3 · Evaluación para el aprendizaje EMTP en la especialidad de Metalurgia Extractiva",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

/** Ejes de Refrigeración y Climatización (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["refrigeracion-climatizacion-tp"] = [
  {
    id: "nociones-generales",
    nombre: "Nociones generales en sistemas de climatización y refrigeración",
    corto: "Nociones generales",
    descripcion:
      "Conceptos y principios básicos de los sistemas de climatización y refrigeración, y su estructura básica de equipos.",
    hue: 200,
    icono: "compass",
    temario: [
      {
        titulo:
          "Dominio 1.1 · Conceptos y principios básicos asociados a sistemas de climatización y refrigeración",
        items: [
          "Inferir la aplicación de conceptos o principios físicos o químicos asociados al intercambio de calor, incluidos los asociados a la humedad del aire, que permiten explicar el funcionamiento de sistemas de refrigeración y climatización.",
          "Explicar conceptos o principios físicos aplicados al intercambio de calor en sistemas de refrigeración y climatización (por ejemplo, formas de transferencia, cambio de estado, calor, temperatura).",
          "Explicar características, conceptos o principios asociados a la humedad del aire aplicado a diferentes situaciones, relevantes para la climatización y/o refrigeración.",
          "Inferir la aplicación de conceptos o principios físicos o químicos asociados al intercambio de calor de los fluidos utilizados en sistemas de refrigeración y climatización.",
          "Identificar conceptos físicos aplicados a la circulación de fluidos en sistemas de ventilación (por ejemplo, presión, velocidad del fluido).",
          "Reconocer la aplicación de fenómenos físicos asociados a la circulación de fluidos en sistemas de ventilación.",
          "Explicar conceptos físicos aplicados a la circulación de fluidos en sistemas de ventilación (por ejemplo, presión, velocidad del fluido).",
          "Inferir la aplicación de fenómenos físicos asociados a la circulación de fluidos en sistemas de ventilación.",
        ],
      },
      {
        titulo:
          "Dominio 1.2 · Estructura básica de sistemas y equipos de climatización y refrigeración",
        items: [
          "Identificar las partes de un sistema de climatización y refrigeración que operan junto al equipo por compresión de vapor (filtros, sistemas de control, entre otras) por su función u otra característica relevante.",
          "Identificar partes que componen a los sistemas térmicos por compresión de vapor, con base en su forma, función u otra característica técnica relevante.",
          "Identificar diferentes clasificaciones y/o tipos de elementos (por ejemplo, tipo de compresores, evaporadores, etc.) en equipos con ciclo frigorífico, por sus características (por ejemplo, funcionamiento, forma, etc.).",
          "Identificar las partes que componen a los sistemas de ventilación, con base en su forma, función u otra característica técnica relevante.",
          "Reconocer los diferentes tipos de ventiladores usados en sistemas de ventilación, con base en su forma, función u otra característica técnica relevante.",
          "Identificar los elementos y/o diseños principales que componen la estructura básica de una instalación de calefacción central.",
          "Reconocer diferentes tipos de calderas usadas en instalaciones de calefacción central, por su forma de funcionar, tipo de combustible u otra característica técnica relevante.",
          "Reconocer las partes dentro de una instalación de calefacción central, por su forma, función u otra característica técnica relevante.",
        ],
      },
    ],
  },
  {
    id: "conocimientos-tecnicos",
    nombre: "Conocimientos técnicos en sistemas de climatización y refrigeración",
    corto: "Conocimientos técnicos",
    descripcion:
      "Armado y manejo de sistemas de climatización y refrigeración, además de medición y cubicación.",
    hue: 25,
    icono: "wrench",
    temario: [
      {
        titulo:
          "Dominio 2.1 · Conocimientos técnicos generales para el armado y manejo de sistemas en climatización y refrigeración",
        items: [
          "Interpretar información y/o indicaciones técnicas (eléctricas y/o electrónica), asociada a los sistemas de climatización y refrigeración, presentados en planos, diagramas u otros soportes.",
          "Interpretar información y/o indicaciones técnicas de tubos (piping), ductos o cañerías usadas en sistemas de refrigeración, climatización o ventilación, presentados en planos u otros soportes.",
          "Interpretar características técnicas de materiales de aislación utilizados en refrigeración o climatización, presentados en planos u otros soportes.",
          "Interpretar información y/o indicaciones técnicas sobre sistemas o equipos de refrigeración o climatización y/o sus componentes (incluidos equipos de ventilación).",
          "Interpretar información técnica que caracteriza a los fluidos refrigerantes.",
          "Reconocer simbología (incluida la de seguridad) usada en proyectos de refrigeración o climatización.",
          "Seleccionar métodos, técnicas y/o pasos de soldado blando o fuerte, considerando requerimientos técnicos.",
          "Seleccionar equipos, herramientas y/o materiales para el soldado, considerando requerimientos técnicos.",
          "Identificar propiedades de tipos de soldadura blanda o fuerte.",
          "Reconocer métodos, técnicas y/o pasos de seguridad para soldar.",
          "Identificar errores en el soldado según la forma de ejecución o resultado.",
          "Explicar métodos, técnicas y/o pasos de soldado blando o fuerte.",
          "Reconocer métodos, técnicas y/o pasos para la aislación de cañerías o ductos según las características, especificaciones y/o las orientaciones técnicas entregadas.",
          "Explicar decisiones, métodos, técnicas y/o pasos para el armado de ductos, tuberías o cañerías.",
          "Seleccionar materiales de aislación para una instalación, según su capacidad de aislación, resistencia a condiciones ambientales u otra característica técnica relevante.",
          "Reconocer tipos de uniones para conectar ductos o cañerías.",
          "Reconocer métodos, técnicas y/o pasos para la unión de cañerías plásticas (por ejemplo, termofusionadas o PVC).",
          "Seleccionar tipo de fijaciones según las características de la instalación de cañerías o ductos.",
          "Reconocer métodos, técnicas y/o pasos para la fijación, armado o unión de ductos, según el material a ocupar.",
          "Seleccionar herramientas usadas para la fijación, unión, armado o corte de cañerías o ductos.",
          "Identificar materiales y/o elementos de fijación de redes de cañerías o ductos según características técnicas de la fijación.",
          "Identificar métodos, técnicas y/o pasos para el corte, armado, escariado o limpieza de cañerías o ductos.",
          "Reconocer las indicaciones para recuperar refrigerantes, según la normativa vigente.",
          "Identificar las indicaciones para el almacenamiento de refrigerantes, según la normativa vigente.",
          "Reconocer las indicaciones para reciclar refrigerantes, según la normativa vigente.",
          "Identificar prácticas seguras en la manipulación de fluidos refrigerantes, según la normativa vigente.",
          "Reconocer las indicaciones para transportar refrigerantes, según la normativa vigente.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Medición y cubicación en climatización y refrigeración",
        items: [
          "Cubicar materiales requeridos según información entregada por el proyecto, considerando la NCh 353/2000.",
          "Identificar errores en cubicación de materiales considerando la NCh 353/2000.",
          "Transformar unidades de medidas entre diferentes sistemas de medida usadas en refrigeración o climatización.",
          "Reconocer unidades de medida usadas para caracterizar los sistemas de refrigeración, climatización o ventilación.",
          "Seleccionar instrumentos de medición según la unidad de medida que se requiere medir.",
        ],
      },
    ],
  },
  {
    id: "instalacion-puesta-marcha",
    nombre: "Instalación y puesta en marcha de sistemas",
    corto: "Instalación",
    descripcion: "Instalación y puesta en marcha de sistemas de climatización y refrigeración.",
    hue: 160,
    icono: "boxes",
    temario: [
      {
        titulo: "Dominio 3.1 · Instalación de sistemas de climatización y refrigeración",
        items: [
          "Determinar el lugar de instalación de componentes de un sistema de climatización o refrigeración, según las características, especificaciones y/o las orientaciones técnicas entregadas.",
          "Identificar métodos, técnicas, pasos o configuraciones para instalar componentes de un sistema de climatización o refrigeración de acuerdo con las características y/o especificaciones técnicas entregadas (incluidas las referidas en NCh 3241).",
          "Distinguir medidas de seguridad durante la instalación de sistemas y equipos de refrigeración y climatización.",
          "Distinguir medidas de seguridad durante la instalación de tuberías o ductos de refrigeración y climatización.",
          "Identificar características de seguridad en instalaciones con uso de refrigerantes según NCh 3241.",
          "Reconocer comprobaciones de inspección al sistema, partes o tuberías durante la instalación, puesta en marcha o inspección de sistemas de refrigeración o climatización.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Puesta en marcha de sistemas de climatización y refrigeración",
        items: [
          "Reconocer métodos, elementos y/o herramientas para identificar fugas en sistemas de climatización o refrigeración. Identificar métodos, técnicas y/o pasos de carga de refrigerantes según las características del sistema o partes, considerando las buenas prácticas declaradas en la NCh 3241.",
          "Reconocer métodos, técnicas y/o pasos de los ajustes asociados a la carga de fluido refrigerante durante la puesta en marcha de sistemas de refrigeración o climatización.",
          "Identificar medidas de seguridad durante la puesta en marcha de un sistema de climatización o refrigeración.",
        ],
      },
    ],
  },
  {
    id: "diagnostico-mantenimiento",
    nombre: "Diagnóstico, mantenimiento y reparación de sistemas",
    corto: "Mantenimiento",
    descripcion:
      "Diagnóstico de fallas, mantenimiento y reparación de sistemas de climatización y refrigeración.",
    hue: 15,
    icono: "chart",
    temario: [
      {
        titulo: "Dominio 4.1 · Diagnóstico de sistemas de climatización y refrigeración",
        items: [
          "Relacionar síntomas y/o causas probables, con fallas en un sistema de refrigeración o climatización (por ejemplo, en ductos, tuberías, conexiones, equipos de ventilación entre otras).",
          "Interpretar comportamiento y/o resultados de mediciones para diagnosticar fallas según características técnicas del sistema de refrigeración o climatización.",
          "Identificar métodos, técnicas y/o pasos para realizar diagnósticos en sistemas de refrigeración o climatización.",
          "Identificar soluciones para fallas detectadas en un sistema de refrigeración o climatización (por ejemplo, en ductos, tuberías, conexiones, equipos de ventilación, entre otras).",
        ],
      },
      {
        titulo:
          "Dominio 4.2 · Mantenimiento y reparación de sistemas de climatización y refrigeración",
        items: [
          "Reconocer métodos, técnicas y/o pasos para realizar mantenciones en sistemas de refrigeración o climatización (por ejemplo, en ductos, tuberías, conexiones o partes de equipos).",
          "Determinar métodos, técnicas y/o pasos para realizar reparaciones en sistemas de refrigeración o climatización.",
          "Seleccionar herramientas, elementos y/o materiales necesarios para la reparación o reconversión de sistemas de refrigeración o climatización, según la falla detectada.",
          "Identificar herramientas, elementos y/o materiales necesarios para realizar el mantenimiento preventivo de sistemas y/o equipos.",
          "Distinguir medidas de seguridad al momento de ejecutar métodos, técnicas y/o pasos de mantenimiento, reconversión o reparación de sistemas y/o equipos de climatización o refrigeración.",
          "Determinar métodos, técnicas y/o pasos para realizar la reconversión en sistemas de refrigeración o climatización, considerando las buenas prácticas declaradas en la NCh 3241.",
          "Reconocer métodos, técnicas y/o pasos para realizar la recuperación de refrigerante en sistemas de refrigeración o climatización (ductos, tuberías, conexiones o partes de equipos), considerando las buenas prácticas declaradas en la NCh 3241.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas de la especialidad",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de tecnologías de la información y comunicación en la especialidad de Refrigeración y Climatización.",
    hue: 80,
    icono: "shield",
    temario: [
      {
        titulo:
          "Dominio 5.1 · Sustentabilidad ambiental en la especialidad de Refrigeración y Climatización",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo:
          "Dominio 5.2 · Disposición al trabajo en la especialidad de Refrigeración y Climatización",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 5.3 · Uso de Tecnologías de la Información y la Comunicación-TIC en la especialidad de Refrigeración y Climatización",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Currículum, enseñanza y evaluación EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de EMTP, estrategias de enseñanza-aprendizaje y evaluación en la especialidad de Refrigeración y Climatización.",
    hue: 310,
    icono: "graduation",
    temario: [
      {
        titulo:
          "Dominio 6.1 · Currículum de EMTP en la especialidad de Refrigeración y Climatización",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza- aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 6.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Refrigeración y Climatización",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizajes de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 6.3 · Evaluación para el aprendizaje EMTP en la especialidad de Refrigeración y Climatización",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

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

AREAS_EBS["contabilidad-tp"] = [
  {
    id: "proceso-contable",
    nombre: "Proceso contable",
    corto: "Proceso contable",
    descripcion:
      "Plan de cuentas, registro de operaciones, tributación y administración contable de recursos humanos: desde el asiento hasta la declaración de impuestos.",
    hue: 250,
    icono: "calculator",
    temario: [
      {
        titulo: "Dominio 1.1 · Plan de cuentas",
        items: [
          "Aplicar la dinámica de la ecuación contable y el principio de partida doble en un plan de cuentas.",
          "Identificar cambios que se deben realizar a un plan de cuentas según las necesidades de la operación de la empresa.",
          "Identificar las orientaciones contenidas en un Manual de Cuentas, de acuerdo con orientaciones de las NIIF.",
          "Identificar cuentas de activo, pasivo, de resultado y de patrimonio, de acuerdo con sus características y orientaciones de las NIIF.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Registro de operaciones contables",
        items: [
          "Identificar procedimiento y/o información necesaria para la realización del asiento de apertura del año de una empresa.",
          "Identificar información contable en una conciliación bancaria.",
          "Identificar procedimiento y/o información necesaria para la realización del asiento de cierre o término de giro.",
          "Identificar procedimiento de operaciones contables de ventas y/o centralizaciones.",
          "Aplicar procedimientos para la valorización de inventario, o para el control de inventario, de acuerdo con las NIIF.",
          "Aplicar procedimientos para la valorización de activos fijos de acuerdo con un tipo de depreciación.",
          "Identificar características de los tipos de depreciación (lineal o acelerada).",
          "Identificar información contenida en el libro mayor.",
          "Evaluar la consistencia de la información entre libro diario y libro mayor.",
          "Identificar los trámites y/o documentación necesarios para las compras al crédito o compras al contado.",
          "Calcular operaciones contables de crédito o cobranza considerando intereses, intereses de mora y/o plazos según corresponda.",
        ],
      },
      {
        titulo: "Dominio 1.3 · Tributación",
        items: [
          "Identificar los trámites fiscales necesarios para la declaración y pago de impuestos según el Código Tributario y el Servicio de Impuestos Internos (SII).",
          "Calcular PPM y/o IVA a pagar por una empresa según lo establecido por el Código Tributario y el SII en una situación dada.",
          "Identificar información que debe estar contenida y/o cálculos a realizar en la declaración de impuestos, utilizando el formulario 29 del SII.",
          "Identificar información que debe estar contenida y/o los cálculos a realizar en la declaración de impuestos utilizando el formulario 22 del SII.",
        ],
      },
      {
        titulo: "Dominio 1.4 · Administración contable de recursos humanos",
        items: [
          "Identificar información indispensable en un contrato de trabajo.",
          "Calcular remuneraciones, leyes sociales, horas extraordinarias y finiquitos según la normativa laboral vigente.",
          "Identificar trámites y documentación asociados al término de la relación laboral.",
        ],
      },
    ],
  },
  {
    id: "proyectos-empresa",
    nombre: "Proyectos de empresa",
    corto: "Proyectos",
    descripcion:
      "Formalización de una empresa ante el SII y la municipalidad, y flujo de caja de corto y largo plazo para evaluar un proyecto.",
    hue: 25,
    icono: "briefcase",
    temario: [
      {
        titulo: "Dominio 2.1 · Formalización de proyecto empresa",
        items: [
          "Identificar los trámites y la documentación necesarios para la obtención del RUT e inicio de actividades ante el SII.",
          "Identificar los trámites necesarios para la obtención de la patente municipal y el timbraje de documentos.",
        ],
      },
      {
        titulo: "Dominio 2.2 y 2.3 · Flujo de caja de corto y de largo plazo",
        items: [
          "Elaborar y analizar flujos de caja de corto y de largo plazo para la evaluación de un proyecto de empresa.",
        ],
      },
    ],
  },
  {
    id: "atencion-clientes",
    nombre: "Atención de clientes",
    corto: "Clientes",
    descripcion: "Atención de clientes internos y externos de una empresa.",
    hue: 180,
    icono: "users",
    temario: [
      {
        titulo: "Dominio 3.1 · Atención de clientes internos y externos",
        items: [
          "Identificar estrategias y protocolos de atención de clientes internos y externos.",
        ],
      },
    ],
  },
  {
    id: "sustentabilidad-tic",
    nombre: "Sustentabilidad, seguridad y TIC",
    corto: "Sustentabilidad",
    descripcion:
      "Sustentabilidad ambiental, seguridad y disposición al trabajo, y uso de tecnologías de la información en la especialidad de Contabilidad.",
    hue: 140,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 4.1 · Sustentabilidad ambiental en la especialidad",
        items: [
          "Identificar fuentes de energía y manejo de residuos industriales en el contexto de la especialidad.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Disposición al trabajo en la especialidad",
        items: [
          "Identificar medidas de prevención de riesgos y señalética de seguridad propias del trabajo contable y de oficina.",
        ],
      },
      {
        titulo: "Dominio 4.3 · Uso de TIC en la especialidad",
        items: [
          "Identificar herramientas tecnológicas y fuentes de información pertinentes a la especialidad.",
        ],
      },
    ],
  },
  ENSENANZA("Contabilidad"),
];

AREAS_EBS["quimica-industrial-tp"] = [
  {
    id: "analisis-muestras",
    nombre: "Análisis de muestras y operaciones químicas",
    corto: "Muestras y operaciones",
    descripcion:
      "Técnicas de muestreo de sustancias líquidas, gaseosas y sólidas, procedimientos de análisis y seguridad en la manipulación y el manejo de residuos químicos.",
    hue: 250,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 1.1 · Técnicas de preparación de muestras",
        items: [
          "Seleccionar técnicas y procedimientos para el muestreo de sustancias líquidas, gaseosas y sólidas según la naturaleza de la muestra.",
          "Seleccionar los materiales e instrumentos a utilizar para la toma de muestras, de acuerdo con el tipo de sustancia y con el procedimiento a realizar.",
          "Distinguir los protocolos y procedimientos de preparación de muestras de acuerdo con las rutas de análisis o marcha analítica, aplicando la normativa vigente.",
          "Definir parámetros de calibración de equipos a utilizar en la toma de muestras, de acuerdo con el tipo de equipo y al procedimiento a realizar.",
          "Reconocer los procedimientos y protocolos para el mantenimiento y limpieza de los equipos a utilizar en la toma de muestras.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Técnicas y procedimientos de análisis",
        items: [
          "Determinar las técnicas y procedimientos para la preparación de mezclas y soluciones de distinta concentración, según el análisis a realizar.",
          "Determinar el tipo de análisis a realizar de acuerdo con el tipo de muestra y con la información requerida.",
          "Seleccionar equipos, instrumentos y materiales según el tipo de muestra y a la información requerida.",
          "Definir parámetros de calibración de equipos y sistemas a utilizar según la operación y requerimientos del proceso de análisis.",
          "Proponer los criterios de análisis según el procedimiento a efectuar, equipo a utilizar y el tipo de muestra.",
          "Proponer las operaciones a efectuar (acondicionamiento, separación, clasificación, purificación, entre otras) de acuerdo con el tipo de muestra y el equipo a utilizar.",
        ],
      },
      {
        titulo: "Dominio 1.3 · Procedimientos de seguridad y medioambiente",
        items: [
          "Identificar los procedimientos y protocolos de seguridad a aplicar en procesos de muestreo de acuerdo con normas de seguridad vigentes.",
          "Identificar los procedimientos y protocolos de seguridad a aplicar en la manipulación de sustancias químicas, de acuerdo con normas de seguridad vigentes.",
          "Reconocer los procedimientos para el manejo de diversos tipos de residuos químicos (sólidos, RILES, RISES, etc.) de acuerdo con la normativa vigente.",
          "Clasificar el tipo de residuo químico aplicando la normativa vigente (NFPA 704, NCh 382).",
          "Identificar los riesgos y consecuencias asociados al manejo inadecuado de residuos químicos.",
        ],
      },
    ],
  },
  {
    id: "procesos-fabricacion",
    nombre: "Procesos de fabricación en la industria química",
    corto: "Procesos de fabricación",
    descripcion:
      "Reacciones y procesos propios de cada tipo de industria química (cerámica, jabones, plásticos, pinturas, entre otras) y los equipos, bombas y materiales que usan.",
    hue: 25,
    icono: "warehouse",
    temario: [
      {
        titulo: "Dominio 2.1 · Procesos y reacciones de la industria química",
        items: [
          "Identificar las características y propiedades de los procesos de separación y acondicionamiento de sólidos.",
          "Distinguir las características, condiciones, parámetros de reacción y productos a usar en los procesos de la industria química (fermentación, saponificación, lixiviación, pulpaje, polimerización, refinado).",
          "Determinar el proceso químico a realizar de acuerdo con el tipo de producto a obtener, según el tipo de industria (cerámica, forestal, minería, plásticos, vinos, cementera, alimentos, entre otras).",
          "Identificar la estequiometría de las reacciones químicas que intervienen en la obtención de un producto.",
          "Reconocer los parámetros asociados a los procesos y reacciones químicas en distintas industrias.",
          "Reconocer las medidas de seguridad a aplicar en los distintos procesos de fabricación en la industria química.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Equipos y materiales usados en la industria química",
        items: [
          "Reconocer las características, tipos de controles y variables a medir en los distintos equipos usados en la industria química.",
          "Seleccionar equipos, bombas y materiales para realizar operaciones unitarias en procesos químicos (intercambiadores de calor, destiladores, torres de enfriamiento, de extracción por solvente, secadores, reactores, entre otros).",
          "Identificar los parámetros que deben medirse en diversos equipos e instrumentos, de acuerdo con el proceso e industria correspondiente.",
          "Calibrar equipos e instrumentos acorde con los requerimientos del proceso químico.",
          "Identificar los insumos y materias primas requeridos para los diversos procesos de la industria química.",
          "Describir los procesos de mantenimiento de equipos utilizados en la industria química.",
          "Identificar las condiciones que se deben cumplir para la operación segura de equipos e instrumentos en la industria química.",
        ],
      },
    ],
  },
  {
    id: "analisis-laboratorio",
    nombre: "Análisis de laboratorio",
    corto: "Análisis de laboratorio",
    descripcion:
      "Técnicas fisicoquímicas e instrumentales de análisis de laboratorio: preparación, monitoreo y control de muestras según la información solicitada.",
    hue: 200,
    icono: "clipboard",
    temario: [
      {
        titulo: "Dominio 3.1 · Técnicas de análisis de laboratorio",
        items: [
          "Distinguir los procedimientos y técnicas de preparación de muestras a realizar en un laboratorio químico.",
          "Reconocer los criterios y/o parámetros a monitorear para el control de muestras en un laboratorio químico.",
          "Seleccionar materiales, equipos e instrumentos a utilizar para tomar muestras en un laboratorio químico.",
          "Seleccionar las técnicas de análisis fisicoquímico a emplear, de acuerdo con el tipo de muestra a analizar.",
          "Seleccionar las técnicas de análisis instrumental a utilizar considerando las transformaciones o el control de variables.",
          "Identificar las características y procedimientos a realizar en el análisis según naturaleza de la muestra.",
          "Reconocer los cambios fisicoquímicos que ocurren en procedimientos de ensayos, según tipo de muestra y análisis solicitado.",
          "Seleccionar las técnicas y tipo de análisis a efectuar de acuerdo con el tipo de muestra y según información solicitada.",
          "Seleccionar materiales, equipos e instrumentos a utilizar para efectuar el análisis en un laboratorio químico.",
        ],
      },
    ],
  },
  {
    id: "sustentabilidad-tic",
    nombre: "Sustentabilidad, seguridad y TIC",
    corto: "Sustentabilidad",
    descripcion:
      "Sustentabilidad ambiental, seguridad y disposición al trabajo, y uso de tecnologías de la información en la especialidad de Química Industrial.",
    hue: 140,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 4.1 · Sustentabilidad ambiental en la especialidad",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de la especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de la especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental.",
          "Reconocer prácticas sustentables en el contexto laboral de la especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Disposición al trabajo en la especialidad",
        items: [
          "Seleccionar acciones para orientar a los estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos laborales de la especialidad.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de la especialidad.",
          "Identificar problemas que pueden tener los estudiantes en contextos laborales y productivos, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo: "Dominio 4.3 · Uso de TIC en la especialidad",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de la especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea para coordinar el trabajo en equipo, intercambiar ideas, ejercitar y modelar actividades propias de la especialidad.",
        ],
      },
    ],
  },
  ENSENANZA("Química Industrial"),
];

AREAS_EBS["dibujo-tecnico-tp"] = [
  {
    id: "arquitectura",
    nombre: "Proyectos de arquitectura",
    corto: "Arquitectura",
    descripcion:
      "Planos de edificaciones de uno o más pisos y planos de urbanismo: plantas, cortes, vistas, rasantes, normativa OGUC y tramitación municipal.",
    hue: 25,
    icono: "landmark",
    temario: [
      {
        titulo: "Dominio 1.1 · Planos de edificaciones de uno o más pisos",
        items: [
          "Interpretar la simbología utilizada en el dibujo técnico de proyectos arquitectónicos de edificaciones habitables.",
          "Identificar inconsistencias entre dos planos de una misma edificación.",
          "Identificar, utilizando lenguaje técnico, vistas, detalles constructivos, cortes o plantas de proyectos arquitectónicos de edificaciones habitables de uno o más pisos.",
          "Identificar, utilizando lenguaje técnico, planos complementarios de plantas de ubicación, emplazamiento, superficies, cubiertas o cierros de proyectos arquitectónicos.",
          "Identificar, utilizando lenguaje técnico, planos complementarios de trazado de rasantes y proyecciones de sombras en edificaciones en altura.",
          "Identificar la aplicación de normas de la OGUC (distanciamientos mínimos, rasantes, sombras, líneas de cierros, coeficiente de constructibilidad, uso de suelo).",
          "Identificar requerimientos de tramitación municipal en planos de proyectos de vivienda.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Planos de urbanismo",
        items: [
          "Identificar características de planos de perfiles de avenidas, calles o pasajes, utilizando lenguaje técnico.",
          "Identificar características de planos de zonificación urbana, utilizando lenguaje técnico.",
          "Identificar características de un plano de urbanismo (loteos, subdivisiones y fusiones de terreno), según necesidades del proyecto.",
          "Interpretar elementos definidos por la OGUC en la información técnica de planos de urbanismo.",
        ],
      },
    ],
  },
  {
    id: "redes-interiores",
    nombre: "Instalaciones de redes interiores",
    corto: "Redes interiores",
    descripcion:
      "Planos de redes interiores de agua potable, alcantarillado, gas y electricidad de una vivienda, según RIDAA, RIIG y NCh Elec 4/2003.",
    hue: 200,
    icono: "warehouse",
    temario: [
      {
        titulo: "Dominio 2.1 · Agua potable y alcantarillado",
        items: [
          "Interpretar la simbología de instalaciones domiciliarias de agua potable presente en el RIDAA.",
          "Identificar, utilizando lenguaje técnico, planos de redes interiores domiciliarias de agua potable o alcantarillado, según RIDAA.",
          "Identificar la simbología de materialidad, dimensiones y tipos de tuberías en planos de instalaciones domiciliarias de agua potable.",
          "Identificar los requisitos de presentación de planos expresados en los artículos 49 y 50 del RIDAA.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Gas",
        items: [
          "Interpretar la simbología de instalaciones interiores de gas o calefacción presente en el RIIG DS N° 66/2007.",
          "Identificar, utilizando lenguaje técnico, una instalación interior de gas a partir de sus planos.",
          "Identificar los requisitos de presentación de planos expresados en el artículo 42 del RIIG DS N.º 66/2007.",
        ],
      },
      {
        titulo: "Dominio 2.3 · Electricidad",
        items: [
          "Interpretar el significado de la simbología propia de las instalaciones domiciliarias de redes eléctricas de viviendas.",
          "Identificar, utilizando lenguaje técnico, representaciones gráficas de redes eléctricas de viviendas, según la NCh Elec 4/2003.",
        ],
      },
    ],
  },
  {
    id: "ingenieria",
    nombre: "Proyectos de ingeniería",
    corto: "Ingeniería",
    descripcion:
      "Planos de piezas y conjuntos mecánicos, ductos industriales, estructuras de madera, hormigón y estructuras metálicas y de montaje.",
    hue: 160,
    icono: "boxes",
    temario: [
      {
        titulo: "Dominio 3.1 · Piezas y conjuntos mecánicos",
        items: [
          "Identificar, utilizando lenguaje técnico, piezas y conjuntos mecánicos a partir de sus representaciones gráficas.",
          "Identificar aspectos normados de la representación de piezas y conjuntos mecánicos (dimensionado, tipos de soldadura, tolerancias y tipos de acabado superficial).",
        ],
      },
      {
        titulo: "Dominio 3.2 · Ductos industriales",
        items: [
          "Seleccionar métodos de trazado para dibujar diferentes ductos industriales.",
          "Interpretar simbología de instalaciones de ductos industriales a partir de un plano o esquema dado.",
          "Identificar procedimientos del desarrollo geométrico de ductos industriales o de sus soluciones (codos, reducciones).",
        ],
      },
      {
        titulo: "Dominio 3.3 · Estructuras de madera, albañilería y hormigón",
        items: [
          "Identificar la representación de detalles de encuentros y uniones de estructuras de madera para una edificación.",
          "Identificar la representación de detalles constructivos de proyectos estructurales de obras civiles.",
          "Interpretar los planos de estructuras de los elementos de hormigón de una edificación habitacional, según manual ICH 2009.",
          "Identificar representaciones de proyectos estructurales de albañilería armada o confinada, según manual ICH 2009.",
        ],
      },
      {
        titulo: "Dominio 3.4 · Estructuras metálicas y del área de montaje",
        items: [
          "Identificar, según lenguaje técnico, planos de montaje de estructuras metálicas con uniones soldadas o apernadas.",
          "Identificar errores en la aplicación de información técnica en planos de estructuras metálicas.",
        ],
      },
    ],
  },
  {
    id: "fundamentos",
    nombre: "Fundamentos del dibujo técnico",
    corto: "Fundamentos",
    descripcion:
      "Tipos de línea, formatos, escalas, dimensionado, cortes, sistemas de proyección y cubicación de proyectos simples de construcción.",
    hue: 280,
    icono: "triangle",
    temario: [
      {
        titulo: "Dominio 4.1 · Conceptos y herramientas básicas",
        items: [
          "Identificar el uso de tipos de líneas en el dibujo técnico.",
          "Seleccionar formato de papel conforme al equipo de impresión, el tamaño y escala del plano definitivo.",
          "Identificar sistemas de dimensionado, según proyecto.",
          "Reconocer tipos de cortes en dibujos.",
          "Resolver una situación a través del escalamiento de representaciones de objetos.",
          "Identificar el método de proyección utilizado en la representación de un objeto determinado.",
          "Comparar sistemas de representación del primer y tercer cuadrante, según NCh 1193 Of.93 - ISO 128 o NCh 2268/2 Of.96 - ISO 5456-2.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Cubicación de proyectos de construcción",
        items: [
          "Cuantificar unidades de materiales a partir del plano de un proyecto simple de construcción, según especificaciones técnicas.",
          "Cuantificar metros cuadrados o cúbicos de superficies o partidas de materiales a partir del plano de un proyecto simple de construcción.",
          "Interpretar información de un análisis de precio unitario de algún proyecto, según especificaciones técnicas.",
        ],
      },
    ],
  },
  {
    id: "sustentabilidad-tic",
    nombre: "Sustentabilidad, seguridad y TIC",
    corto: "Sustentabilidad",
    descripcion:
      "Sustentabilidad ambiental, seguridad y disposición al trabajo, y uso de tecnologías de la información en la especialidad de Dibujo Técnico.",
    hue: 140,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 5.1 · Sustentabilidad ambiental en la especialidad",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de la especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de normativa ambiental.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Disposición al trabajo en la especialidad",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos o productos de la especialidad.",
        ],
      },
      {
        titulo: "Dominio 5.3 · Uso de TIC en la especialidad",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido.",
        ],
      },
    ],
  },
  ENSENANZA("Dibujo Técnico"),
];

AREAS_EBS["muebles-terminaciones-madera-tp"] = [
  {
    id: "logistica-abastecimiento",
    nombre: "Logística de abastecimiento, almacenaje y despacho",
    corto: "Logística",
    descripcion:
      "Recepción, almacenaje y prevención de defectos en insumos madereros y no madereros, y control de productos y despacho.",
    hue: 25,
    icono: "truck",
    temario: [
      {
        titulo: "Dominio 1.1 · Logística y prevención de defectos y daños en los insumos",
        items: [
          "Identificar técnicas y procedimientos de recepción y registro de almacenaje, manual o mediante software de control, según el tipo de insumo y proceso productivo.",
          "Seleccionar métodos de almacenaje para distintos tipos de madera e insumos no madereros según sus características y normativa de seguridad.",
          "Reconocer normativa de calidad y medioambiente vigente respecto a los procesos de almacenaje.",
          "Identificar métodos de prevención de defectos en la madera.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Control de productos y despacho",
        items: [
          "Reconocer el contenido de una orden de entrega y características del control de inventario.",
          "Distinguir tipos de embalaje, rotulado y etiquetado para productos despachados.",
          "Identificar sistemas métricos de comercialización de madera para la fabricación de muebles y estructuras.",
        ],
      },
    ],
  },
  {
    id: "caracteristicas-madera",
    nombre: "Características constitutivas de la madera",
    corto: "La madera",
    descripcion:
      "Características morfológicas, anisotropía, contenido de humedad y normativa vigente sobre madera aserrada.",
    hue: 140,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 2.1 · Análisis de madera para la fabricación de muebles y estructuras",
        items: [
          "Identificar las características morfológicas de diferentes maderas comerciales.",
          "Distinguir el comportamiento de piezas de madera con base en la anisotropía del material.",
          "Identificar procedimientos e instrumentos para examinar el contenido de humedad de piezas de madera.",
          "Identificar las normativas vigentes sobre madera aserrada relacionadas con la fabricación de muebles y estructuras.",
        ],
      },
    ],
  },
  {
    id: "diseno-planos",
    nombre: "Diseños y planos de carpintería, muebles y estructuras",
    corto: "Planos",
    descripcion:
      "Lectura e interpretación de diseños y planos de muebles y estructuras de madera, escalas y software especializado.",
    hue: 250,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 3.1 · Lectura e interpretación de diseños y planos",
        items: [
          "Interpretar diseños y planos, de forma manual o mediante software especializado, de diversas vistas de muebles y estructuras de madera.",
          "Interpretar unidades de medida e intercambiar desde el sistema métrico decimal al anglosajón y viceversa.",
          "Identificar la conversión de dimensiones a escala en medidas reales, según plano elaborado en software especializado.",
        ],
      },
    ],
  },
  {
    id: "produccion-instalacion",
    nombre: "Producción e instalación de muebles y estructuras",
    corto: "Producción",
    descripcion:
      "Fabricación, armado e instalación y terminaciones de muebles y estructuras de madera, manejo de máquinas y herramientas, y cubicación.",
    hue: 10,
    icono: "clipboard",
    temario: [
      {
        titulo: "Dominio 4.1 · Fabricación de muebles y estructuras de madera",
        items: [
          "Seleccionar piezas, insumos y herramientas para fabricar, armar e instalar muebles y estructuras de madera.",
          "Identificar los procedimientos para la construcción, armado e instalación de muebles y estructuras de madera.",
          "Identificar medidas de seguridad para el trabajador durante el proceso de fabricación.",
          "Seleccionar elementos y herramientas para realizar terminaciones (pinturas, barniz, lijado, pulido, teñido, entre otros).",
        ],
      },
      {
        titulo: "Dominio 4.2 · Manejo de máquinas, equipos y herramientas para mueblería",
        items: [
          "Identificar máquinas, equipos y herramientas usadas en el proceso de producción, según su funcionalidad.",
          "Identificar partes y piezas principales de máquinas y herramientas.",
          "Identificar medidas de seguridad en la manipulación de maquinaria y herramientas.",
          "Seleccionar técnicas de mantención y/o reparación de máquinas, equipos y herramientas.",
        ],
      },
      {
        titulo: "Dominio 4.3 · Cubicación para la fabricación de muebles y estructuras",
        items: [
          "Cubicar el material para la producción de muebles y estructuras en madera.",
          "Seleccionar instrumentos de medición según el tipo de producto a cubicar.",
          "Identificar procedimientos de medición lineal y volumétrica conforme a diversos sistemas.",
        ],
      },
    ],
  },
  {
    id: "sustentabilidad-tic",
    nombre: "Sustentabilidad, seguridad y TIC",
    corto: "Sustentabilidad",
    descripcion:
      "Sustentabilidad ambiental, seguridad y disposición al trabajo, y uso de tecnologías de la información en la especialidad de Muebles y Terminaciones en Madera.",
    hue: 180,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 5.1 · Sustentabilidad ambiental en la especialidad",
        items: [
          "Identificar principios de eficiencia energética y uso eficiente de recursos y materias primas.",
          "Identificar buenas prácticas en el manejo de desechos y residuos, y normativa ambiental.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Disposición al trabajo en la especialidad",
        items: [
          "Seleccionar acciones para orientar tareas prolijas y cumplimiento de estándares de calidad.",
          "Identificar oportunidades de trabajo en equipo y problemas en contextos laborales y productivos.",
        ],
      },
      {
        titulo: "Dominio 5.3 · Uso de TIC en la especialidad",
        items: [
          "Seleccionar herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico.",
          "Seleccionar herramientas de colaboración y comunicación en línea.",
        ],
      },
    ],
  },
  ENSENANZA("Muebles y Terminaciones en Madera"),
];

AREAS_EBS["telecomunicaciones-tp"] = [
  {
    id: "operacion-sistemas",
    nombre: "Operación de sistemas y equipos",
    corto: "Operación",
    descripcion:
      "Principios físicos, unidades de medida, equipos y bases técnicas de un proyecto de telecomunicaciones: desde circuitos y antenas hasta enlaces radioeléctricos.",
    hue: 250,
    icono: "radio",
    temario: [
      {
        titulo: "Dominio 1.1 · Funcionamiento de las estructuras y componentes de un sistema",
        items: [
          "Identificar los principales principios físicos que se presentan en el funcionamiento de los sistemas de telecomunicaciones.",
          "Distinguir principios científicos asociados a su aplicación en componentes de redes analógicas y digitales.",
          "Relacionar las unidades de medida usadas en telecomunicaciones con los fenómenos físicos y principios científicos de los sistemas.",
          "Determinar los equipos requeridos para operar sistemas de transmisión en redes analógicas y digitales según criterios de factibilidad técnica.",
          "Clasificar los equipos de un sistema de telecomunicaciones según estándares de seguridad y requerimientos de los usuarios.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Bases técnicas de un proyecto de telecomunicaciones",
        items: [
          "Interpretar esquemas y lenguaje simbólico asociado a las operaciones de montaje y mantenimiento de redes.",
          "Identificar los requerimientos técnicos de un proyecto de telecomunicaciones según el contexto operacional.",
        ],
      },
    ],
  },
  {
    id: "instalacion-redes",
    nombre: "Instalación de redes, sistemas y equipos",
    corto: "Instalación",
    descripcion:
      "Instalación y configuración de redes de voz, datos e imagen: cableado estructurado, redes LAN cableadas e inalámbricas, telefonía y direccionamiento IP.",
    hue: 25,
    icono: "network",
    temario: [
      {
        titulo: "Dominio 2.1 · Instalación de redes de telecomunicaciones",
        items: [
          "Determinar los equipos y sistemas de generación, transmisión, repetición, amplificación, recepción y distribución de señal según especificaciones técnicas.",
          "Organizar acciones para configurar sistemas operativos en computadores y servidores para incorporarlos a una red LAN.",
          "Describir y seleccionar procedimientos para configurar una red de telefonía (tradicional o IP) según parámetros técnicos.",
          "Clasificar e interpretar procedimientos para instalar y configurar una red cableada (LAN) según tecnologías y protocolos.",
          "Clasificar y seleccionar procedimientos para instalar y configurar una red inalámbrica según tecnologías y protocolos.",
        ],
      },
    ],
  },
  {
    id: "mantenimiento-redes",
    nombre: "Mantenimiento de sistemas, equipos y redes",
    corto: "Mantenimiento",
    descripcion:
      "Testeo de conexión y continuidad de señal, detección de fallas y mantenimiento de hardware y software de sistemas de comunicación y telefonía.",
    hue: 180,
    icono: "wrench",
    temario: [
      {
        titulo: "Dominio 3.1 · Testeo de redes, sistemas y equipos",
        items: [
          "Identificar acciones para realizar medidas y pruebas de conexión y continuidad de señal, utilizando instrumentos de medición y certificación de calidad.",
          "Describir procedimientos para verificar la conectividad y funcionamiento de un sistema de comunicación por voz, datos y/o video.",
          "Clasificar instrumentos necesarios para evaluar la conectividad de equipos y sistemas en redes de distinto tipo.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Mantenimiento de equipos y sistemas",
        items: [
          "Detectar fallas en los circuitos e identificar acciones para corregirlas según especificaciones del fabricante y de seguridad.",
          "Ordenar acciones para el adecuado mantenimiento de hardware y software según estándares industriales y normas de seguridad.",
          "Identificar elementos de la normativa de seguridad y protección relativa al montaje y mantenimiento de las instalaciones.",
        ],
      },
    ],
  },
  {
    id: "sustentabilidad-tic",
    nombre: "Sustentabilidad, seguridad y TIC",
    corto: "Sustentabilidad",
    descripcion:
      "Sustentabilidad ambiental, seguridad en el trabajo y uso de tecnologías de la información en la especialidad de Telecomunicaciones.",
    hue: 140,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 4.1 · Sustentabilidad ambiental en la especialidad",
        items: [
          "Identificar principios de eficiencia energética y uso eficiente de recursos y materias primas en contextos laborales de la especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos, evaluando el cumplimiento de la normativa ambiental.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Disposición al trabajo en la especialidad",
        items: [
          "Seleccionar acciones para orientar a los estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad.",
          "Identificar oportunidades de trabajo en equipo y problemas en contextos laborales y productivos de la especialidad.",
        ],
      },
      {
        titulo: "Dominio 4.3 · Uso de TIC en la especialidad",
        items: [
          "Seleccionar herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de la especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea de acuerdo con el propósito definido.",
        ],
      },
    ],
  },
  ENSENANZA("Telecomunicaciones"),
];

AREAS_EBS["operaciones-portuarias-tp"] = [
  {
    id: "operacion-portuaria",
    nombre: "Operación portuaria",
    corto: "Operación portuaria",
    descripcion:
      "Estiba y desestiba, consolidación y desconsolidación de contenedores, movilización de cargas y su organización y almacenamiento en el terminal.",
    hue: 210,
    icono: "warehouse",
    temario: [
      {
        titulo: "Dominio 1.1 · Operaciones de estiba y desestiba",
        items: [
          "Identificar sistemas de traslado y acopio de contenedores y cargas de naves mercantes y transporte terrestre.",
          "Identificar sistemas de trinca y destrinca de contenedores en naves mercantes.",
          "Seleccionar técnicas en el proceso de trinca y destrinca de acuerdo con el tipo de carga y normas de seguridad portuaria.",
          "Describir los procesos de estiba y desestiba para cargas de naves mercantes.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Consolidación y desconsolidación de contenedores",
        items: [
          "Reconocer la técnica o método a aplicar en procesos de consolidación y desconsolidación de contenedores.",
          "Seleccionar el método para la consolidación de la carga en contenedores, a través de medios mecanizados y manuales.",
          "Seleccionar documentos pertinentes para el envío a destinatario, luego de la consolidación de la carga.",
          "Reconocer sellos y documentación necesarios para la desconsolidación de contenedores.",
        ],
      },
      {
        titulo: "Dominio 1.3 · Movilización de distribución de cargas",
        items: [
          "Identificar las condiciones de inicio de faenas de movilización y distribución de cargas seguras.",
          "Seleccionar el sistema de control para la movilización y distribución de cargas.",
          "Describir procesos de traslado de cargas y mercancías según el tipo de carga y su nivel de peligrosidad (IMDG).",
          "Identificar trámites administrativos del proceso de movilización de la carga en el sistema portuario.",
        ],
      },
      {
        titulo: "Dominio 1.4 · Organización y almacenamiento de cargas",
        items: [
          "Identificar la simbología internacional convencional usada para los distintos tipos de carga.",
          "Determinar el plan de almacenaje de contenedores y mercancías según el tipo de carga y los lugares de acopio del terminal.",
          "Seleccionar equipos a utilizar en el proceso de almacenaje, según las normas de segregación y seguridad portuaria.",
          "Determinar el proceso de reparación de envases de una carga que presenta defectos.",
        ],
      },
    ],
  },
  {
    id: "documentacion-aduanera",
    nombre: "Documentación aduanera",
    corto: "Doc. aduanera",
    descripcion:
      "Legislación marítima y aduanera, y tramitación de los documentos de despacho, recepción y tránsito de la carga.",
    hue: 25,
    icono: "landmark",
    temario: [
      {
        titulo: "Dominio 2.1 · Legislación marítima-aduanera",
        items: [
          "Reconocer implicancias del Reglamento de Operaciones vigente (D.F.L. 3 de 2.345) en la operación aduanera.",
          "Aplicar conceptos relevantes de la Ordenanza de Aduanas (D.F.L. 30) en distintos contextos de operación aduanera.",
          "Resolver distintos tipos de problemas de operación aduanera aplicando la normativa vigente.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Tramitación aduanera",
        items: [
          "Identificar vocabulario técnico relacionado con la cadena logística y de transporte marítimo.",
          "Determinar procesos de tramitación de documentación de despacho aduanero para exportación, reexportación y salida temporal.",
          "Organizar el proceso de tramitación de documentos de recepción aduanera para importaciones.",
          "Seleccionar acciones para la tramitación aduanera del tránsito de carga internacional.",
          "Distinguir la documentación necesaria para la recepción y tramitación de cargas según la normativa aduanera vigente.",
        ],
      },
    ],
  },
  {
    id: "seguridad-prevencion",
    nombre: "Seguridad y prevención de riesgos",
    corto: "Seguridad",
    descripcion:
      "Medidas de seguridad y prevención en faenas portuarias, manejo de emergencias e incendios y primeros auxilios.",
    hue: 0,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 3.1 · Prevención y control de procesos",
        items: [
          "Distinguir medidas de seguridad y prevención de riesgos en las labores vinculadas a las faenas portuarias.",
          "Distinguir medidas de seguridad en labores a bordo de la nave y en los patios de los recintos portuarios.",
          "Seleccionar procedimientos para el manejo y control de incendios u otras emergencias en instalaciones portuarias.",
          "Seleccionar procedimientos de primeros auxilios según el curso básico de seguridad en faenas portuarias.",
          "Analizar el proceso de manipulación de mercancías peligrosas usando los criterios del Código IMDG y de DIRECTEMAR.",
        ],
      },
    ],
  },
  {
    id: "sustentabilidad-tic",
    nombre: "Sustentabilidad, seguridad y TIC",
    corto: "Sustentabilidad",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de tecnologías de la información en la especialidad de Operaciones Portuarias.",
    hue: 140,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 4.1 · Sustentabilidad ambiental en la especialidad",
        items: [
          "Identificar principios de eficiencia energética y uso eficiente de recursos en contextos laborales de la especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos, evaluando el cumplimiento de la normativa ambiental.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Disposición al trabajo en la especialidad",
        items: [
          "Seleccionar acciones para orientar a los estudiantes en tareas prolijas y el cumplimiento de estándares de calidad.",
          "Identificar oportunidades de trabajo en equipo y problemas en contextos laborales de la especialidad.",
        ],
      },
      {
        titulo: "Dominio 4.3 · Uso de TIC en la especialidad",
        items: [
          "Seleccionar herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico de la especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea de acuerdo con el propósito definido.",
        ],
      },
    ],
  },
  ENSENANZA("Operaciones Portuarias"),
];

/** Ejes de Tripulante de Naves Mercantes (EMTP): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["tripulante-naves-mercantes-tp"] = [
  {
    id: "comunicaciones",
    nombre: "Sistemas de Comunicaciones Marítimas",
    corto: "Comunicaciones",
    descripcion:
      "Frases normalizadas OMI, señales de socorro y seguridad del SMSSM, e informes meteorológicos.",
    hue: 210,
    icono: "radio",
    temario: [
      {
        titulo: "Dominio 1.1 · Sistemas y equipos de comunicación de naves mercantes y especiales",
        items: [
          "Interpretar comunicaciones técnicas relativas a maniobras de navegación escritas en idioma inglés de acuerdo con las reglas gramaticales de habla inglesa y los estándares y requerimientos normalizados de la OMI.",
          "Interpretar comunicaciones escritas o habladas entre los diferentes departamentos de una nave mercante de acuerdo con los requerimientos normalizados de la OMI.",
          "Identificar técnicas para transmitir y recibir señales de socorro, seguridad y urgencia, ya sea en caso de emergencias dentro del buque o de otras naves, de acuerdo con los convenios internacionales y nacionales aplicables a las radiocomunicaciones marítimas.",
          "Identificar técnicas para la transmisión y recepción de mensajes de socorro y seguridad, utilizando los subsistemas y equipos del Sistema Mundial de Socorro y Seguridad Marítima (SMSSM) según los protocolos propios del sector.",
          "Interpretar informes meteorológicos recibidos mediante el sistema de comunicaciones de la nave según los protocolos y normativas del sector.",
        ],
      },
    ],
  },
  {
    id: "puente",
    nombre: "Puente de Gobierno",
    corto: "Puente",
    descripcion:
      "Instrumental de navegación, paso de gobierno manual a automático y lenguaje técnico del puente.",
    hue: 250,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 2.1 · Operaciones de puente de gobierno en naves mercantes y especiales",
        items: [
          "Interpretar datos proporcionados por el instrumental de navegación, equipos y maquinarias, según instrucciones del fabricante, protocolos y normas vigentes.",
          "Identificar actividades de apoyo al gobierno de la embarcación, tales como el paso del piloto automático al gobierno manual o viceversa cumpliendo órdenes del oficial a cargo.",
          "Identificar fallas o anomalías observadas en el equipo de ayuda a la navegación según instrucciones del fabricante, protocolos y normas vigentes.",
          "Interpretar el lenguaje técnico empleado en la navegación aplicado a las instrucciones del puente de gobierno de acuerdo con los estándares y protocolos del sector.",
        ],
      },
    ],
  },
  {
    id: "maniobra",
    nombre: "Equipos de Maniobra",
    corto: "Maniobra",
    descripcion:
      "Huinches, cabrestantes y grúas de cubierta; señalización y manipulación de mercancías peligrosas.",
    hue: 30,
    icono: "boxes",
    temario: [
      {
        titulo: "Dominio 3.1 · Izamiento y transferencia de cargas en naves mercantes y especiales",
        items: [
          "Seleccionar huinches, cabrestantes, grúas, plumas y otros equipos de maniobra en contextos reales de desempeño, considerando las especificaciones técnicas de cada equipo y las normas vigentes.",
          "Distinguir las acciones necesarias para el funcionamiento adecuado de equipos de maniobra de manera manual, neumática o eléctrica en situaciones diversas, según los procedimientos propios de cada equipo, considerando las instrucciones del fabricante y aplicando los procedimientos ISM.",
          "Interpretar símbolos, señalización o pictogramas normalizados utilizados en la operación de equipos de maniobra de cubierta, según el SOLAS, MARPOL e IMDG.",
          "Secuenciar acciones de operación del equipo de maniobra para determinar un procedimiento, considerando las especificaciones técnicas del fabricante.",
          "Reconocer señalización y pictogramas establecidos en la normativa nacional e internacional vigente para el control de transporte y manipulación de mercancías peligrosas según SOLAS, MARPOL, IMDG.",
        ],
      },
    ],
  },
  {
    id: "mantenimiento",
    nombre: "Mantenimiento de Máquinas y Equipos",
    corto: "Mantenimiento",
    descripcion:
      "Máquinas propulsoras, auxiliares y de cubierta: interpretación de planos, fallas y reparación.",
    hue: 140,
    icono: "wrench",
    temario: [
      {
        titulo: "Dominio 4.1 · Máquinas propulsoras y auxiliares de naves mercantes y especiales",
        items: [
          "Interpretar datos proporcionados por instrumentos, equipos y sistemas del área de máquinas para verificar su funcionamiento, de acuerdo con los parámetros del fabricante.",
          "Identificar acciones necesarias para el correcto funcionamiento de sistemas y equipos de la máquina propulsora y de las máquinas auxiliares, de acuerdo con las instrucciones del fabricante.",
          "Aplicar acciones de mantenimiento de equipos y maquinaria principal y auxiliar del área de máquinas de acuerdo con especificaciones técnicas del fabricante.",
          "Interpretar simbología, materiales, partes mecánicas y especificaciones técnicas, indicadas en los planos de máquinas de la nave de acuerdo con las normas nacionales e internacionales vigentes.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Máquinas marinas en naves mercantes y especiales",
        items: [
          "Distinguir fallas en los equipos y maquinaria principal y auxiliar del área o sector de máquinas, considerando las especificaciones técnicas señaladas en los planos de máquinas de la nave.",
          "Escoger procedimientos de mantención básica con herramientas manuales, eléctricas universales, equipos de oxicorte y soldadoras eléctricas usadas para el mantenimiento y reparación de maquinaria principal y auxiliar, según los estándares de seguridad e instrucciones del fabricante.",
          "Identificar acciones de mantenimiento y reparación a realizar de acuerdo con la falla presentada en sistemas, circuitos y equipos dependientes de la sala de máquinas, considerando las especificaciones técnicas del fabricante y planes de mantenimiento establecidos.",
          "Seleccionar las herramientas y materiales necesarios para la reparación o mantenimiento de equipos y maquinaria principal y auxiliar del área de máquinas, aplicando la normativa de seguridad nacional e internacional.",
        ],
      },
      {
        titulo: "Dominio 4.3 · Máquinas de cubierta de naves mercantes y especiales",
        items: [
          "Escoger acciones de mantenimiento preventivo de piezas mecánicas de los equipos de maniobras de cubierta de la nave para mantenerlos operativos, de acuerdo con las indicaciones establecidas en el manual del fabricante y estándares de calidad y seguridad.",
          "Aplicar acciones de mantenimiento correctivo de partes y piezas mecánicas de los equipos de maniobra de cubierta de la nave para mantenerlos operativos, siguiendo las indicaciones establecidas en el manual del fabricante.",
          "Identificar procedimientos de mantenimiento preventivo o correctivo orientados a detectar vulneraciones de estándares de calidad y de seguridad, de acuerdo con las indicaciones establecidas en el manual del fabricante.",
          "Describir el proceso de cambio de sistemas hidráulicos (en parte o en totalidad) según la falla que presente, como fugas por fatiga de material o exceso de uso de equipos de maniobras de cubierta de la nave.",
        ],
      },
    ],
  },
  {
    id: "seguridad",
    nombre: "Seguridad en Naves Mercantes y Especiales",
    corto: "Seguridad",
    descripcion:
      "Prevención de riesgos, abandono de nave, control de incendios, señalética y primeros auxilios.",
    hue: 0,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 5.1 · Prevención de riesgos en naves mercantes y especiales",
        items: [
          "Describir procedimientos y técnicas de supervivencia en alta mar en zafarranchos de abandono según protocolos establecidos en la industria.",
          "Aplicar técnicas y procedimientos de seguridad para las personas y bienes, en mar o puerto, según protocolos establecidos.",
          "Identificar situaciones en que se aplica la normativa nacional e internacional que regula el transporte y manipulación de mercancías peligrosas, tales como SOLAS, MARPOL e IMDG.",
          "Clasificar técnicas de control de incendios a bordo de una nave según la naturaleza de este y los estándares de seguridad.",
          "Interpretar simbología y señalética de seguridad a bordo de una nave, de acuerdo con la normativa nacional e internacional vigente para el sector.",
          "Aplicar el procedimiento para izar y arriar salvavidas operando el pescante, en caso de zafarranchos de ejercicio o de emergencias, de acuerdo con indicaciones del manual del fabricante y protocolo de seguridad.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Primeros auxilios en naves mercantes y especiales",
        items: [
          "Identificar síntomas anómalos en miembros de la dotación de la nave y sus posibles causas, adoptando los procedimientos de primeros auxilios establecidos en el manual de primeros auxilios.",
          "Identificar técnicas y procedimientos para la reanimación en caso de shock y paro cardiorrespiratorio (PCR) de acuerdo con el manual de primeros auxilios.",
          "Escoger técnicas y procedimientos de primeros auxilios en caso de hemorragias y quemaduras de acuerdo con el manual de primeros auxilios.",
          "Escoger las técnicas y procedimientos de primeros auxilios en caso de lesiones de origen traumático y cuadros de hipotermia según las directrices y manuales de primeros auxilios.",
          "Reconocer las técnicas y equipamiento de traslado de lesionados de acuerdo con el manual de primeros auxilios y normativas internacionales.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad, disposición al trabajo y uso de TIC en la especialidad de Tripulación de Naves Mercantes.",
    hue: 60,
    icono: "clipboard",
    temario: [
      {
        titulo:
          "Dominio 6.1 · Sustentabilidad ambiental en la especialidad de Tripulación de Naves Mercantes y Especiales",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo:
          "Dominio 6.2 · Disposición al trabajo en la especialidad Tripulación de Naves Mercantes y Especiales",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 6.3 · Uso de Tecnologías de la Información y la Comunicación-TIC en la especialidad Tripulación de Naves Mercantes y Especiales",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Enseñanza-aprendizaje y currículum EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje.",
    hue: 320,
    icono: "graduation",
    temario: [
      {
        titulo:
          "Dominio 7.1 · Currículum de EMTP en la especialidad de Tripulación de Naves Mercantes y Especiales",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo:
          "Dominio 7.2 · Estrategias para la Enseñanza-Aprendizaje de la especialidad de Tripulación de Naves Mercantes y Especiales",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo:
          "Dominio 7.3 · Evaluación para el aprendizaje EMTP en la especialidad de Tripulación de Naves Mercantes y Especiales",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];

AREAS_EBS["montaje-industrial-tp"] = [
  {
    id: "planos-medicion-calculo",
    nombre: "Lectura de planos, medición y cálculos",
    corto: "Planos y cálculo",
    descripcion:
      "Interpretación de planos de fundaciones y uniones, instrumentos de medición y cálculo de distancias, pesos, pendientes y tolerancias para el montaje industrial.",
    hue: 250,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 1.1 · Planos, medición y cálculo",
        items: [
          "Interpretar planos para el emplazamiento (niveles, cotas, otras) en terreno de piezas de una estructura y planos de fundaciones.",
          "Determinar magnitudes de piezas de estructuras a partir de planos e identificar características de tipos de uniones a partir de sus planos.",
          "Identificar instrumentos de medición analógicos y digitales según requerimientos técnicos y parámetros a medir.",
          "Identificar conceptos y principios físicos que fundamentan procedimientos en montaje industrial (roce, fuerza, torque, entre otros).",
          "Calcular distancias, pendientes, áreas, pesos, fuerzas, tolerancias y rendimientos con base en mediciones o planimetría.",
        ],
      },
    ],
  },
  {
    id: "soldadura",
    nombre: "Soldadura",
    corto: "Soldadura",
    descripcion:
      "Corte de elementos metálicos y uniones mixtas: equipos, procedimientos, defectos y mantenimiento de sistemas de oxicorte y soldadura al arco, MIG/MAG y TIG.",
    hue: 10,
    icono: "wrench",
    temario: [
      {
        titulo: "Dominio 2.1 · Corte de elementos metálicos",
        items: [
          "Identificar situaciones de riesgo y procedimientos de mantenimiento de equipos, herramientas o implementos de corte.",
          "Seleccionar procedimientos, herramientas, equipos o materiales de corte según características del material a cortar.",
          "Detectar defectos y errores en procedimientos de corte en elementos metálicos de montaje industrial.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Uniones mixtas de elementos metálicos",
        items: [
          "Identificar herramientas, equipos o materiales de soldadura de acuerdo con requerimientos técnicos.",
          "Detectar defectos y errores en procedimientos de soldadura, de acuerdo con pruebas de verificación o evidencia visual.",
          "Identificar protocolos de seguridad y procedimientos de mantenimiento de equipos de soldadura.",
          "Identificar tipos de uniones soldadas y características de los sistemas de soldadura oxigás y con arco (manual, MIG/MAG y TIG).",
        ],
      },
    ],
  },
  {
    id: "tratamiento-superficie-residuos",
    nombre: "Tratamiento de superficie y manejo de residuos",
    corto: "Superficies",
    descripcion:
      "Limpieza y tratamientos superficiales de materiales metálicos, EPP para su manipulación, y manejo y clasificación de residuos industriales.",
    hue: 140,
    icono: "flask",
    temario: [
      {
        titulo: "Dominio 3.1 · Limpieza y tratamientos superficiales",
        items: [
          "Identificar tratamientos y técnicas de recuperación de superficies metálicas dañadas.",
          "Identificar herramientas, equipos y EPP para la preparación, tratamiento y terminación de superficies metálicas.",
          "Identificar procedimientos de seguridad para la manipulación de productos químicos y predecir fallas a partir de un procedimiento mal aplicado.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Manejo de residuos",
        items: [
          "Identificar materiales de desecho y tipos de residuos según características físico-químicas y niveles de toxicidad.",
          "Identificar técnicas de manipulación y almacenamiento de materiales de desecho considerando el D.S. 148.",
          "Identificar señalética normalizada de residuos peligrosos y agentes contaminantes.",
        ],
      },
    ],
  },
  {
    id: "montaje",
    nombre: "Montaje",
    corto: "Montaje",
    descripcion:
      "Procedimientos de trazado, levante y traslado de cargas, y fijación y montaje de estructuras: anclajes, secuencias de armado y detección de fallas.",
    hue: 200,
    icono: "clipboard",
    temario: [
      {
        titulo: "Dominio 4.1 · Procedimientos para el trazado",
        items: [
          "Reconocer herramientas y equipos para el trazado y el correcto uso de instrumentos de trazado y emplazamiento.",
          "Identificar procedimientos para determinar medidas y superficies según información contenida en planos.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Levante de cargas",
        items: [
          "Identificar procedimientos de seguridad, equipos y accesorios para el izaje y traslado de cargas.",
          "Seleccionar tipos de amarre con cuerdas, nudos y estiba, y técnicas de izaje según el tipo de carga.",
          "Reconocer el sistema de comunicación y lenguaje de señas normalizado para el izaje.",
        ],
      },
      {
        titulo: "Dominio 4.3 · Fijación y montaje",
        items: [
          "Identificar medidas de seguridad y secuencias de montaje de acuerdo con un requerimiento técnico.",
          "Identificar herramientas, máquinas o equipos y dispositivos de sujeción para el armado y montaje estructural.",
          "Identificar técnicas de uniones sobre hormigón (anclajes, adhesivos y polímeros) y predecir fallas de instalación o montaje.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo, seguridad laboral y uso de tecnologías de la información en la especialidad de Montaje Industrial.",
    hue: 80,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 5.1 · Sustentabilidad ambiental en la especialidad",
        items: [
          "Identificar principios de eficiencia energética y uso eficiente de recursos y materias primas en contextos laborales de la especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos, evaluando el cumplimiento de la normativa ambiental.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Disposición al trabajo en la especialidad",
        items: [
          "Seleccionar acciones para orientar tareas prolijas y el cumplimiento de estándares de calidad.",
          "Identificar oportunidades de trabajo en equipo y problemas en contextos laborales y productivos de la especialidad.",
        ],
      },
      {
        titulo: "Dominio 5.3 · Uso de TIC en la especialidad",
        items: [
          "Seleccionar herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de la especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea de acuerdo con el propósito definido.",
        ],
      },
    ],
  },
  ENSENANZA("Montaje Industrial"),
];

/** Ejes de Programación (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["programacion-tp"] = [
  {
    id: "algoritmos-poo",
    nombre: "Algoritmos y programación orientada a objetos",
    corto: "Algoritmos y POO",
    descripcion:
      "Estructuras algorítmicas y diagramas de flujo, programación estructurada y modular, depuración y programación orientada a objetos (UML, clases, herencia, polimorfismo).",
    hue: 250,
    icono: "sigma",
    temario: [
      {
        titulo: "Dominio 1.1 · Algoritmos y diagramas de flujo",
        items: [
          "Distinguir estructuras algorítmicas considerando las reglas de representación simbólica.",
          "Aplicar lógica de programación para analizar estructuras algorítmicas, según el contexto de desarrollo o los requerimientos del usuario.",
          "Distinguir relaciones e interacciones secuenciales en la programación de algoritmos y diagramas de flujo, considerando la normativa ANSI.",
          "Inferir normas de diagramación aplicadas al diseño de un diagrama de flujo.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Programación estructurada y modular",
        items: [
          "Identificar las estructuras de control de la programación estructurada, considerando la función que cumplen en el entorno de programación.",
          "Relacionar variables con tipos de datos según su declaración en un entorno de desarrollo y lenguaje de programación.",
          "Distinguir el lenguaje de programación apropiado en función del área de aplicación del programa.",
          "Identificar errores en la programación mediante el uso de compiladores y depuradores.",
          "Inferir secuencias de programación en distintos lenguajes (C++ y Java).",
          "Aplicar estrategias de programación modular en el desarrollo de subprogramas.",
          "Identificar procedimientos de validación mediante el uso de depuradores y compiladores (C++ y Java).",
        ],
      },
      {
        titulo: "Dominio 1.3 · Programación orientada a objetos",
        items: [
          "Identificar los elementos que se utilizan para la diagramación UML en programas orientados a objetos.",
          "Aplicar componentes reutilizables asociados a un lenguaje orientado a objetos en un entorno de desarrollo.",
          "Aplicar componentes predefinidos básicos para el proceso de construcción de aplicaciones usando herramientas de lenguaje de programación orientado a objetos.",
          "Reconocer los conceptos que conforman el paradigma de la programación orientada a objetos.",
          "Inferir errores de codificación según el análisis del código de programación orientada a objetos.",
          "Analizar cómo se construyen las unidades de prueba para verificar el correcto funcionamiento de una codificación de programación orientada a objetos.",
          "Aplicar la programación orientada a objetos para relacionar un programa con estructuras y bases de datos.",
        ],
      },
    ],
  },
  {
    id: "bd-web",
    nombre: "Bases de datos y aplicaciones web",
    corto: "BD y web",
    descripcion:
      "Modelo relacional, SQL, administración de bases de datos y diseño de aplicaciones web dinámicas con HTML, lenguajes de cliente y de servidor.",
    hue: 205,
    icono: "network",
    temario: [
      {
        titulo: "Dominio 1.4 · Bases de datos",
        items: [
          "Interpretar los atributos y valores requeridos para crear una base de datos aplicando el modelo relacional.",
          "Distinguir cómo se construyen tablas de datos para representar la estructura de la información, bajo el modelo relacional.",
          "Analizar la implementación de modelos de representación gráfica para una base de datos.",
          "Seleccionar instrucciones o comandos del lenguaje de consulta estructurada (SQL) para la manipulación de una base de datos, según requerimientos de usuario.",
          "Identificar herramientas informáticas para la gestión, optimización y manipulación de datos y consultas en base de datos, según estándar de la industria.",
          "Seleccionar técnicas y procedimientos para la administración de una base de datos considerando tareas de mantenimiento, control y protección de datos.",
        ],
      },
      {
        titulo: "Dominio 1.5 · Aplicaciones web",
        items: [
          "Seleccionar acciones adecuadas para el diseño de aplicaciones web en lenguaje estándar según requerimientos específicos.",
          "Aplicar criterios de funcionamiento de una aplicación web según los requerimientos dados.",
          "Identificar elementos propios del lenguaje de programación orientada a objetos en el diseño de páginas web dinámicas.",
          "Identificar elementos básicos de un lenguaje estándar (HTML) para crear aplicaciones web, integrando estándares relativos a seguridad de la información.",
          "Inferir los requerimientos propios de la base de datos en ambiente web, según protocolos de la Programación Orientada a Objetos.",
        ],
      },
    ],
  },
  {
    id: "equipos-so",
    nombre: "Equipos informáticos y sistemas operativos",
    corto: "Equipos y SO",
    descripcion:
      "Instalación y configuración de hardware, dispositivos de red y sistemas operativos de estaciones de trabajo y de servidores de red.",
    hue: 170,
    icono: "wrench",
    temario: [
      {
        titulo:
          "Dominio 2.1 · Instalación y configuración de hardware computacional en estaciones de trabajo",
        items: [
          "Identificar los componentes internos de hardware necesarios para el funcionamiento de un equipo computacional.",
          "Identificar los protocolos técnicos para instalar, conectar y configurar los componentes internos y dispositivos de entrada y salida en un equipo computacional de escritorio, empleando normas y protocolos de seguridad estandarizados.",
          "Seleccionar acciones o procedimientos de instalación de hardware y software necesarios para potenciar el rendimiento del equipo, de acuerdo con el tipo de trabajo.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Instalación y configuración de dispositivos de red",
        items: [
          "Identificar topologías de redes computacionales utilizadas en entornos de oficina típicos.",
          "Identificar procedimientos de configuración de red Ethernet o WiFi en dispositivos de red con sistemas administrables, aplicando estándares de calidad y seguridad establecidos.",
          "Seleccionar herramientas de administración de redes para detectar y corregir problemas de conexiones a la red de área local.",
        ],
      },
      {
        titulo: "Dominio 3.1 · Instalación y configuración de sistemas operativos en computadoras",
        items: [
          "Identificar los pasos de instalación y configuración de sistemas operativos, con o sin licencia, considerando el manual de instalación según la versión utilizada y sus requerimientos técnicos.",
          "Aplicar la instalación y configuración de sistemas operativos con línea de comando en computadores personales a nivel local según perfil de usuario.",
          "Aplicar los procedimientos para la instalación y configuración de múltiples sistemas operativos en una máquina virtual.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Instalación de sistemas operativos de red en equipos informáticos",
        items: [
          "Identificar los pasos de instalación y configuración de sistemas operativos de servidores red, con o sin licencia, considerando su manual de instalación según la versión utilizada.",
          "Aplicar el procedimiento para la instalación y configuración de sistemas operativos con línea de comando o gráfico para servidores de red, según perfil de multiusuario.",
          "Aplicar la configuración de servicios propios de sistemas operativos con línea de comando o gráfico para mantener la integridad, actualización y seguridad de los componentes de un equipo en red.",
        ],
      },
    ],
  },
  {
    id: "asistencia",
    nombre: "Asistencia técnica computacional",
    corto: "Asistencia técnica",
    descripcion:
      "Soporte técnico a usuarios: mantenimiento preventivo y correctivo de hardware y software, diagnóstico de fallas y soporte remoto.",
    hue: 40,
    icono: "clipboard",
    temario: [
      {
        titulo: "Dominio 4.1 · Soporte técnico a usuarios",
        items: [
          "Seleccionar acciones o procedimientos de mantenimiento preventivo o correctivo de hardware o software de un equipo computacional.",
          "Analizar reportes extraídos de herramientas específicas para aplicar la optimización de recursos de hardware y software, considerando los manuales de uso.",
          "Inferir tipo de mantenimiento a usar según reporte de diagnóstico extraído de herramientas de optimización de hardware y software.",
          "Identificar el nivel de soporte a aplicar en la asistencia al determinar la naturaleza de la falla reportada por el usuario.",
          "Seleccionar acciones o procedimientos técnicos de corrección de fallas a nivel del hardware o software considerando criterios de calidad.",
          "Aplicar herramientas informáticas para dar soporte técnico remotamente a los usuarios, aplicando protocolos de servicio al cliente.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de tecnologías de la información y comunicación en la especialidad de Programación.",
    hue: 95,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 5.1 · Sustentabilidad ambiental en la especialidad de Programación",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Disposición al trabajo en la especialidad de Programación",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 5.3 · Uso de tecnologías de la Información y Comunicación-TIC en la especialidad de Programación",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  ENSENANZA("Programación"),
];

for (const [id, temario] of Object.entries(TEMARIOS_ESPECIAL)) {
  AREAS_EBS[id] = ejesEspecial(temario);
}

/** Ejes de Pesquería (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["pesqueria-tp"] = [
  {
    id: "navegacion",
    nombre: "Navegación, seguridad y manipulación de la captura",
    corto: "Navegación",
    descripcion:
      "Maniobras y cartas de navegación, instrumentos náuticos y meteorológicos, técnicas de supervivencia, primeros auxilios y control de incendios, y conservación y manipulación sanitaria de los recursos hidrobiológicos capturados.",
    hue: 210,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 1.1 · Maniobras de navegación de una embarcación",
        items: [
          "Identificar distintas maniobras de embarcación en las que se utilicen cartas náuticas e instrumentación, aplicando normas de seguridad, prevención de riesgos y la normativa marítima nacional e internacional.",
          "Interpretar la planificación de navegación de una embarcación pesquera de acuerdo con los principios de navegación por estima.",
          "Determinar operaciones de pesca de acuerdo con el tipo de embarcación, haciendo uso del instrumental de navegación y de ayuda a la pesca disponible en el puente de gobierno de una embarcación.",
          "Determinar el uso de diversos instrumentos de navegación: de medición, de mando, de carga, de comunicación, de radionavegación, entre otros.",
          "Interpretar cartas náuticas elaboradas de acuerdo con la normativa nacional e internacional.",
          "Explicar la utilización de distintos instrumentos meteorológicos empleados en la navegación.",
          "Identificar usos de distintos instrumentos de comunicación marítima, aplicando la normativa de la autoridad marítima nacional e internacional.",
        ],
      },
      {
        titulo: "Dominio 1.2 · Técnicas de supervivencia y primeros auxilios",
        items: [
          "Clasificar técnicas y procedimientos de supervivencia en altamar en zafarranchos de abandono, de acuerdo con las normas de accidentes y prevención de enfermedades profesionales.",
          "Clasificar técnicas y procedimientos de seguridad para resguardar la vida humana, los bienes en altamar o en puerto, y prevenir accidentes o enfermedades profesionales.",
          "Identificar posibles causas de accidentes y sus síntomas o efectos, respetando el protocolo y procedimientos de primeros auxilios.",
          "Distinguir técnicas y procedimientos para la reanimación en caso de shock o paro cardiorrespiratorio, hemorragias, quemaduras, lesiones de origen traumático o hipotermias, según el manual de primeros auxilios.",
          "Determinar acciones de traslado de lesionados de acuerdo con los procedimientos del manual de primeros auxilios.",
          "Relacionar elementos y técnicas de control de incendios a bordo de una embarcación con situaciones de emergencia, respetando la normativa marítima vigente.",
        ],
      },
      {
        titulo: "Dominio 1.3 · Conservación y manipulación de recursos hidrobiológicos",
        items: [
          "Asociar el tratamiento de conservación y manipulación de recursos hidrobiológicos capturados con la normativa sanitaria vigente.",
          "Distinguir las operaciones de manipulación y procesamiento de materia prima de acuerdo con la técnica seleccionada, aplicando normas higiénico-sanitarias de calidad.",
          "Describir las operaciones de elaboración, conservación, envasado y estiba de la captura de acuerdo con la técnica y sistema a utilizar.",
        ],
      },
    ],
  },
  {
    id: "extraccion",
    nombre: "Sistemas y maniobras de pesca",
    corto: "Extracción",
    descripcion:
      "Sistemas de pesca artesanal e industrial (arrastre, palangre, cerco, enmalle, entre otros), materiales y equipos de maniobra en cubierta, según el contexto y la especie objetivo.",
    hue: 150,
    icono: "wrench",
    temario: [
      {
        titulo: "Dominio 2.1 · Maniobras de pesca artesanal e industrial",
        items: [
          "Relacionar diferentes sistemas de pesca (de arrastre, con palangre, de cerco, con espinel, con descarga eléctrica, entre otros) con diversos contextos (tipo de especie hidrobiológica, características hidrográficas del medio, entre otras).",
          "Identificar los materiales y equipos utilizados en las maniobras generales de una embarcación pesquera.",
          "Seleccionar equipos para ser utilizados en la operación de diferentes sistemas de pesca (artesanal e industrial).",
          "Analizar la operación de los sistemas de pesca de arrastre y palangre, así como el uso de equipos de maniobra en cubierta.",
        ],
      },
    ],
  },
  {
    id: "gestion",
    nombre: "Comunicaciones, implementos y gestión pesquera",
    corto: "Gestión",
    descripcion:
      "Comunicaciones marítimas y recopilación de información, planes y proyectos de emprendimiento pesquero, implementos y utensilios para la faena extractiva, y datos para la investigación y fiscalización de la actividad pesquera.",
    hue: 275,
    icono: "radio",
    temario: [
      {
        titulo: "Dominio 3.1 · Comunicaciones marítimas y recopilación de información",
        items: [
          "Identificar el uso de equipos de comunicaciones en una nave con el fin de realizar maniobras de navegación en una embarcación.",
          "Identificar las técnicas y procedimientos para transmitir y recibir señales de socorro, de seguridad y urgencia, considerando los convenios y reglamentos nacionales e internacionales de radiocomunicaciones marítimas, y utilizando los subsistemas y el equipo del Sistema Mundial de Socorro y Seguridad Marítima (SMSSM).",
          "Identificar el uso de técnicas y procedimientos para el informe meteorológico, considerando los convenios y reglamentos nacionales e internacionales de radiocomunicaciones marítimas.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Planes y proyectos de emprendimiento pesquero",
        items: [
          "Seleccionar acciones para el desarrollo de un proyecto de emprendimiento vinculado al manejo pesquero artesanal en el marco de los programas nacionales y regionales de fomento pesquero.",
          "Analizar información de las especies marinas y operaciones de pesca valiosas para el registro de una investigación pesquera.",
          "Inferir potenciales efectos de un proyecto de emprendimiento pesquero en el medio productivo local, en un contexto dado.",
        ],
      },
      {
        titulo:
          "Dominio 3.3 · Implementos y utensilios para la faena extractiva artesanal e industrial",
        items: [
          "Identificar los procesos de armado, mantención y reparación de implementos y utensilios de pesca, basándose en la normativa vigente.",
          "Identificar los procesos de organización de sistemas de pesca artesanal e industrial de acuerdo con los planes y necesidades de la pesca.",
          "Relacionar implementos de seguridad (calzado, guantes, casco, protecciones, etcétera) con diferentes procesos, tales como: armado, mantenimiento o reparación de utensilios y equipos de pesca.",
          "Distinguir diferentes tipos de nudos y procedimientos de reparación de paños de red industrial y artesanal.",
          "Distinguir las operaciones para el mantenimiento básico de motores y equipos de maniobra de cubierta según especificaciones técnicas del fabricante.",
        ],
      },
      {
        titulo: "Dominio 3.4 · Información para investigación y fiscalización",
        items: [
          "Identificar datos susceptibles de ser recopilados en el contexto de las faenas pesqueras, útiles para la investigación científica.",
          "Identificar los datos requeridos por la normativa vigente destinada a la fiscalización de la actividad pesquera.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, prevención de riesgos y manejo de TIC en contextos laborales y escolares de la especialidad de Pesquería.",
    hue: 80,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 4.1 · Medio ambiente",
        items: [
          "Identificar ventajas y desventajas de las distintas fuentes de energía para el cuidado del medio ambiente.",
          "Identificar ejemplos de eficiencia energética en situaciones laborales concretas.",
          "Identificar distintas formas de disposición de desechos o residuos (orgánicos, inorgánicos, tóxicos u otros) y señalética relacionada con la disposición de residuos, de acuerdo con la normativa vigente.",
          "Reconocer buenas prácticas en el manejo de residuos en contextos laborales y escolares.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Prevención de riesgos",
        items: [
          "Ejemplificar conceptos básicos relacionados con la prevención de riesgos: enfermedad profesional, riesgo, accidente, accidentabilidad, acción insegura, condición insegura, medidas preventivas.",
          "Seleccionar el o los implementos de seguridad personal en el trabajo, de acuerdo con el tipo de riesgo existente.",
          "Interpretar señalética de prevención de riesgos en contextos laborales y escolares.",
          "Relacionar los conceptos de ergonomía y postura corporal con el concepto de salud laboral.",
          "Identificar los derechos de un trabajador en caso de sufrir un accidente laboral o de trayecto según Ley N° 16744.",
          "Identificar procedimientos de seguridad en situaciones de emergencia, por ejemplo, sismos, maremotos, incendios, emergencias climáticas, de acuerdo con las orientaciones del Mineduc y de la SENAPRED.",
        ],
      },
      {
        titulo: "Dominio 4.3 · Manejo de TIC",
        items: [
          "Seleccionar herramientas tecnológicas de acuerdo con sus características y propósito pedagógico, por ejemplo, para buscar o procesar información, comunicar resultados, instrucciones o ideas.",
          "Identificar resguardos a considerar para el uso responsable de tecnologías de información y comunicación, por ejemplo, privacidad de la información, veracidad y formalidad de las fuentes, en contextos pedagógicos.",
          "Seleccionar herramientas de comunicación y colaboración en línea de acuerdo con propósitos pedagógicos.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Currículum técnico-profesional y práctica pedagógica",
    corto: "Enseñanza",
    descripcion:
      "Estructura y enfoque de competencias del currículum de la Formación Diferenciada Técnico Profesional, gestión curricular, contextualización y análisis didáctico de los módulos de la especialidad de Pesquería.",
    hue: 310,
    icono: "graduation",
    temario: [
      {
        titulo:
          "Dominio 5.1 · Estructura y componentes del currículum de la Formación Diferenciada Técnico Profesional (FDTP)",
        items: [
          "Identificar instrumentos (Bases curriculares, programas de estudio, plan de estudio) y conceptos básicos (objetivo de aprendizaje, aprendizaje esperado, criterio de evaluación, entre otros) asociados al currículum de la FDTP, sus funciones e implicancias para la labor pedagógica.",
          "Identificar el nivel o rango de acción que tiene el docente respecto al desarrollo curricular en la FDTP (contextualización).",
        ],
      },
      {
        titulo: "Dominio 5.2 · Enfoque de competencias",
        items: [
          "Identificar las dimensiones de una competencia.",
          "Reconocer, en su redacción, aprendizajes esperados que responden a un enfoque de competencias laborales.",
          "Identificar los componentes de un objetivo de aprendizaje con enfoque de competencias laborales (desempeño observable, elementos de contexto, objeto, condición).",
        ],
      },
      {
        titulo: "Dominio 5.3 · Gestión curricular e implementación pedagógica",
        items: [
          "Identificar características del diseño curricular modular de la FDTP.",
          "Identificar, en situaciones dadas, estrategias propias de la gestión curricular, por ejemplo, desarrollo curricular, apropiación del currículum, contextualización, diagnóstico escolar, entre otros.",
          "Identificar, en una situación educativa o pedagógica, principios curriculares (progresión, pertinencia y relevancia) aplicados.",
          "Distinguir propósitos o sentidos de las contextualizaciones curricular y didáctica.",
          "Identificar y caracterizar distintas estrategias metodológicas disponibles para el aprendizaje en la FDTP.",
          "Seleccionar estrategias metodológicas de acuerdo con los aprendizajes a lograr.",
          "Identificar características o etapas del proceso de diseño de actividades de evaluación en la FDTP.",
          "Seleccionar instrumentos de evaluación de acuerdo con el aprendizaje esperado y al criterio de evaluación seleccionado.",
          "Identificar el rol del sector productivo en el proceso de diseño y contextualización curricular.",
          "Reconocer los componentes que se deben considerar para realizar un análisis didáctico de los módulos.",
        ],
      },
    ],
  },
];

/** Ejes de Servicios de Turismo (Educación Media Técnico Profesional): dominios del temario oficial 2026 del CPEIP. */
AREAS_EBS["servicios-turismo-tp"] = [
  {
    id: "institucionalidad-turistica",
    nombre: "Institucionalidad turística",
    corto: "Institucionalidad",
    descripcion:
      "Política nacional de turismo, organismos públicos y privados del sector y principales datos de la industria turística en Chile.",
    hue: 250,
    icono: "landmark",
    temario: [
      {
        titulo: "Dominio 1.1 · Política nacional en turismo y organismos",
        items: [
          "Identificar conceptos utilizados institucionalmente en Chile en el ámbito del turismo (SNASP, UNESCO, Subsecretaría de Turismo, Consejo de Monumentos Nacionales, entre otros).",
          "Identificar aspectos señalados como contexto y/o actores relevantes del turismo en Chile, descritos en la Estrategia Nacional de Turismo 2030.",
          "Identificar aspectos relevantes de los componentes estratégicos para el desarrollo del turismo en Chile, señalados en la Estrategia Nacional de Turismo 2030.",
          "Identificar características y/o perfiles de la demanda turística que se encuentran asociados a la oferta a nivel nacional, presentadas en diversas fuentes (informes estadísticos, SERNATUR, entre otros).",
          "Identificar la función de organismos públicos y privados en turismo relevantes a nivel nacional.",
          "Reconocer información relevante y actualizada sobre la industria turística nacional, reportada por instituciones gubernamentales (Ley 20.423; Subsecretaría de Turismo; Sernatur, entre otras).",
          "Reconocer información relevante y actualizada sobre la industria turística nacional, reportada por instituciones gremiales u organismos internacionales (OMT, ACHET, ACHITUR, entre otras).",
          "Reconocer las contribuciones de la Estrategia Nacional de Turismo 2030 a los objetivos de la Agenda de Desarrollo Sostenible 2030 de la ONU.",
        ],
      },
    ],
  },
  {
    id: "atencion-turistica",
    nombre: "Atención turística",
    corto: "Atención al turista",
    descripcion:
      "Estrategias de atención, gestión de quejas y manejo de situaciones especiales con turistas y clientes de servicios turísticos.",
    hue: 15,
    icono: "users",
    temario: [
      {
        titulo: "Dominio 2.1 · Estrategias de atención al turista",
        items: [
          "Reconocer acciones que favorecen la satisfacción del turista, considerando las necesidades del turista y las características de la situación.",
          "Reconocer acciones y/o pasos utilizados en la gestión de quejas de turistas, considerando las características de la situación.",
          "Reconocer conceptos relativos a la atención de clientes, los asociados a comunicación, satisfacción, entre otros.",
          "Reconocer acciones para atender turistas difíciles, que favorecen un adecuado manejo de la situación.",
          "Reconocer acciones propias de la atención turística, que favorecen un adecuado manejo de situaciones especiales.",
          "Describir acciones y/o pasos para la satisfacción de turistas y/o resolución de quejas, según una situación determinada.",
        ],
      },
    ],
  },
  {
    id: "sistemas-reserva",
    nombre: "Sistemas de reserva",
    corto: "Reservas",
    descripcion:
      "Codificación IATA, interpretación de itinerarios y cálculo de cobros por servicios en sistemas de reserva como Amadeus y Sabre.",
    hue: 200,
    icono: "barcode",
    temario: [
      {
        titulo: "Dominio 3.1 · Sistemas de reserva",
        items: [
          "Interpretar la codificación de acuerdo con la normativa IATA nacional e internacional y el alfabeto aeronáutico presentes en software de reserva (por ejemplo, ciudades, destinos, líneas aéreas, aeropuertos, etc.).",
          "Seleccionar servicios según los requerimientos de un cliente (itinerario, costos, diferencias horarias).",
          "Calcular cobros por servicios según condiciones de pago, aplicando conversión de monedas.",
          "Interpretar codificación común entre Amadeus y Sabre para dar respuesta a solicitudes de clientes.",
        ],
      },
    ],
  },
  {
    id: "productos-turisticos",
    nombre: "Productos turísticos",
    corto: "Productos turísticos",
    descripcion:
      "Requisitos de agencias de viajes y tour operadores, tipos de alojamiento, destinos y rutas turísticas de Chile, y diseño y comercialización de productos turísticos sustentables.",
    hue: 95,
    icono: "compass",
    temario: [
      {
        titulo: "Dominio 3.2 · Productos turísticos",
        items: [
          "Identificar requisitos para agencias de viajes señalados en la NCh 3068.",
          "Identificar requisitos para tour operadores señalados en la NCh 3067.",
          "Identificar características de diferentes tipos de alojamientos turísticos señalados en la NCh 2760.",
          "Identificar destinos turísticos y/o rutas turísticas relevantes en regiones de Chile (de acuerdo con instituciones tales como SNASP, UNESCO, Consejo de Monumentos Nacionales, Subsecretaría de Turismo, entre otros).",
          "Reconocer destinos turísticos y/o rutas turísticas relevantes para la actividad turística de intereses especiales.",
          "Reconocer características (geográficas, culturales, históricas u otras) usadas para describir una región, zona, territorio, atractivos, entre otras, entre las regiones de Chile.",
          "Identificar componentes de un producto turístico.",
          "Seleccionar productos turísticos basados en criterios de sustentabilidad (orientado por el Manual de buenas prácticas del sector turístico).",
          "Identificar características, pasos, métodos o criterios aplicables a la elaboración, comercialización, implementación o evaluación de un producto turístico.",
          "Identificar aspectos, criterios y/o etapas para certificarse con el sello de Turismo Sustentable, Sello S, y con el sello de Calidad Turística, Sello Q.",
          "Describir conceptos o nociones utilizadas para el desarrollo de productos turísticos asociados a su comercialización.",
          "Calcular el valor final de un producto turístico, considerando impuestos y ganancia esperada.",
          "Explicar la elaboración, comercialización o implementación de un producto turístico.",
          "Identificar requisitos para el diseño, comerciales y de marketing de productos turísticos según la NCh 3067/3068.",
          "Identificar errores en la elaboración, comercialización, implementación o evaluación de un producto turístico.",
          "Aplicar el Código de ética de turismo de la OMT a situaciones de producción, comercialización y/o implementación de productos turísticos.",
          "Interpretar estadísticas turísticas para la elaboración de un producto.",
          "Relacionar buenas prácticas asociadas a la sustentabilidad turística, contenidas en una descripción de una situación turística (oferta de programas, traslados, atención a consultas, guía a turistas, entre otras).",
        ],
      },
    ],
  },
  {
    id: "acompanamiento-turistico",
    nombre: "Acompañamiento turístico",
    corto: "Acompañamiento",
    descripcion:
      "Guiado de grupos turísticos en contextos urbanos y naturales, y seguridad, prevención de riesgos y primeros auxilios durante el tour.",
    hue: 350,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 4.1 · Guía de grupos turísticos",
        items: [
          "Identificar requisitos de certificación de guías de turismo contenidos en la NCh 2961 y/o 3092.",
          "Identificar acciones para guiar grupos de turistas en contextos urbanos de acuerdo con el propósito del tour.",
          "Interpretar simbología turística, mapas o planos, para el guiado de grupos.",
          "Identificar acciones para guiar grupos de turistas en contextos naturales o rurales de acuerdo con el propósito del tour, incluidos el turismo-aventura y actividades asociadas.",
          "Identificar requisitos y/o criterios de competencia de certificación de guías de turismo contenidos en la NCh 2950.",
          "Identificar contenidos abordados en los anexos de la NCh 2950.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Seguridad y prevención de riesgos",
        items: [
          "Identificar medidas de seguridad para el guiado de grupos turísticos, considerando el contexto.",
          "Identificar riesgos asociados a actividades turísticas específicas (tales como turismo aventura, deportes extremos, trekking u otras).",
          "Identificar protocolos o acciones para abordar situaciones de emergencia.",
          "Reconocer acciones a realizar para el manejo de imprevistos (conocimientos sobre activación de seguros de viajes, robo, pérdida de documentos, entre otros).",
          "Identificar la correcta aplicación de primeros auxilios dada la situación a atender.",
        ],
      },
    ],
  },
  {
    id: "ingles-turismo",
    nombre: "Inglés para el turismo",
    corto: "Inglés",
    descripcion:
      "Traducción y selección de frases en inglés para interactuar con turistas e informar sobre servicios, productos y operadores turísticos.",
    hue: 190,
    icono: "book",
    temario: [
      {
        titulo: "Dominio 5.1 · Interacciones con el turista",
        items: [
          "Traducir solicitudes básicas en inglés asociadas a la atención de turistas a partir de palabras o frases.",
          "Seleccionar frases en inglés que informen a clientes sobre los servicios y/o productos turísticos, hoteles o aeropuertos.",
          "Seleccionar frases en inglés para responder solicitudes de información turística realizadas en el mismo idioma (tal como la ubicación o descripción de atractivos y actividades, entre otros).",
          "Traducir documentos en inglés para la comunicación con operadores turísticos.",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de tecnologías de la información y la comunicación en la especialidad de Servicios de Turismo.",
    hue: 80,
    icono: "coins",
    temario: [
      {
        titulo:
          "Dominio 6.1 · Sustentabilidad ambiental en la especialidad de Servicios de Turismo",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 6.2 · Disposición al trabajo en la especialidad de Servicios de Turismo",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo:
          "Dominio 6.3 · Uso de tecnologías de la Información y Comunicación-TIC en la especialidad Servicios de Turismo",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  ENSENANZA("Servicios de Turismo"),
];

AREAS_EBS["vestuario-confeccion-textil-tp"] = [
  {
    id: "materiales-maquinaria",
    nombre: "Materiales textiles y maquinaria de confección",
    corto: "Materiales y máquinas",
    descripcion:
      "Fibras, telas e insumos textiles, su identificación y selección según el producto, y las máquinas de confección (recta, overlock, ojaladora, colleretera, elastiquera, entre otras), su mantenimiento, ajuste y uso seguro.",
    hue: 25,
    icono: "wrench",
    temario: [
      {
        titulo: "Dominio 1.1 · Materiales de la producción textil",
        items: [
          "Identificar tipos de fibra (naturales: minerales, vegetales y animales; químicas: artificiales y sintéticas) de acuerdo con sus características.",
          "Identificar las propiedades físicas y químicas de fibras y acabados textiles.",
          "Relacionar material textil, de acuerdo con un tipo y número de aguja determinado.",
          "Seleccionar insumos (agujas, hilos, cierres, botones, ojetillos, etc.) de acuerdo con un determinado producto textil.",
          "Seleccionar la tecnología de confección, de acuerdo con el material textil de un determinado producto.",
          "Reconocer el material textil de acuerdo con la información de la etiqueta de preservación de un determinado producto.",
          "Identificar el lenguaje técnico de materiales e insumos, por ejemplo, tipos de cierres, carros, etiquetas, hombreras, pasamanería, entre otros.",
          "Relacionar características de ligamentos y fibras en la construcción de un producto.",
          "Seleccionar textil de acuerdo con determinadas intervenciones (sublimación, plisado, gofrado, entre otros).",
        ],
      },
      {
        titulo: "Dominio 1.2 · Apresto a la maquinaria",
        items: [
          "Distinguir la función y las características de distintos tipos de maquinarias y sus accesorios (ojaladora, planchadora, overlock, entre otras).",
          "Identificar procedimientos de reposición de piezas e insumos en la maquinaria asociada a la confección (overlock, colleretera, elastiquera, máquina recta, ojaladora, entre otras).",
          "Determinar el plan de mantenimiento básico de máquinas de coser, máquinas de corte y planchado.",
          "Identificar recomendaciones de seguridad en un taller de confección de productos textiles.",
          "Identificar condiciones de planchado (preparación del equipo, niveles de agua, temperatura, humedad y elementos necesarios para desarrollar terminación), según tipo de tela y prenda.",
          "Identificar vocabulario asociado a la maquinaria y sus accesorios (máquina recta, caracol, entre otros).",
          "Identificar el procedimiento de ajuste de la maquinaria de acuerdo con la tarea a realizar (elastiquera, ojaladora, botonera, caracol, entre otras).",
        ],
      },
    ],
  },
  {
    id: "diseno-patronaje",
    nombre: "Diseño, dibujo plano y patronaje",
    corto: "Diseño y patronaje",
    descripcion:
      "Dibujo plano y fichas técnicas de productos textiles y de vestuario, y patronaje: moldaje, transformaciones, escalado y control de calidad del molde.",
    hue: 335,
    icono: "pen",
    temario: [
      {
        titulo: "Dominio 2.1 · Dibujo plano y fichas técnicas",
        items: [
          "Determinar la valorización de líneas de un dibujo plano para la confección de un producto textil o de vestuario.",
          "Asociar el dibujo plano de un producto textil o de vestuario de acuerdo con morfología y proporciones del diseño.",
          "Reconocer diferentes detalles de diseño del producto textil y de vestuario.",
          "Identificar la funcionalidad de los programas digitales de dibujo plano (Illustrator, Kaledo Style, entre otros).",
          "Identificar información necesaria en un tipo de ficha técnica determinada (identificación del producto, codificación, etc.).",
          "Identificar el propósito de los diferentes tipos de fichas técnicas, de acuerdo con el producto.",
          "Identificar el proceso de despiece de un modelo para la elaboración de una ficha específica de corte, tizado o modelaje.",
          "Seleccionar un set de fichas técnicas, según los requerimientos de la producción de un producto textil determinado.",
        ],
      },
      {
        titulo: "Dominio 2.2 · Patronaje",
        items: [
          "Identificar los procesos de toma de medidas de un usuario de acuerdo con el modelo a desarrollar.",
          "Determinar procedimientos de moldaje para el desarrollo de un modelo base de un determinado producto textil o de vestuario.",
          "Identificar el proceso de transformación de un modelo base de un determinado producto textil o de vestuario.",
          "Identificar el proceso de prueba de calce de un determinado formato de prenda.",
          "Detectar fallas o errores en el proceso de patronaje de un producto textil, de acuerdo con lo establecido en la ficha técnica (control de calidad).",
          "Proponer soluciones a fallas encontradas en los moldes de productos textiles (control de calidad).",
          "Identificar la funcionalidad de los programas digitales para la elaboración y transformación de modelos bases (Lectra, Gerber, Investrónica).",
          "Reconocer diferentes formatos de prenda (blusa, polera, body, etc.).",
          "Identificar el despiece de un modelo para iniciar el proceso de escalado de las piezas que lo componen.",
          "Identificar el tallaje de una prenda de vestir, de acuerdo con su materialidad y la información contenida en la ficha técnica, para desarrollar escalado del modelo.",
          "Seleccionar la progresión de talla para el desarrollo de un escalado de acuerdo con la materialidad.",
          "Identificar especificaciones técnicas de las piezas que componen el modelo.",
          "Identificar el proceso de despiece del modelo para el desarrollo de plantillas.",
        ],
      },
    ],
  },
  {
    id: "confeccion",
    nombre: "Tendido, corte, armado y terminaciones",
    corto: "Confección",
    descripcion:
      "Tendido, tizado y corte de tela, y armado y terminaciones de productos textiles y de vestuario, incluyendo secuencias de montaje, normativa de etiquetado y control de calidad de la confección.",
    hue: 190,
    icono: "boxes",
    temario: [
      {
        titulo: "Dominio 3.1 · Tendido, tizado y corte de tela",
        items: [
          "Identificar tipos de tendido, según material textil y orden de corte (extendido, doblado, empalmado o tubular).",
          "Determinar la cantidad de capas a tender por talla, según orden de corte.",
          "Detectar errores presentes en el procedimiento del tendido de tela.",
          "Identificar ubicación de plantillas de molde, según hilo, calce y piquetes para realizar tizado.",
          "Identificar recomendaciones de seguridad personal para procedimientos de corte de tela.",
          "Identificar la máquina de corte adecuada para el espesor del tendido.",
          "Identificar piezas de acuerdo con la orden de corte y normas establecidas para su correcto foliado.",
          "Aplicar control de calidad a materiales previos al corte del producto a construir.",
        ],
      },
      {
        titulo: "Dominio 3.2 · Armado y terminaciones",
        items: [
          "Establecer la secuencia de montaje de determinado producto textil (procedimientos de confección textil).",
          "Identificar pasos dentro de una secuencia de operaciones de confección para el armado de productos textiles o de vestuario, de acuerdo con especificaciones técnicas (FT).",
          "Identificar pasos dentro de una secuencia de operaciones de terminación (botonera, ojaladora, etc.) de productos textiles o de vestuario, de acuerdo con especificaciones técnicas (FT).",
          "Determinar procesos de terminación para determinadas prendas.",
          "Identificar la normativa de etiquetado de un determinado producto textil (Decreto 26/95).",
          "Detectar errores presentes en el procedimiento de confección (terminaciones) de productos textiles (control de calidad).",
          "Proponer soluciones a fallas encontradas en la confección de productos textiles (control de calidad).",
          "Reconocer diferentes detalles de terminación en productos de vestuario (prendas: cuellos, escotes, ruedos, mangas, bolsillos, vivos, bordados, canesús, pliegues, tablas, etc.) y textiles (faldones, cortinas, entre otros).",
        ],
      },
    ],
  },
  {
    id: "genericas",
    nombre: "Competencias genéricas de la especialidad",
    corto: "Genéricas",
    descripcion:
      "Sustentabilidad ambiental, disposición al trabajo y uso de tecnologías de la información y comunicación aplicadas al contexto laboral de Vestuario y Confección Textil.",
    hue: 80,
    icono: "shield",
    temario: [
      {
        titulo: "Dominio 4.1 · Sustentabilidad ambiental",
        items: [
          "Identificar principios y conceptos relativos a eficiencia energética y su aplicación en contextos laborales de su especialidad.",
          "Identificar ejemplos de uso eficiente de recursos y materias primas en situaciones laborales de su especialidad.",
          "Identificar buenas prácticas en el manejo de desechos y residuos en contextos laborales, evaluando el cumplimiento de protocolos y normativa ambiental, en la especialidad.",
          "Reconocer prácticas sustentables en el contexto laboral de su especialidad y el impacto de su trabajo en el ámbito social y económico de su localidad.",
        ],
      },
      {
        titulo: "Dominio 4.2 · Disposición al trabajo",
        items: [
          "Seleccionar acciones para orientar a sus estudiantes en el desarrollo de tareas prolijas y el cumplimiento de estándares de calidad en procesos propios de contextos laborales de la especialidad, de acuerdo con manuales, protocolos, orientaciones, normativas, legislación y otras fuentes pertinentes.",
          "Identificar oportunidades de trabajo en equipo en contextos laborales que favorecen tareas, procesos, procedimientos o productos de su especialidad.",
          "Identificar problemas que pueden tener sus estudiantes, en contextos laborales y productivos pertinentes a las funciones de la especialidad, orientando la búsqueda de alternativas o soluciones para resolverlos.",
        ],
      },
      {
        titulo: "Dominio 4.3 · Uso de TIC",
        items: [
          "Seleccionar diversas herramientas tecnológicas pertinentes al objetivo de aprendizaje técnico en contextos laborales de su especialidad.",
          "Seleccionar herramientas de colaboración y comunicación en línea, de acuerdo con el propósito definido, como coordinar el trabajo en equipo, intercambiar ideas, ejercitar, modelar actividades propias de contextos laborales, en la enseñanza-aprendizaje de su especialidad.",
        ],
      },
    ],
  },
  {
    id: "ensenanza",
    nombre: "Currículum, enseñanza y evaluación EMTP",
    corto: "Enseñanza",
    descripcion:
      "Currículum de la EMTP en la especialidad, estrategias de enseñanza-aprendizaje y evaluación para el aprendizaje en Vestuario y Confección Textil.",
    hue: 310,
    icono: "graduation",
    temario: [
      {
        titulo: "Dominio 5.1 · Currículum de EMTP en la especialidad",
        items: [
          "Identificar en los instrumentos curriculares de la EMTP (Bases y Programas), sus fundamentos, conceptos básicos, estructura, componentes y funciones, en el marco de la enseñanza-aprendizaje de la especialidad.",
          "Reconocer componentes del currículum a considerar en el diseño de la enseñanza (análisis didáctico) de los módulos de la especialidad.",
        ],
      },
      {
        titulo: "Dominio 5.2 · Estrategias para la enseñanza-aprendizaje",
        items: [
          "Seleccionar variadas estrategias para representar, modelar, organizar y explicar conocimientos y procedimientos en la enseñanza-aprendizaje de la especialidad, que favorezcan el desarrollo de competencias de los y las estudiantes.",
          "Seleccionar estrategias metodológicas, actividades y/o procedimientos pertinentes a aprendizajes esperados de la especialidad.",
          "Identificar conocimientos y habilidades previas para el logro de objetivos de aprendizaje de la especialidad.",
          "Seleccionar estrategias pertinentes para que sus estudiantes conecten lo aprendido (conocimientos y habilidades) con nuevos aprendizajes de la especialidad.",
          "Identificar errores comunes y dificultades recurrentes de sus estudiantes en el logro de aprendizajes específicos de la especialidad y seleccionar estrategias para abordarlas.",
          "Reconocer en diversas interacciones pedagógicas, formas precisas y rigurosas de responder consultas, presentar conocimientos y procedimientos, utilizando los conceptos técnicos de la especialidad, de manera pertinente.",
          "Seleccionar recursos pertinentes al logro de determinados objetivos de aprendizaje de la especialidad, para el desarrollo de competencias en sus estudiantes.",
        ],
      },
      {
        titulo: "Dominio 5.3 · Evaluación para el aprendizaje",
        items: [
          "Seleccionar actividades e instrumentos de evaluación para un determinado propósito y momento del proceso de enseñanza-aprendizaje de la especialidad.",
          "Identificar criterios e indicadores de evaluación pertinentes para monitorear el logro de aprendizajes y retroalimentar a estudiantes de la especialidad.",
          "Reconocer prácticas de retroalimentación pertinentes para el logro de aprendizajes específicos, de acuerdo con criterios y sus indicadores, en el marco de desarrollo de competencias en la especialidad.",
          "Identificar, a partir de evidencia de evaluaciones, logros o aspectos por lograr de estudiantes frente a un determinado aprendizaje.",
          "Seleccionar propuestas de ajustes al proceso de enseñanza-aprendizaje, coherentes con las evidencias de aprendizaje o resultados de evaluaciones en la especialidad.",
          "Fundamentar ajustes al proceso de enseñanza-aprendizaje, en función de su pertinencia con las evidencias de resultados de evaluaciones, en un contexto específico de la especialidad.",
        ],
      },
    ],
  },
];
