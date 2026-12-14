# Informe de auditoría: Generalista Básica, primer ciclo (`generalista-basica`)

Banco: `src/data/ecep/eb/banco.json` (336 preguntas: 2017, 2018, 2019, 2020, 2021 y 2024; no hay pruebas 2022 ni 2023). Imágenes: `public/ecep/eb/`.

Se revisó cada pregunta, año por año desde 2024 hacia atrás, comparando lo que muestra la plataforma (enunciado, alternativas y formato) con la imagen de la prueba, y resolviendo cada pregunta para contrastar la clave. El repositorio no tiene la planilla oficial de claves, así que las claves se contrastaron por contenido y entre años; ninguna se cambió. Las 336 explicaciones coinciden con la clave del banco.

El detalle, una fila por hallazgo, está en `reporte-generalista-basica.tsv` (mismo formato que la hoja «Reportes», con una columna de estado).

## Resumen

| Concepto                                                            | Cantidad               |
| ------------------------------------------------------------------- | ---------------------- |
| Preguntas revisadas                                                 | 336                    |
| Hallazgos                                                           | 117 (en 115 preguntas) |
| Formato (párrafos, versos, diálogos, viñetas, fracciones, unidades) | 61                     |
| Subrayados que faltaban                                             | 32                     |
| Ortografía (letras, espacios, palabras repetidas)                   | 12                     |
| Preguntas de solo texto que estaban como imagen                     | 2                      |
| Imágenes                                                            | 4                      |
| Dudas de clave                                                      | 6                      |
| Corregidos en la rama                                               | 110                    |
| Pendientes                                                          | 7                      |

## Lo más importante

- **Tres preguntas no se podían responder** en la plataforma porque piden «los versos / las estructuras / la palabra subrayada» y no había nada subrayado: `eb-2024-50`, `eb-2019-53` y `eb-2019-57`. Corregido.
- **`eb-2024-28` tenía la fracción rota** («5 Si de un grupo… forman 12 el grupo?»). Corregido con la fracción 5/12.
- **Hoja de respuestas como imagen de pregunta:** `eb-2018-58`, `eb-2019-58` y `eb-2020-60` mostraban, como segunda imagen, la hoja de respuestas en blanco de la prueba. Se quitó.
- **`eb-2020-38` y `eb-2017-25` tenían caracteres ilegibles** en lugar del nombre del ángulo («x») y de las viñetas. Corregido.
- **Formato:** muchos textos de lectura (poemas, fábulas, diálogos, entrevistas, textos legales) estaban comprimidos en un solo párrafo. Se recuperaron los versos, párrafos, intervenciones del diálogo y fuentes tal como en la prueba.
- **Subrayados:** se marcaron todos los que trae la prueba («más adecuada», «principalmente», «mejor», etc.).

## Dudas de clave (decide Benjamin)

| id           | Clave oficial | Sugerida                            | Razonamiento                                                                                                                                                                                                                                                                                                                                                     |
| ------------ | ------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `eb-2024-08` | B             | D (discutible)                      | Clave discutible. La oficial es B (tomates en Chillán con riego por gravedad y agua de río), pero el riego por gravedad es el menos eficiente. La alternativa D (riego por goteo con agua de río) describe un uso más responsable del agua. Podría defenderse B solo si se considera que la sandía no es cultivo propio de Valdivia; el enunciado no lo plantea. |
| `eb-2024-38` | C             | C (la A también es correcta)        | Clave discutible. La oficial es C (Pablo: 3/17), pero la A (Antonio: 12/68) también es una simplificación correcta de 144/816, porque 12/68 = 3/17. La C es la única irreducible; el enunciado no pide la fracción irreducible.                                                                                                                                  |
| `eb-2024-39` | A             | A (la C también se puede responder) | Clave discutible. Con los gráficos también se puede responder la C: 1 de 19 niñas prefiere plátano y 2 de 21 niños, así que la proporción se puede calcular. La A es la más directa, pero no es la única que se puede responder.                                                                                                                                 |
| `eb-2024-49` | C             | A                                   | Clave inconsistente entre años: esta misma pregunta salió en 2020 (eb-2020-49, mismo enunciado y mismas alternativas) y allí la clave oficial es A. En 2024 la oficial es C. Por contenido corresponde A: reconstruir el significado a partir de las ideas principales se ejercita parafraseando.                                                                |
| `eb-2024-53` | A             | C (discutible)                      | Clave discutible. La oficial es A (leer poemas y que mencionen lo que entendieron), pero eso no evalúa la interpretación del lenguaje figurado. La C pide explicar cómo el lenguaje figurado contribuye al significado, que es lo que dice el objetivo.                                                                                                          |
| `eb-2020-22` | A             | C (discutible)                      | Clave discutible. La oficial es A (pedir otra representación con un dibujo). La pregunta pide el comentario que entregue «información necesaria para que el estudiante interprete correctamente los datos», y eso lo hace la C: le muestra que escribió «2 veces 6» cuando el problema es «6 veces 2» (6 gallinas con 2 patas cada una).                         |

La más clara es `eb-2024-49`: la misma pregunta salió en 2020 con clave A y en 2024 aparece con clave C. Las explicaciones de estas preguntas siguen la clave oficial; si se mantiene la clave, conviene una nota `obs` como las de `eb-2024-20` y `eb-2024-26`.

## Pendientes

- `eb-2021-21`: La tabla del 100 de la figura está dañada: en las filas del 31 al 40 y del 61 al 70 los números aparecen cortados por la mitad (el 38 se lee «30», el 39 «33», el 61 «bl»…). Además la figura es muy pequeña (310 px de ancho). Hay que volver a extraerla del PDF.

## Hallazgos de interfaz

- Ninguno nuevo: los subrayados, saltos de línea y fracciones corregidos se muestran con lo que la plataforma ya soporta.

## Segunda etapa: claves e imágenes (con autorización de Benjamin)

Se decidió la clave de cada duda. Se cambiaron tres, siempre con nota para el estudiante (`obs`), estado `corregida` y explicación reescrita:

| id           | Planilla oficial | Clave en la plataforma | Motivo                                                                                                        |
| ------------ | ---------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------- |
| `eb-2024-49` | C                | A                      | Es la misma pregunta de 2020, cuya clave oficial es A. Ahora quedan agrupadas como repetidas (`eb-r2020-49`). |
| `eb-2024-20` | A                | C                      | La única actividad que verifica ordenar y comparar decimales.                                                 |
| `eb-2024-26` | D                | A                      | La D no plantea ninguna resta; la A es una resta de un solo paso con igual denominador.                       |

Se mantuvo la clave oficial en `eb-2024-08`, `eb-2024-38` y `eb-2024-39`; el razonamiento está en el reporte. En una revisión posterior se decidieron las dos dudas que quedaban pendientes:

| id           | Planilla oficial | Clave en la plataforma | Motivo                                                                                                                                                                                 |
| ------------ | ----------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `eb-2020-22` | A                 | C                       | La pregunta pide la retroalimentación que entregue la información necesaria para interpretar bien los datos. Solo la C señala el error exacto: el estudiante escribió «2 veces 6» en vez de «6 veces 2» (6 gallinas de 2 patas cada una). |
| `eb-2024-53` | A                 | C                       | El Objetivo de Aprendizaje pide interpretar el lenguaje figurado, no solo comprender el poema en general. Solo la C evalúa esa interpretación (explicar cómo el lenguaje figurado aporta al significado); la A evalúa comprensión general. |

`eb-2024-08` se revisó de nuevo: aunque el riego por gravedad (B, oficial) es menos eficiente que el goteo (D), Valdivia es una zona fría y lluviosa poco apropiada para el cultivo de sandías, por lo que D no es claramente mejor. Se mantiene la clave oficial B, sin cambios.

Imágenes: la tabla del 100 de `eb-2021-21` se redibujó (no hay PDF en el repositorio para recortarla de nuevo) con la misma disposición y al doble de resolución, y se reemplazó también dentro de la imagen completa de la pregunta. A los recuadros de `eb-2019-13` y `eb-2019-56` les faltaba el borde derecho y se completó.
