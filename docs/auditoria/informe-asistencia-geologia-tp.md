# Informe: carga de Asistencia en Geología TP

## Resumen

Especialidad nueva, cargada por primera vez desde los PDF oficiales (prueba y planilla de claves)
entregados por el cliente. Se cargaron las 8 pruebas disponibles (2017 a 2024, 441 preguntas en
total, de 444 posibles). Las pruebas de 2022 y 2023 tienen 42 preguntas oficiales (no 60).

| Año  | Preguntas cargadas | Modo imagen completa (`m: "i"`) | Alternativas a revisar |
| ---- | ------------------- | -------------------------------- | ----------------------- |
| 2017 | 60                  | 57                                | 0                        |
| 2018 | 57 (de 60)          | 3                                 | 3                        |
| 2019 | 60                  | 0                                 | 8                        |
| 2020 | 60                  | 48                                | 9                        |
| 2021 | 60                  | 49                                | 5                        |
| 2022 | 42                  | 8                                 | 3                        |
| 2023 | 42                  | 8                                 | 3                        |
| 2024 | 60                  | 2                                 | 8                        |

Las claves oficiales se mantienen tal cual figuran en la planilla/PDF del Ministerio; no se cambió
ninguna.

## Cómo se cargó

- Las pruebas de 2017 a 2020 vienen con planilla de claves sin texto extraíble (PDF escaneado sin
  capa de texto ni imágenes legibles por OCR); se transcribieron a mano, página por página, leyendo
  la tabla renderizada como imagen. Las de 2021 a 2023 sí traen capa de texto. La de 2024 viene en
  Excel.
- Las pruebas de 2021 a 2023 son PDF escaneados y se procesaron con OCR (tesseract, español). La
  prueba de 2023 tenía un desfase de indentación en la numeración que impedía ubicar el inicio de
  cada pregunta; se ajustó el parámetro de columna y se confirmó contra la planilla de claves que la
  prueba de ese año tiene 42 preguntas oficiales, no 60.
- Las imágenes de cada pregunta (`public/ecep/eb-asistencia-geologia-tp/q/`) y, cuando corresponde, la
  figura o tabla del enunciado (`.../f/`) se recortaron automáticamente del PDF original.
- 3 preguntas (`asge-2018-07`, `asge-2018-18`, `asge-2018-42`) no se pudieron cargar: la extracción
  automática no logró ni el texto ni un recorte de imagen utilizable para ellas, así que se excluyeron
  del banco en vez de dejarlas con una imagen incorrecta o en blanco.
- 3 preguntas del año 2021 (`asge-2021-01` a `asge-2021-03`) tenían una falla en la extracción
  automática; se usó la imagen recortada que sí quedó disponible en disco, marcada con una nota en
  `obs` para que se revise que corresponda exactamente al enunciado.

## Ítems pendientes de transcripción manual (`m: "i"`, sin texto extraído)

**175 de las 441 preguntas (cerca del 40%)** quedaron en modo imagen completa (`m: "i"`), sin `s`/`o`
en texto. La proporción es mucho más alta que en otras especialidades ya cargadas: en los años 2017,
2020 y 2021 la gran mayoría de las preguntas (57/60, 48/60 y 49/60) quedaron así, porque el PDF
original de esta prueba ordena las alternativas en dos columnas en vez de una lista vertical, formato
que el extractor automático no logra separar de forma confiable. Cada una queda con una nota en `obs`
indicando que falta transcribirla desde la imagen. Este es el pendiente más grande de esta carga.

Además, 39 preguntas que sí quedaron en modo texto (`m: "h"` o `"t"`) tienen alternativas que
probablemente se mezclaron con una tabla o figura del enunciado durante la extracción automática.
Quedan marcadas con una nota en `obs` para que se revisen contra la imagen y se corrijan a mano.

## Clasificación de ejes (`a`)

Los ejes se asignaron con un clasificador automático por palabras clave (campamentos y exploración
minera, sondajes y clasificación de rocas, muestreo y registros geológicos, competencias genéricas,
enseñanza-aprendizaje). Es una primera pasada: 202 preguntas (la mayoría en modo imagen, sin texto
para clasificar) quedaron con el eje por defecto, marcadas en `obs`. Falta una auditoría pregunta por
pregunta de esta clasificación.

## Limitaciones y pendientes

- **Modo imagen muy extendido** (175 de 441 preguntas): por el formato de dos columnas del PDF
  original, queda pendiente transcribir manualmente el enunciado y las alternativas de un número
  importante de preguntas, bastante mayor que en especialidades anteriores.
- **3 preguntas excluidas** (`asge-2018-07`, `asge-2018-18`, `asge-2018-42`): sin texto ni imagen
  utilizable, no se cargaron.
- **Sin explicaciones todavía.** La especialidad queda con `explicaciones: false` en `registro.ts`:
  se agregarán en una próxima carga.

## Explicaciones en formato completo (dic. 2026)

Se reescribieron las 444 explicaciones (2017–2024) al formato completo (análisis, conceptos, razonamiento
paso a paso, análisis de cada alternativa, error frecuente, ejemplo y regla). Las preguntas repetidas entre
años comparten el mismo razonamiento. Las 3 preguntas de 2018 que antes figuraban como excluidas
(`asge-2018-07`, `-18`, `-42`) están en el banco y tienen explicación.

Quedan **marcadas para revisión** (la explicación sigue la clave del banco, pero el contenido es discutible o
normativo y requiere revisión de un especialista): 2024-14, 2024-32; 2023-30, 2023-39; 2021-04, 2021-06,
2021-30, 2021-32, 2021-49; 2018-17, 2018-24, 2018-37; 2017-01, 2017-04, 2017-17, 2017-26, 2017-36, 2017-40,
2017-45, 2017-52, 2017-56, 2017-59, 2017-60. Con matiz (concordantes, pero con una salvedad explicada):
2023-17/21/33, 2021-51/57/59, 2018-03, 2018-10, 2018-23, 2018-35, 2018-38, 2017-15, 2017-16, 2017-21, 2017-41.
2017-18 usa la clave corregida por DeProfe! (aire reverso, D).
