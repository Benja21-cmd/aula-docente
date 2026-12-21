# Informe de carga — Servicios de Turismo TP

## Resumen

| Año  | Preguntas | Transcritas | Corregidas vs. clave oficial | Dudas de clave | Explicaciones |
| ---- | --------- | ----------- | ---------------------------- | -------------- | ------------- |
| 2017 | 60        | 60          | 1 (ver abajo)                | 0              | 60            |
| 2018 | 60        | automática  | —                            | —              | —             |
| 2019 | 60        | automática  | —                            | —              | —             |
| 2020 | 60        | automática  | —                            | —              | —             |
| 2021 | 60        | automática  | —                            | —              | —             |
| 2022 | 42        | automática  | —                            | —              | —             |
| 2023 | 42        | automática  | —                            | —              | —             |
| 2024 | 60        | automática  | —                            | —              | —             |

**Total: 444 preguntas (2017 a 2024).** Los años 2018–2024 se agregaron en una sesión posterior (ver
sección "Carga de los años 2018-2024" más abajo); sus explicaciones paso a paso quedan pendientes.

## Qué se hizo en esta sesión (especialidad nueva, año 2017)

- Se creó la especialidad `servicios-turismo-tp` (slug `servicios-turismo-tp`, prefijo `tst`) desde
  cero: no existía banco, imágenes ni registro previos.
- **Transcripción**: el cuadernillo 2017 (40 páginas) se rasterizó con `pdftoppm -png -r 150`
  (1275×1650 px, igual escala que el resto del sitio) y se extrajo texto con `pdftotext -layout`
  para agilizar la transcripción de enunciados y alternativas. Las 60 preguntas se transcribieron
  íntegramente, preservando subrayados del original con `<u>...</u>` (verificado visualmente página
  por página).
- **Recorte de imágenes**: se construyó un script de detección automática de preguntas
  (`crop.py`) que ubica la numeración de cada pregunta en el margen izquierdo de cada página y
  recorta cada enunciado a ancho completo de página; los 60 recortes de pregunta
  (`public/ecep/eb-servicios-turismo-tp/q/2017-NN.webp`) se generaron sin ajuste manual. Además se
  recortaron y verificaron visualmente 9 figuras/tablas (`f/2017-NN.webp`) para las preguntas con
  gráficos, avisos publicitarios, tarifarios o imágenes (13, 17, 20, 21, 22, 24, 30, 39, 42).
- **Preguntas compartidas entre especialidades**: las preguntas 46–60 (módulo genérico EMTP 2017)
  se contrastaron con el banco ya existente de `servicios-hoteleria-tp` del mismo año, confirmando
  coincidencia textual y de clave exacta; esto validó la transcripción propia y sirvió para fijar el
  eje (`genericas`/`ensenanza`) de esas 15 preguntas.
- **Explicaciones**: se redactaron las 60 explicaciones siguiendo el formato de
  `docs/explicaciones.md` (análisis del problema, justificación de la alternativa correcta, análisis
  de las cuatro alternativas en tabla, y regla para recordar), con contenido específico de cada
  pregunta (cálculo de precios con exención de IVA a turistas extranjeros, codificación IATA y
  husos horarios, primeros auxilios, normativa sectorial chilena, entre otros). Un script de
  verificación automática confirmó que la letra marcada como correcta en cada explicación coincide
  con el campo `c` del banco (0 discrepancias tras corregir 4 errores propios de transcripción
  detectados en la verificación).

## Auditoría de la clave oficial

Cada una de las 60 preguntas se resolvió de forma independiente antes de comparar contra la clave
oficial (`..._claves.pdf` de 2017). Se encontró **una corrección real**, documentada con `obs` en el
banco según el formato exigido:

- **Pregunta 17** (tarifario aéreo, viaje de negocios de tres días, clase económica, tarifa más
  barata): la clave oficial marca el vuelo 004 (US$ 280, alternativa D). Al modelar la restricción
  de "mínima estadía" de cada tarifa contra un viaje de tres días, se determinó que la tarifa más
  barata del tarifario (vuelo 003, US$ 235) exige una estadía mínima de 4 días, que el viaje de tres
  días no cumple, por lo que esa opción queda descartada; la siguiente tarifa más barata que sí
  cumple su mínima estadía (2 días) es la del vuelo 001 (US$ 264, alternativa A). Se corrigió `c` a
  la alternativa A y se agregó la nota: *"DeProfe cambió esta respuesta: para un viaje de tres días
  la tarifa más barata disponible es la del vuelo 001 (US$ 264), ya que su mínima estadía (2) sí se
  cumple con el viaje, mientras que el vuelo 003 (el más barato del tarifario, US$ 235) exige una
  estadía mínima de 4 días que el viaje no alcanza a cumplir, por lo que la alternativa correcta es
  A, no la D de la planilla oficial."*

No se encontraron más discrepancias claras entre el razonamiento propio y la clave oficial. Se dejó
constancia interna (sin modificar la clave) en dos preguntas donde se consideró más de una
interpretación razonable antes de optar por mantener la clave oficial:

- **Pregunta 2** (definición legal de "área turística" según la Ley 20.423): se evaluó inicialmente
  la alternativa D antes de confirmar, revisando la definición legal completa, que la alternativa C
  de la clave oficial es la correcta (ambas categoría y jerarquía varían, no solo una de ellas).
- **Pregunta 5** (criterio que distingue un camping sustentable): se evaluó tanto la alternativa C
  (separación de desechos) como la D (accesos para personas con discapacidad, que es la de la clave
  oficial); ambas son prácticas sustentables válidas según el Manual de Buenas Prácticas de
  Sernatur, pero no se encontró evidencia decisiva contra la clave oficial (que incorpora la
  dimensión social/inclusión de la sustentabilidad), por lo que se mantuvo sin cambios.

## Registro de la especialidad (completado en esta sesión)

- `src/data/ecep/ebs/registro.ts`: se agregó la entrada de `servicios-turismo-tp` (prefijo `tst`,
  `explicaciones: true`), con `avisoPruebas` indicando que solo 2017 está cargada por ahora.
- `src/data/ecep/ebs/areas.ts`: se agregaron 8 ejes temáticos nuevos (`AREAS_EBS["servicios-turismo-tp"]`)
  construidos a partir del Temario ECEP 2026 oficial de Servicios de Turismo (7 dominios):
  `institucionalidad-turistica`, `atencion-turistica`, `sistemas-reserva`, `productos-turisticos`,
  `acompanamiento-turistico`, `ingles-turismo`, `genericas` (dominio 6) y `ensenanza` (dominio 7,
  mediante el helper reutilizable `ENSENANZA("Servicios de Turismo")`). Todos los íconos usados ya
  existían en la unión de tipos `Area["icono"]` y en `iconosEje.ts`, por lo que no fue necesario
  agregar ninguno nuevo.
- `src/data/specialties.ts`: se agregó la especialidad con `resumen: { preguntas: 60, desde: 2017,
hasta: 2017, ejes: 8 }`, `active: true`.
- `src/data/niveles.ts`: se quitó "Servicios de Turismo" de `PROXIMAMENTE.tp`.
- `src/data/ecep/explicaciones.test.ts`: se agregó el import del banco, el `import.meta.glob` de
  explicaciones y la llamada `revisar(...)` correspondiente a la nueva especialidad.
- `src/data/catalog.test.ts`: se agregó el caso especial `prefijo === "tst" ? 2017` en el `expect`
  del último año cargado por especialidad.

## Verificación técnica

- `npx tsc --noEmit`: sin errores.
- `npx vitest run` (ejecutado en lotes por restricciones de memoria del entorno compartido): todos
  los archivos de test en verde, incluyendo `explicaciones.test.ts` (con la nueva revisión de
  Servicios de Turismo) y `catalog.test.ts`.
- Script de consistencia Python (compara la letra marcada como correcta en cada explicación HTML
  contra `c` del banco, y verifica presencia de las secciones obligatorias): 0 discrepancias en las
  60 preguntas, tras corregir 4 errores propios de indexación detectados por el mismo script durante
  la redacción (preguntas 2, 5, 21 y 27).
- Durante la integración con `main` (varias especialidades de otros agentes se publicaron en
  paralelo) se resolvieron manualmente conflictos de _rebase_ en archivos compartidos
  (`catalog.test.ts`, `areas.ts`, `registro.ts`, `specialties.ts`, `explicaciones.test.ts`),
  preservando siempre ambos lados (la especialidad propia y las de los demás agentes) y
  re-verificando `tsc`/`vitest` después de cada resolución.

## Pendientes

- Revisión humana del contenido normativo y de cálculo de las 60 explicaciones de 2017, como pide
  `docs/explicaciones.md`.
- Ver también los pendientes de la carga 2018-2024 en la sección siguiente.

## Hallazgos de interfaz

Ninguno detectado durante esta carga.

## Carga de los años 2018-2024

Se agregaron los años 2018 a 2024 usando los PDF oficiales (prueba y planilla de claves) entregados
por el cliente. **La prueba 2017 y sus explicaciones no se modificaron**: solo se agregaron preguntas
nuevas al banco.

| Año  | Preguntas cargadas | Observación                    |
| ---- | ------------------ | ------------------------------ |
| 2018 | 60                 |                                |
| 2019 | 60                 |                                |
| 2020 | 60                 |                                |
| 2021 | 60                 |                                |
| 2022 | 42                 | 42 preguntas oficiales, no 60. |
| 2023 | 42                 | 42 preguntas oficiales, no 60. |
| 2024 | 60                 |                                |

Sin exclusiones: todos los años quedaron con su cantidad completa de preguntas oficiales. Las claves
oficiales se mantienen tal cual figuran en la planilla/PDF del Ministerio; no se cambió ninguna.

### Cómo se cargó

- Las planillas de claves de 2017 a 2020 son PDF escaneados sin capa de texto; se transcribieron a
  mano, página por página, leyendo la tabla renderizada como imagen.
- Las de 2021 a 2023 sí traen capa de texto. La de 2024 viene en Excel.
- La prueba 2023 mostró el mismo desfase visto en otras especialidades de esta tanda: se confirmó
  contra la última página de la planilla de claves que tiene 42 preguntas oficiales, no 60 (2022 ya
  había sido detectado automáticamente por la herramienta).
- Esta especialidad tuvo, en general, una tasa de error de extracción baja; ningún año necesitó
  excluir preguntas por falta de imagen o texto.

### Ítems pendientes de transcripción manual

29 preguntas (de las 444) quedaron en modo imagen completa (`m: "i"`), sin `s`/`o` en texto, por el
habitual problema de alternativas en dos columnas o enunciados con figura (incluida una pregunta de
2024 con el enunciado vacío, que se pasó a modo imagen completa). Además, 66 preguntas que sí
quedaron en modo texto (todas de 2018 a 2024) tienen alternativas que probablemente se mezclaron con
una tabla o figura del enunciado (frecuente en esta especialidad por las tablas de cálculo de tarifas
y horarios); quedan marcadas en `obs` para revisión manual.

### Clasificación de ejes (`a`)

Las preguntas de 2017 mantienen el eje que ya tenían asignado (no se tocaron). Las preguntas nuevas
(2018-2024) se clasificaron con un clasificador automático por palabras clave, usando los 8 ejes ya
definidos para la especialidad. Es una primera pasada: las preguntas en modo imagen o con enunciados
muy breves suelen caer en el eje por defecto (acompañamiento turístico). Falta una auditoría pregunta
por pregunta de esta clasificación.

### Limitaciones y pendientes de esta carga

- **Explicaciones**: solo cubren la prueba 2017. Las de 2018-2024 se agregarán en una próxima carga.
- 66 preguntas con posible mezcla de alternativas y tabla, marcadas en `obs` para revisión manual.
- Clasificación de ejes de 2018-2024: primera pasada automática, pendiente de revisión fina.

## Explicaciones en formato completo (dic. 2026)

Se reescribieron en formato paso a paso las explicaciones de las pruebas 2017 a 2024 (444 preguntas con explicación). Se siguió la clave oficial; cuando no se pudo verificar un dato, la explicación lo indica como «concordante con matiz» o «marcada para revisión».

| Año | Preguntas | Marcadas para revisión | Clave cambiada por DeProfe | Concordantes con matiz |
|---|---|---|---|---|
| 2017 | 60 | 4 | 2 | 24 |
| 2018 | 60 | 2 | 2 | 36 |
| 2019 | 60 | 3 | 3 | 46 |
| 2020 | 60 | 2 | 0 | 54 |
| 2021 | 60 | 2 | 0 | 54 |
| 2022 | 42 | 5 | 0 | 37 |
| 2023 | 42 | 1 | 0 | 41 |
| 2024 | 60 | 1 | 0 | 59 |

Las preguntas «marcadas para revisión» y las de «clave cambiada por DeProfe» conviene confirmarlas con la fuente oficial antes de darlas por definitivas.
