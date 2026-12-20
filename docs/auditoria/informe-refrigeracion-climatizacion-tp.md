# Informe de auditoría — Refrigeración y Climatización TP

## Resumen

Se construyó desde cero el banco de preguntas de la especialidad Refrigeración y Climatización TP, a partir del material entregado por el cliente (pruebas oficiales ECEP y sus respectivas claves).

| Dato | Valor |
| --- | --- |
| Preguntas totales | 359 |
| Años cargados | 2017, 2018, 2019, 2020, 2021 (59 preguntas), 2024 |
| Años no recibidos | 2022, 2023 |
| Ejes | 6 |
| Explicaciones pedagógicas | No (`explicaciones: false`) |

## Material recibido

El archivo entregado contenía las pruebas y claves de los años 2017, 2018, 2019, 2020, 2021 y 2024, además del Temario ECEP 2026. **No se recibieron los archivos de las pruebas 2022 ni 2023**; no se fabricó ni se adivinó contenido para esos años.

## Extracción de preguntas

- 2017–2020 y 2024: extracción directa desde el texto embebido del PDF (o planilla Excel en el caso de 2024).
- 2021: la prueba venía en un PDF con el enunciado "aplanado" (sin capa de texto utilizable), por lo que se extrajo mediante OCR.

## Claves oficiales

- Para 2017, 2018, 2019 y 2020 las claves venían en PDF sin capa de texto legible por `PyMuPDF` (`fitz`); se extrajeron con `pdftotext -layout`, verificando que las 60 líneas numeradas coincidieran exactamente con la secuencia 1–60. Se verificó además, a modo de control cruzado, el resultado contra una lectura visual de la imagen renderizada de la clave 2017, confirmando una coincidencia exacta.
- Para 2021, la clave sí tenía capa de texto legible, pero **solo incluye las respuestas de las preguntas 1 a 59**: la pregunta 60 no tiene clave en el documento oficial entregado. Se constató esto tanto en el texto extraído como en la imagen renderizada de la página correspondiente. Siguiendo la regla de no inventar información, **la pregunta `trc-2021-60` fue excluida del banco** en lugar de asignarle una clave supuesta. Por eso 2021 queda con 59 preguntas en vez de 60.
- Para 2024 la clave venía en una planilla Excel (`.xlsx`), leída directamente.

## Calidad de los datos cargados

- 88 preguntas quedaron como `m:"i"` (solo imagen completa, sin separar enunciado/alternativas en texto), de extracción automática.
- 44 preguntas quedaron como `m:"h"` (texto + figura).
- 1 pregunta (`trc-2024-23`) tenía el enunciado vacío pese a tener alternativas e imagen de figura extraídas; se convirtió a `m:"i"` y se dejó una nota (`obs`) indicando que falta transcripción manual desde la imagen.
- 32 preguntas quedaron marcadas con una nota (`obs`) indicando que sus alternativas podrían estar mal extraídas desde una tabla del enunciado original, y requieren revisión manual contra la imagen.
- No se excluyó ninguna pregunta por falta de imagen (todas las imágenes referenciadas existen en `public/ecep/eb-refrigeracion-climatizacion-tp/`).

## Clasificación por eje

Los ejes se definieron a partir de los 6 dominios del Temario ECEP 2026 de la especialidad. La clasificación automática por palabras clave distribuyó las preguntas así:

- Conocimientos técnicos en sistemas de climatización y refrigeración: 286
- Enseñanza-aprendizaje y currículum: 54
- Diagnóstico, mantenimiento y reparación: 12
- Competencias genéricas: 5
- Instalación y puesta en marcha: 2
- Nociones generales: 0

El eje "Conocimientos técnicos" concentra la mayoría de las preguntas. Esto es consistente con el peso del Temario oficial, donde ese dominio agrupa la mayor cantidad de contenidos (compresores, condensadores, evaporadores, válvulas, refrigerantes, mediciones, etc.), pero de todas formas representa una clasificación automática por palabras clave y no una revisión manual pregunta por pregunta; se recomienda una revisión manual posterior para repartir mejor las preguntas entre "Conocimientos técnicos" y "Nociones generales".

## Explicaciones pedagógicas

Esta especialidad no cuenta con ninguna explicación pedagógica redactada todavía (`explicaciones: false` en `registro.ts`). Queda pendiente para una etapa posterior.

## Pendientes

- Obtener del cliente los archivos de las pruebas 2022 y 2023 (no fueron entregados).
- Obtener la clave correcta de la pregunta 60 de 2021, si el cliente cuenta con ella.
- Revisión manual de las 32 preguntas con alternativas posiblemente mal extraídas y de la pregunta `trc-2024-23`.
- Revisión manual de la clasificación por eje, en particular para equilibrar "Conocimientos técnicos" y "Nociones generales".
- Redacción de explicaciones pedagógicas.

## Explicaciones en formato completo (dic. 2026)

Se reescribieron las 359 explicaciones (2017, 2018, 2019, 2020, 2021 y 2024) al formato completo (análisis,
conceptos, razonamiento paso a paso, análisis de cada alternativa, error frecuente, ejemplo y regla). Las
preguntas repetidas entre años comparten el mismo razonamiento (la prueba 2020 se resolvió casi por completo con
preguntas ya explicadas de otros años). La prueba 2024 es de tipo docente.

Quedan **marcadas para revisión** (la explicación sigue la clave del banco, pero el contenido es discutible,
normativo, numérico o la imagen no permite confirmarlo): 116 preguntas. Por año: 2017 (11): 2017-02, 2017-13,
2017-23, 2017-31, 2017-44, 2017-49, 2017-51, 2017-52, 2017-56, 2017-59, 2017-60. 2018 (13): 2018-06, 2018-20, 2018-24,
2018-25, 2018-26, 2018-31, 2018-33, 2018-37, 2018-42, 2018-48, 2018-49, 2018-51, 2018-56. 2019 (16): 2019-07, 2019-11,
2019-17, 2019-19, 2019-20, 2019-21, 2019-26, 2019-34, 2019-45, 2019-48, 2019-49, 2019-50, 2019-51, 2019-55, 2019-56.
2020 (36), 2021 (14) y 2024 (23): se pueden listar con el dictamen "marcada para revisión" en cada archivo.

Con matiz (concordantes, pero con una salvedad explicada): 94 preguntas.

Casos en que la clave parece no coincidir con la práctica o con los datos del enunciado y conviene que un
especialista la confirme: 2017-13 (denominación del arranque por devanado parcial), 2018-26 (cubicación de ducto sin
el largo), 2018-42 (gas inerte: en la práctica es nitrógeno), 2019-20 (peso de la tubería no reproducible con los datos),
2024-31 (presiones de oxígeno y acetileno), 2024-32 (caudal de nitrógeno en L/s), 2024-54 (un evaporador con poco aire
también puede bajar el sobrecalentamiento) y las preguntas normativas (NCh 3241, DITAR) con valores numéricos.
