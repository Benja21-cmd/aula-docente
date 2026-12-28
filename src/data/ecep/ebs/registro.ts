import type { Area } from "../areas";
import { AREAS_EBS } from "./areas";

/** Especialidades de Educación Básica de segundo ciclo (y Parvularia, que usa el mismo formato): todas comparten la misma estructura de datos. */
export interface EbsInfo {
  /** Identificador de la especialidad (el que se guarda en la URL y en el almacenamiento). */
  id: string;
  /** Carpeta de datos (src/data/ecep/ebs/<slug>) y de imágenes (public/ecep/eb-<slug>). */
  slug: string;
  /** Prefijo de los identificadores de sus preguntas (<prefijo>-<año>-<n>). */
  prefijo: string;
  /** Ya trae explicaciones paso a paso redactadas. */
  explicaciones: boolean;
  /** Aviso bajo la lista de pruebas por año (por ejemplo, años que no se cargan porque repiten otra prueba). */
  avisoPruebas?: string;
}

export const EBS: EbsInfo[] = [
  {
    id: "construccion-tp",
    slug: "construccion-tp",
    prefijo: "tco",
    explicaciones: true,
  },
  {
    id: "muebles-terminaciones-madera-tp",
    slug: "muebles-terminaciones-madera-tp",
    prefijo: "tmu",
    explicaciones: true,
  },
  {
    id: "construcciones-metalicas-tp",
    slug: "construcciones-metalicas-tp",
    prefijo: "tcm",
    explicaciones: true,
  },
  {
    id: "montaje-industrial-tp",
    slug: "montaje-industrial-tp",
    prefijo: "tmo",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas todas las pruebas disponibles de esta especialidad: 2017 a 2023 (no existe prueba 2024). Las pruebas 2019 a 2021 comparten el mismo cuadernillo de preguntas específicas (1 a 45), y las de 2022 y 2023 son exactamente la misma prueba repetida (mismo cuadernillo y misma planilla de claves).",
  },
  {
    id: "conectividad-redes-tp",
    slug: "conectividad-redes-tp",
    prefijo: "tcr",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas y auditadas todas las pruebas disponibles de esta especialidad: 2017 a 2022 y 2024. No hay prueba 2023 de esta especialidad.",
  },
  {
    id: "atencion-parvulos-tp",
    slug: "atencion-parvulos-tp",
    prefijo: "tap",
    explicaciones: true,
  },
  { id: "electricidad-tp", slug: "electricidad-tp", prefijo: "tel", explicaciones: true },
  { id: "electronica-tp", slug: "electronica-tp", prefijo: "tec", explicaciones: true },
  { id: "alimentos-tp", slug: "alimentos-tp", prefijo: "tal", explicaciones: true },
  {
    id: "explotacion-minera-tp",
    slug: "explotacion-minera-tp",
    prefijo: "tmi",
    explicaciones: true,
  },
  { id: "forestal-tp", slug: "forestal-tp", prefijo: "tfo", explicaciones: true },
  { id: "gastronomia-tp", slug: "gastronomia-tp", prefijo: "tga", explicaciones: true },
  { id: "grafica-tp", slug: "grafica-tp", prefijo: "tgr", explicaciones: true },
  {
    id: "instalaciones-sanitarias-tp",
    slug: "instalaciones-sanitarias-tp",
    prefijo: "tis",
    explicaciones: true,
  },
  {
    id: "mecanica-automotiz-tp",
    slug: "mecanica-automotiz-tp",
    prefijo: "mau",
    explicaciones: true,
  },
  {
    id: "mecanica-de-aeronaves-tp",
    slug: "mecanica-de-aeronaves-tp",
    prefijo: "mae",
    explicaciones: true,
  },
  {
    id: "mecanica-industrial-tp",
    slug: "mecanica-industrial-tp",
    prefijo: "mei",
    explicaciones: true,
  },
  {
    id: "contabilidad-tp",
    slug: "contabilidad-tp",
    prefijo: "tcn",
    explicaciones: true,
    avisoPruebas:
      "No hay prueba 2021 porque es exactamente la misma de 2020: mismo cuadernillo y mismas claves.",
  },
  {
    id: "quimica-industrial-tp",
    slug: "quimica-industrial-tp",
    prefijo: "tqi",
    explicaciones: true,
  },
  {
    id: "agropecuaria-agricultura-tp",
    slug: "agropecuaria-agricultura-tp",
    prefijo: "agag",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas todas las pruebas disponibles de esta especialidad: 2017 a 2024. Las pruebas de 2022 y 2023 tienen solo 42 preguntas oficiales (no 60).",
  },
  {
    id: "acuicultura-tp",
    slug: "acuicultura-tp",
    prefijo: "acui",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas todas las pruebas disponibles de esta especialidad: 2017 a 2024. Las pruebas de 2022 y 2023 son exactamente la misma prueba repetida (mismo cuadernillo y misma planilla de claves) y tienen solo 42 preguntas oficiales (no 60). La pregunta 21 de 2021 no tiene puntaje porque su imagen original quedó incompleta.",
  },
  {
    id: "agropecuaria-vitivinicola-tp",
    slug: "agropecuaria-vitivinicola-tp",
    prefijo: "agvi",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas todas las pruebas disponibles de esta especialidad: 2017 a 2024. La prueba de 2023 tiene solo 42 preguntas oficiales (no 60).",
  },
  {
    id: "agropecuaria-pecuaria-tp",
    slug: "agropecuaria-pecuaria-tp",
    prefijo: "agpe",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas las pruebas de 2017 a 2023 (la de 2022 tiene 47 preguntas oficiales y la de 2023 tiene 42, no 60). Falta 2024: el material entregado no incluye su planilla de claves. Están cargadas todas las explicaciones paso a paso de esas pruebas.",
  },
  {
    id: "asistencia-geologia-tp",
    slug: "asistencia-geologia-tp",
    prefijo: "asge",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas todas las pruebas disponibles de esta especialidad: 2017 a 2024. Las pruebas de 2022 y 2023 tienen solo 42 preguntas oficiales (no 60).",
  },
  {
    id: "atencion-enfermeria-tp",
    slug: "atencion-enfermeria-tp",
    prefijo: "aten",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas todas las pruebas disponibles de esta especialidad: 2017 a 2024. Las pruebas de 2022 y 2023 tienen solo 42 preguntas oficiales (no 60).",
  },
  {
    id: "metalurgia-extractiva-tp",
    slug: "metalurgia-extractiva-tp",
    prefijo: "tme",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas todas las pruebas disponibles de esta especialidad: 2017 a 2022 y 2024 (2022 tiene 42 preguntas oficiales, no 60). La prueba 2023 aún no está cargada: el archivo entregado para ese año es una copia idéntica del de 2022, y falta el cuadernillo correcto.",
  },
  {
    id: "refrigeracion-climatizacion-tp",
    slug: "refrigeracion-climatizacion-tp",
    prefijo: "trc",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas las pruebas de 2017 a 2021 y la de 2024, todas con su explicación (la de 2021 quedó con 59 preguntas, ya que la clave oficial entregada no incluye la respuesta de la pregunta 60). No existen las pruebas 2022 ni 2023.",
  },
  { id: "lenguaje-basica", slug: "lenguaje", prefijo: "ebl", explicaciones: true },
  { id: "matematica-basica", slug: "matematica", prefijo: "ebm", explicaciones: true },
  { id: "ciencias-basica", slug: "ciencias", prefijo: "ebc", explicaciones: true },
  { id: "historia-basica", slug: "historia", prefijo: "ebh", explicaciones: false },
  { id: "edfisica-basica", slug: "edfisica", prefijo: "ebe", explicaciones: false },
  { id: "artes-basica", slug: "artes", prefijo: "eba", explicaciones: false },
  {
    id: "ingles-basica",
    slug: "ingles",
    prefijo: "ebi",
    explicaciones: false,
    avisoPruebas:
      "Aquí faltan 2022 y 2023 porque son exactamente la misma prueba de 2021: mismo cuadernillo, mismos audios y mismas claves.",
  },
  { id: "musica-basica", slug: "musica", prefijo: "ebu", explicaciones: true },
  { id: "frances-basica", slug: "frances", prefijo: "ebf", explicaciones: false },
  { id: "tecnologia-basica", slug: "tecnologia", prefijo: "ebt", explicaciones: true },
  {
    id: "religion-catolica-basica",
    slug: "religion-catolica",
    prefijo: "ebk",
    explicaciones: true,
  },
  {
    id: "religion-evangelica-basica",
    slug: "religion-evangelica",
    prefijo: "ebv",
    explicaciones: true,
  },
  { id: "parvularia", slug: "parvularia", prefijo: "epp", explicaciones: true },
  {
    id: "artes-visuales-media",
    slug: "artes-visuales-media",
    prefijo: "mav",
    explicaciones: true,
  },
  { id: "biologia-media", slug: "biologia-media", prefijo: "mbi", explicaciones: true },
  {
    id: "ciencia-ciudadania-media",
    slug: "ciencia-ciudadania-media",
    prefijo: "mcc",
    explicaciones: true,
  },
  { id: "filosofia-media", slug: "filosofia-media", prefijo: "mfl", explicaciones: true },
  { id: "fisica-media", slug: "fisica-media", prefijo: "mfs", explicaciones: true },
  { id: "frances-media", slug: "frances-media", prefijo: "mfr", explicaciones: true },
  { id: "historia-media", slug: "historia-media", prefijo: "mhi", explicaciones: true },
  { id: "ingles-media", slug: "ingles-media", prefijo: "min", explicaciones: true },
  { id: "musica-media", slug: "musica-media", prefijo: "mmu", explicaciones: true },
  { id: "quimica-media", slug: "quimica-media", prefijo: "mqu", explicaciones: true },
  {
    id: "religion-catolica-media",
    slug: "religion-catolica-media",
    prefijo: "mrc",
    explicaciones: true,
  },
  {
    id: "religion-evangelica-media",
    slug: "religion-evangelica-media",
    prefijo: "mre",
    explicaciones: true,
  },
  { id: "tecnologia-media", slug: "tecnologia-media", prefijo: "mte", explicaciones: true },
  { id: "edfisica-media", slug: "edfisica-media", prefijo: "mef", explicaciones: true },
  {
    id: "educacion-ciudadana-media",
    slug: "educacion-ciudadana-media",
    prefijo: "mec",
    explicaciones: true,
  },
  {
    id: "dea-especial",
    slug: "dea-especial",
    prefijo: "edd",
    explicaciones: true,
  },
  {
    id: "discapacidad-intelectual",
    slug: "discapacidad-intelectual",
    prefijo: "edi",
    explicaciones: true,
  },
  {
    id: "discapacidad-auditiva",
    slug: "discapacidad-auditiva",
    prefijo: "eda",
    explicaciones: true,
  },
  {
    id: "discapacidad-visual",
    slug: "discapacidad-visual",
    prefijo: "edv",
    explicaciones: true,
  },
  {
    id: "discapacidad-multiple",
    slug: "discapacidad-multiple",
    prefijo: "edm",
    explicaciones: true,
  },
  {
    id: "tel-especial",
    slug: "tel-especial",
    prefijo: "edt",
    explicaciones: true,
  },
  {
    id: "telecomunicaciones-tp",
    slug: "telecomunicaciones-tp",
    prefijo: "tte",
    explicaciones: true,
  },
  {
    id: "tea-especial",
    slug: "tea-especial",
    prefijo: "eds",
    explicaciones: true,
  },
  {
    id: "servicios-hoteleria-tp",
    slug: "servicios-hoteleria-tp",
    prefijo: "tsh",
    explicaciones: true,
    avisoPruebas:
      "Las pruebas 2022 y 2023 tienen 42 preguntas, ya que así fueron publicadas oficialmente.",
  },
  {
    id: "dibujo-tecnico-tp",
    slug: "dibujo-tecnico-tp",
    prefijo: "tdt",
    explicaciones: true,
  },
  {
    id: "operaciones-portuarias-tp",
    slug: "operaciones-portuarias-tp",
    prefijo: "top",
    explicaciones: true,
  },
  {
    id: "tripulante-naves-mercantes-tp",
    slug: "tripulante-naves-mercantes-tp",
    prefijo: "ttn",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas y auditadas todas las pruebas disponibles de esta especialidad: 2017 a 2021 (la de 2021 tiene solo 18 preguntas, ya que así fue publicada la prueba oficial de ese año). No hay pruebas oficiales de años posteriores.",
  },
  {
    id: "pesqueria-tp",
    slug: "pesqueria-tp",
    prefijo: "tpq",
    explicaciones: true,
    avisoPruebas:
      "Por ahora está cargada y auditada la prueba 2024, la única disponible para esta especialidad.",
  },
  {
    id: "servicios-turismo-tp",
    slug: "servicios-turismo-tp",
    prefijo: "tst",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas las pruebas de 2017 a 2024 (2022 y 2023 tienen 42 preguntas oficiales, no 60). Están cargadas todas las explicaciones paso a paso de esas pruebas.",
  },
  {
    id: "programacion-tp",
    slug: "programacion-tp",
    prefijo: "tpr",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas las pruebas de 2017 a 2024 (2022 y 2023 tienen 42 preguntas oficiales, no 60). Están cargadas todas las explicaciones paso a paso de esas pruebas. La prueba de 2021 quedó bastante incompleta (28 de 60 preguntas): el resto no se pudo extraer de forma confiable del PDF original ni como texto ni como imagen.",
  },
  {
    id: "vestuario-confeccion-textil-tp",
    slug: "vestuario-confeccion-textil-tp",
    prefijo: "tvt",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas las pruebas de 2017 a 2024 (2022 y 2023 tienen 42 preguntas oficiales, no 60). Todas las preguntas tienen su explicación paso a paso.",
  },
  {
    id: "mapuzungun-basica",
    slug: "lengua-indigena-mapuzungun",
    prefijo: "ebz",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas las pruebas 2021 y 2024. Las pruebas de 2021, 2022 y 2023 son exactamente la misma: mismo cuadernillo, mismos audios y mismas claves, por eso aquí aparece una sola vez como 2021. Todas las preguntas tienen su explicación; en las de audio se explica con la clave oficial, la gramática y el contexto cultural.",
  },
  {
    id: "aymara-basica",
    slug: "lengua-indigena-aymara",
    prefijo: "ebq",
    explicaciones: true,
    avisoPruebas:
      "Las pruebas de 2021, 2022 y 2023 son la misma: mismos audios, mismas claves y las mismas preguntas (solo cambia la diagramación de una de ellas), por eso aquí aparece una sola vez como 2021. Todas las preguntas tienen su explicación; en las de audio se explica con la clave oficial, la gramática y el contexto cultural.",
  },
  {
    id: "lenguaje-epja-basica",
    slug: "lenguaje-epja-basica",
    prefijo: "epl",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas las pruebas 2017, 2018, 2019, 2020, 2021, 2023 y 2024 (no existe la de 2022). Se incluyen solo las preguntas cerradas con clave oficial: las dos preguntas abiertas de 2017 a 2020 no se cargan. Todas las preguntas tienen su explicación. Es normal que algunas preguntas se repitan entre años, porque las pruebas reutilizan ítems.",
  },
  {
    id: "matematica-epja-basica",
    slug: "matematica-epja-basica",
    prefijo: "epm",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas las pruebas 2017, 2018, 2019, 2020, 2021, 2022 y 2024. La de 2023 es idéntica a la de 2022 (mismas preguntas y claves), por eso aparece una sola vez como 2022. Se incluyen solo las preguntas cerradas con clave oficial: las dos preguntas abiertas de 2017 a 2020 no se cargan. Es normal que algunas preguntas se repitan entre años, porque las pruebas reutilizan ítems.",
  },
  {
    id: "ciencias-epja-basica",
    slug: "ciencias-epja-basica",
    prefijo: "epc",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas las pruebas 2017, 2018, 2019, 2020, 2021, 2022 y 2024. La de 2023 es idéntica a la de 2022 (mismas preguntas y claves), por eso aparece una sola vez como 2022. Se incluyen solo las preguntas cerradas con clave oficial: las preguntas abiertas de 2017 a 2019 no se cargan. Es normal que algunas preguntas se repitan entre años, porque las pruebas reutilizan ítems.",
  },
  {
    id: "lenguaje-epja-media",
    slug: "lenguaje-epja-media",
    prefijo: "epg",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas las pruebas 2017, 2018, 2019, 2020, 2021, 2022 y 2024. La de 2023 es idéntica a la de 2022 (mismas preguntas y claves), por eso aparece una sola vez como 2022. Se incluyen solo las preguntas cerradas con clave oficial: las preguntas abiertas de 2017 a 2019 no se cargan. Es normal que algunas preguntas se repitan entre años, porque las pruebas reutilizan ítems.",
  },
  {
    id: "matematica-epja-media",
    slug: "matematica-epja-media",
    prefijo: "epa",
    explicaciones: true,
    avisoPruebas:
      "Están cargadas las pruebas 2017, 2018, 2019, 2020, 2021, 2022 y 2024. La de 2023 es idéntica a la de 2022 (mismas preguntas y claves), por eso aparece una sola vez como 2022. Se incluyen solo las preguntas cerradas con clave oficial: las preguntas abiertas no se cargan. En 2021-02, 2021-03 y 2021-05 la planilla oficial no coincide con su enunciado y se corrigió (cada una lo indica al pie de la pregunta); 2024-19, 2024-51 y 2024-52 tienen un error en el enunciado o en la clave oficial y no puntúan. Es normal que algunas preguntas se repitan entre años, porque las pruebas reutilizan ítems.",
  },
];

export const ebsPorId = (id: string): EbsInfo | undefined => EBS.find((e) => e.id === id);

/** Especialidad de segundo ciclo a la que pertenece una pregunta, según el prefijo de su id. */
export const ebsDePregunta = (id: string): EbsInfo | undefined =>
  EBS.find((e) => id.startsWith(`${e.prefijo}-`));

export const areasEbs = (info: EbsInfo): Area[] => AREAS_EBS[info.slug] ?? [];
