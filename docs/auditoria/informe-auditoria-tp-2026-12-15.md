# Auditoría transversal de las especialidades TP (15-12-2026)

Revisión automática de los 36 bancos TP (`src/data/ecep/ebs/*-tp/banco.json`) a partir de los reportes recibidos (tvt, tpr y tst) y de chequeos de integridad sobre todo el material.

## Causas detectadas y correcciones

1. **Notas internas visibles para el estudiante.** El campo `obs` se muestra en la tarjeta de la pregunta. Se estaban mostrando textos internos como «Eje asignado por defecto, pendiente de revisión» o «Alternativas posiblemente mal extraídas…». Se eliminaron en 2.191 preguntas. También se eliminaron las 39 notas «Nota marcada para revisión» de Servicios de Hotelería, que cuestionaban la clave (algunas citaban una letra distinta a la clave real). Las claves no se modificaron.
2. **Texto de pie de página pegado a la última alternativa** («Preguntas Genéricas», «Preguntas Cerradas», «HOJA DE RESPUESTAS»). Se limpió en enunciados, prefacios y alternativas de todos los bancos TP (por ejemplo tpr-2021-45, tpr-2019-45, tpr-2018-60, tst-2020-45).
3. **Alternativas partidas o mezcladas por saltos de línea** (tvt-2020-33, 47, 48, 55, 57, 59, 60; tvt-2020-06; tpr-2021-34, entre otras). En las 11 especialidades cargadas por extracción automática, toda pregunta cuyo texto no era confiable (alternativa de más de 130 caracteres, alternativa sin cierre de oración, número de alternativas distinto de 4 o alternativa vacía) pasó a mostrarse como imagen de la pregunta original (`m: "i"`), que es fiel al documento oficial. Total aproximado: 416 preguntas. Los datos de 2017 ya auditados de Programación, Vestuario y Turismo no se tocaron.
4. **Imágenes con mucho espacio en blanco.** Se recortaron los márgenes en blanco superior e inferior de las imágenes de pregunta en todos los bancos TP (más de 3.800 archivos).
5. **Imágenes que incluían otra pregunta o la hoja de respuestas.** 53 imágenes tenían un hueco grande seguido de contenido ajeno (por ejemplo tpr-2021-41 incluía la pregunta 42; varias preguntas 60 arrastraban la hoja de respuestas y llegaban a 5.700 px de alto; acui-2021-20 incluía la 21). Se cortaron en el hueco.
6. **Alternativas idénticas en la prueba oficial.** tel-2024-56 (Electricidad; A y D iguales, clave A) y mei-2019-23 (Mecánica Industrial; B y D iguales, clave D). Se mantiene la clave oficial y se dejó una nota visible que lo explica. tvt-2020-06, que tenía alternativas mezcladas, pasó a imagen.

## Regla aplicada para claves dudosas

Siguiendo la indicación del cliente, ante una clave dudosa se decide y se deja la nota «DeProfe cambió esta respuesta…» (ya usada en Mecánica de Aeronaves, Dibujo Técnico y otras). En esta pasada no se encontró evidencia suficiente para cambiar ninguna clave. La comparación entre años de preguntas con el mismo enunciado y distinta respuesta solo arrojó falsos positivos (enunciados que dependen de una figura).

## Pendientes conocidos

- Los ejes de las especialidades cargadas automáticamente se asignaron por palabras clave; una parte cayó en el eje por defecto.
- Numeración con huecos por preguntas sin imagen o sin clave utilizable: Asistencia en Geología 2018 (7, 18, 42), Atención de Enfermería 2018 (5), Metalurgia Extractiva 2018 (45) y 2021 (1, 2, 37), Programación 2018 (16-18) y 2021 (32 preguntas).
- Faltan los PDF de 2022 y 2023 de Refrigeración y Climatización, el de 2023 de Metalurgia Extractiva y la clave 2024 de Agropecuaria Pecuaria.
- Preguntas sin explicación: ver `preguntas-tp-sin-explicacion.md`.

## Segunda pasada (reportes antiguos)

- Logística (2021-05, 2021-06, 2023-33): ya estaban con «m2» en el banco; además se corrigió «pa//let» en 2021-06.
- Símbolos «m?» por m² o m³ corruptos: corregidos en Instalaciones Sanitarias (2021-05/06/08, 2022-19: m³), Forestal (2022-17 y 2023-17: m³), Construcción (2021-16 y 2021-35: m²), Agricultura (2021-11, 2022-35, 2023-28: m²), banco base (2023-42: kg/m²) y el enlace de mhi-2023-30.
- RR.HH. 2024-03 y 2024-04: ya tenían la clave cambiada (C y A) con su nota «DeProfe cambió esta respuesta».
- Vestuario 2022-31 y 2023-31: el enunciado mezclaba el detalle de piezas con las alternativas; pasaron a imagen. 2024-13 y 2021-60 ya estaban correctos.

## Educación Especial (dea, discapacidad auditiva, intelectual, múltiple, visual, TEA, TEL)

Se aplicaron los mismos chequeos que a TP sobre los 7 bancos (2.193 preguntas): notas internas visibles, texto de pie de página, alternativas vacías, repetidas o partidas, símbolos corruptos, imágenes ausentes, hojas con otra pregunta, espacio en blanco y claves contradictorias entre años.

- Sin hallazgos de notas internas, pies de página, imágenes faltantes ni imágenes con otra pregunta.
- edm-2020-17 (Discapacidad Múltiple) tenía alternativas partidas y mezcladas; pasó a imagen.
- 54 imágenes con espacio en blanco sobrante fueron recortadas.
- Ninguna de estas especialidades tiene explicaciones redactadas todavía (`explicaciones: false`).
