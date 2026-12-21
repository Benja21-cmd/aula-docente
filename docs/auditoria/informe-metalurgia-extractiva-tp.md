# Informe: carga de Metalurgia Extractiva TP (especialidad nueva)

## Resumen

Especialidad creada desde cero a partir del archivo `ECEP_METALURGIA_EXTRACTIVA.rar` entregado por el
cliente, usando los PDF oficiales (prueba y planilla de claves) de cada año.

| Año  | Preguntas cargadas | Observación                                            |
| ---- | ------------------ | ------------------------------------------------------ |
| 2017 | 60                 |                                                        |
| 2018 | 59                 | 1 pregunta sin texto ni imagen utilizable, excluida.   |
| 2019 | 60                 |                                                        |
| 2020 | 60                 |                                                        |
| 2021 | 57                 | 3 preguntas sin texto ni imagen utilizable, excluidas. |
| 2022 | 42                 | 42 preguntas oficiales, no 60.                         |
| 2023 | —                  | **No se pudo cargar: ver más abajo.**                  |
| 2024 | 60                 |                                                        |

Total: 398 preguntas. Las claves oficiales se mantienen tal cual figuran en la planilla/PDF del
Ministerio; no se cambió ninguna.

## Problema con la prueba 2023: no se cargó

El archivo entregado para la prueba 2023 (`EMTP-METAL_EXT(23).pdf`) es, al compararlo
byte por byte (mismo hash MD5), **una copia idéntica del archivo de la prueba 2022**
(`EMTP-METAL_EXT(22).pdf`). La planilla de claves de 2023 sí es un archivo distinto y válido, pero no
corresponde a las preguntas del PDF que se entregó (que son las de 2022), así que usar ambos juntos
habría asociado alternativas y preguntas equivocadas. Por eso se decidió **no cargar el año 2023** en
vez de generar contenido incorrecto. Falta que el cliente entregue el PDF correcto de la prueba 2023
para completar este año en una próxima carga.

## Cómo se cargó

- El material venía con nombres de archivo inconsistentes (espacios de más, "METAL" vs "MET", con o
  sin el prefijo "38."); se identificó cada archivo manualmente antes de generar la configuración de
  carga.
- Las planillas de claves de 2017, 2018, 2019 y 2020 no tienen capa de texto legible por la
  herramienta habitual (PyMuPDF), pero sí se pudieron leer con `pdftotext` (poppler); se extrajeron
  así en vez de transcribirlas a mano, y se verificó visualmente la del año 2017 contra la imagen
  renderizada para confirmar que la extracción fue exacta.
- Las de 2021 y 2022 sí traen capa de texto legible directamente. La de 2024 viene en Excel.
- 2022 fue detectado automáticamente por la herramienta como una prueba de 42 preguntas (no 60).
- El año 2021 tuvo una tasa de error alta al separar enunciado de alternativas (23 de 60), similar a
  lo visto en otras especialidades de esta tanda.

## Ítems excluidos del banco

4 preguntas no tenían ni texto ni imagen utilizable (ni enunciado recuperable ni recorte de imagen en
disco), por lo que se excluyeron del banco en vez de mostrar una pregunta en blanco:
`tme-2018-45`, `tme-2021-01`, `tme-2021-02`, `tme-2021-37`.

## Ítems pendientes de transcripción manual

179 preguntas (de las 398) quedaron en modo imagen completa (`m: "i"`), sin `s`/`o` en texto —una
proporción más alta que en otras especialidades de esta tanda, debido a varios años con errores de
extracción más frecuentes. Además, 35 preguntas que sí quedaron en modo texto tienen alternativas que
probablemente se mezclaron con una tabla o figura del enunciado; quedan marcadas en `obs` para
revisión manual.

## Clasificación de ejes (`a`)

Se construyeron 7 ejes a partir del Temario ECEP 2026 oficial de la especialidad (conminución,
procesamiento de óxidos de cobre, procesamiento de sulfuros de cobre, procesos de fundición y
refinería, operación de laboratorio, competencias genéricas y enseñanza-aprendizaje). Las preguntas se
clasificaron con un clasificador automático por palabras clave. Dada la alta proporción de preguntas
en modo imagen o con enunciados muy breves, una parte considerable (212 de 398) cayó en el eje por
defecto (conminución) sin palabras clave claras que permitieran ubicarla en otro eje; esto queda
marcado en `obs` para cada una de esas preguntas. Falta una auditoría pregunta por pregunta de esta
clasificación, que en esta especialidad es menos confiable que en otras ya cargadas.

## Explicaciones

Esta especialidad no tiene explicaciones paso a paso todavía (`explicaciones: false` en
`registro.ts`). Se agregarán en una futura carga.

## Limitaciones y pendientes

- **Falta la prueba 2023**: el PDF entregado es una copia de 2022; se necesita el archivo correcto.
- 4 preguntas excluidas por falta de texto e imagen utilizable.
- 179 preguntas en modo imagen completa, pendientes de transcripción manual.
- 35 preguntas con posible mezcla de alternativas y tabla, marcadas en `obs`.
- Clasificación de ejes: proporción alta de preguntas en el eje por defecto, pendiente de revisión.
- Sin explicaciones redactadas todavía.

## Explicaciones en formato completo (dic. 2026)

Se reescribieron en formato paso a paso las explicaciones de las pruebas 2017 a 2022 y 2024 (402 preguntas con explicación; no hay prueba 2023). Se siguió la clave oficial; cuando no se pudo verificar un dato, la explicación lo indica como «concordante con matiz» o «marcada para revisión». Las pruebas 2020 y 2021 repiten casi por completo la 2019, por lo que comparten explicaciones con ella.

| Año | Preguntas | Marcadas para revisión | Clave cambiada por DeProfe | Concordantes con matiz |
|---|---|---|---|---|
| 2017 | 60 | 5 | 2 | 53 |
| 2018 | 60 | 5 | 4 | 42 |
| 2019 | 60 | 3 | 4 | 49 |
| 2020 | 60 | 2 | 1 | 46 |
| 2021 | 60 | 3 | 1 | 54 |
| 2022 | 42 | 1 | 1 | 40 |
| 2024 | 60 | 4 | 0 | 56 |

Las preguntas «marcadas para revisión» y las de «clave cambiada por DeProfe» conviene confirmarlas con la fuente oficial antes de darlas por definitivas.
