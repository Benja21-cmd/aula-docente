# Informe: carga de Atención de Enfermería TP

## Resumen

Especialidad nueva, cargada por primera vez desde los PDF oficiales (prueba y planilla de claves)
entregados por el cliente. Se cargaron las 8 pruebas disponibles (2017 a 2024, 443 preguntas en
total, de 444 posibles). Las pruebas de 2022 y 2023 tienen 42 preguntas oficiales (no 60).

| Año  | Preguntas cargadas | Modo imagen completa (`m: "i"`) | Alternativas a revisar |
| ---- | ------------------- | -------------------------------- | ----------------------- |
| 2017 | 60                  | 59                                | 0                        |
| 2018 | 59 (de 60)          | 7                                 | 2                        |
| 2019 | 60                  | 1                                 | 6                        |
| 2020 | 60                  | 2                                 | 1                        |
| 2021 | 60                  | 22                                | 1                        |
| 2022 | 42                  | 0                                 | 8                        |
| 2023 | 42                  | 12                                | 7                        |
| 2024 | 60                  | 0                                 | 6                        |

Las claves oficiales se mantienen tal cual figuran en la planilla/PDF del Ministerio; no se cambió
ninguna.

## Cómo se cargó

- Las pruebas de 2017 a 2019 (y 2020, en este caso) vienen con planilla de claves sin texto
  extraíble (PDF escaneado sin capa de texto ni imágenes legibles por OCR); se transcribieron a
  mano, página por página, leyendo la tabla renderizada como imagen. Las de 2021 a 2023 sí traen
  capa de texto. La de 2024 viene en Excel.
- Las pruebas de 2021 a 2023 son PDF escaneados y se procesaron con OCR (tesseract, español). La
  prueba de 2023 tenía el mismo desfase de indentación en la numeración visto en otras especialidades
  de esta tanda; se ajustó el parámetro de columna y se confirmó contra la planilla de claves que la
  prueba de ese año tiene 42 preguntas oficiales, no 60.
- Las imágenes de cada pregunta (`public/ecep/eb-atencion-enfermeria-tp/q/`) y, cuando corresponde,
  la figura o tabla del enunciado (`.../f/`) se recortaron automáticamente del PDF original.
- 1 pregunta (`aten-2018-05`) no se pudo cargar: la extracción automática no logró ni el texto ni un
  recorte de imagen utilizable para ella, así que se excluyó del banco en vez de dejarla con una
  imagen incorrecta o en blanco.

## Ítems pendientes de transcripción manual (`m: "i"`, sin texto extraído)

**103 de las 443 preguntas (cerca de un cuarto)** quedaron en modo imagen completa (`m: "i"`), sin
`s`/`o` en texto. En el año 2017, 59 de las 60 preguntas quedaron así, porque el PDF original de esa
prueba ordena las alternativas en dos columnas en vez de una lista vertical, formato que el extractor
automático no logra separar de forma confiable; algo similar ocurre, en menor medida, en 2021 y 2023.
Cada una queda con una nota en `obs` indicando que falta transcribirla desde la imagen.

Además, 31 preguntas que sí quedaron en modo texto (`m: "h"` o `"t"`) tienen alternativas que
probablemente se mezclaron con una tabla o figura del enunciado durante la extracción automática.
Quedan marcadas con una nota en `obs` para que se revisen contra la imagen y se corrijan a mano. Se
detectaron además 2 preguntas (`aten-2018-06`, `aten-2019-04`) donde el enunciado completo quedó
vacío porque la extracción lo asoció por completo a la figura; se pasaron a modo imagen completa
(`m: "i"`) con una nota en `obs`.

## Clasificación de ejes (`a`)

Los ejes se asignaron con un clasificador automático por palabras clave (cuidados básicos de
enfermería, medición y control de parámetros de salud, higiene y bioseguridad, atención de
enfermería/primeros auxilios, adulto mayor, competencias genéricas, enseñanza-aprendizaje). Es una
primera pasada: 205 preguntas (la mayoría en modo imagen, sin texto para clasificar, o con un
enunciado muy breve sin palabras clave claras) quedaron con el eje por defecto, marcadas en `obs`.
Falta una auditoría pregunta por pregunta de esta clasificación.

## Limitaciones y pendientes

- **Modo imagen extendido** (103 de 443 preguntas, sobre todo en 2017): por el formato de dos
  columnas del PDF original, queda pendiente transcribir manualmente el enunciado y las alternativas
  de un número importante de preguntas.
- **1 pregunta excluida** (`aten-2018-05`): sin texto ni imagen utilizable, no se cargó.
- **Sin explicaciones todavía.** La especialidad queda con `explicaciones: false` en `registro.ts`:
  se agregarán en una próxima carga.

## Explicaciones en formato completo (dic. 2026)

Se reescribieron las 444 explicaciones (2017–2024) al formato completo. Quedan **marcadas para revisión**
(siguen la clave del banco, pero el contenido es discutible, normativo o clínico y requiere revisión de un
especialista): 2024-37, 2024-39, 2024-43, 2024-45, 2024-52, 2024-54, 2024-58, 2024-59; 2021-16, 2021-30,
2021-45, 2021-56; 2019-28 y 2017-28 (clave B del banco frente a D oficial, IAAS), 2019-48, 2019-49, 2019-50,
2019-51, 2019-52; 2018-06, 2018-48, 2018-50; 2017-12, 2017-27, 2017-31, 2017-53, 2017-54, 2017-55, 2017-57,
2017-58, 2017-59. Las explicaciones de docencia y normativa son más breves que las clínicas.
