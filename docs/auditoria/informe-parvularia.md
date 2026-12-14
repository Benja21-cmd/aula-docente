# Informe de auditoría: Educación Parvularia (`parvularia`)

Banco: `src/data/ecep/ebs/parvularia/banco.json`. Imágenes: `public/ecep/eb-parvularia/`. Pruebas 2017 a 2024.

## Resumen

| Concepto                     | Cantidad                 |
| ---------------------------- | ------------------------ |
| Preguntas revisadas          | 452 (todas, 2017 a 2024) |
| Preguntas corregidas         | 149                      |
| · con corrección de texto    | 18                       |
| · con eje reclasificado      | 116                      |
| · reagrupadas como repetidas | 19                       |
| Dudas de clave               | 8                        |
| Pendientes                   | 7                        |
| Claves cambiadas             | 0                        |

Cómo se revisó: se pasó OCR (Tesseract, español) a las 394 imágenes y se comparó palabra por palabra con `pre`, `s` y `o`; se corrió un corrector ortográfico (Hunspell es-CL) sobre todo el texto; se buscaron preguntas repetidas entre años por similitud de texto (incluido el OCR de las preguntas en modo `i`); se miraron una por una las 16 preguntas en modo `i`, las 27 figuras de modo `h` y todas las imágenes con texto pegado al borde; y se resolvieron de forma independiente las 452 preguntas para comparar con `c`.

Las transcripciones estaban, en general, muy limpias: casi todos los errores de texto encontrados **ya venían en la prueba original** (el OCR de la imagen los repite). Se corrigieron igual porque son faltas de ortografía que el estudiante no debería memorizar.

El hallazgo más grande es de clasificación: **116 preguntas tenían el eje equivocado**, sobre todo preguntas de historia, ciencias y fiestas tradicionales marcadas como «Comunicación» o «Currículum y normativa», y preguntas de principios pedagógicos o Bases Curriculares marcadas como «Personal y social» o «Comunicación». El cambio de eje se aplicó a todo el grupo de repetidas para que quede coherente.

## Correcciones aplicadas

Las preguntas de 2023 son las mismas de 2022 (ver pendientes), así que cada corrección de 2022 se repitió en su gemela de 2023.

| id            | Qué estaba mal → cómo quedó                                                                                 |
| ------------- | ----------------------------------------------------------------------------------------------------------- |
| `epp-2017-01` | eje: Entorno → Currículum y normativa                                                                       |
| `epp-2017-11` | eje: Comunicación → Entorno                                                                                 |
| `epp-2017-22` | eje: Comunicación → Desarrollo integral                                                                     |
| `epp-2017-26` | alternativa D: «libelúla» → «libélula»                                                                      |
| `epp-2017-33` | eje: Currículum y normativa → Comunicación                                                                  |
| `epp-2017-37` | enunciado: «¿cúal» → «¿cuál»; eje: Entorno → Comunicación                                                   |
| `epp-2017-42` | eje: Comunicación → Entorno                                                                                 |
| `epp-2017-43` | eje: Currículum y normativa → Entorno                                                                       |
| `epp-2017-44` | alternativa C: «La diferencias» → «Las diferencias»                                                         |
| `epp-2017-45` | alternativa B: «Fosa Marina.» → «Fosa marina.»; eje: Comunicación → Entorno                                 |
| `epp-2017-46` | eje: Currículum y normativa → Entorno                                                                       |
| `epp-2017-47` | grupo: sin grupo → `epp-r2017-47` (años 2017, 2018, 2019)                                                   |
| `epp-2017-48` | eje: Currículum y normativa → Entorno                                                                       |
| `epp-2017-51` | eje: Comunicación → Entorno                                                                                 |
| `epp-2017-53` | enunciado: «por lo pueblos» → «por los pueblos»                                                             |
| `epp-2017-54` | eje: Comunicación → Entorno                                                                                 |
| `epp-2017-55` | eje: Personal y social → Entorno                                                                            |
| `epp-2017-56` | eje: Comunicación → Entorno                                                                                 |
| `epp-2017-57` | eje: Comunicación → Entorno                                                                                 |
| `epp-2017-58` | eje: Currículum y normativa → Entorno                                                                       |
| `epp-2018-01` | eje: Personal y social → Currículum y normativa                                                             |
| `epp-2018-03` | eje: Personal y social → Currículum y normativa                                                             |
| `epp-2018-04` | eje: Comunicación → Desarrollo integral                                                                     |
| `epp-2018-08` | eje: Currículum y normativa → Personal y social                                                             |
| `epp-2018-11` | alternativa B: «materiales de deshecho» → «materiales de desecho»; eje: Comunicación → Personal y social    |
| `epp-2018-15` | eje: Comunicación → Desarrollo integral                                                                     |
| `epp-2018-24` | eje: Personal y social → Comunicación                                                                       |
| `epp-2018-29` | grupo: sin grupo → `epp-r2018-29` (años 2018, 2019)                                                         |
| `epp-2018-32` | eje: Entorno → Comunicación                                                                                 |
| `epp-2018-34` | eje: Comunicación → Entorno                                                                                 |
| `epp-2018-35` | eje: Currículum y normativa → Entorno                                                                       |
| `epp-2018-38` | grupo: epp-r2018-38 → `epp-r2017-47` (años 2017, 2018, 2019)                                                |
| `epp-2018-39` | eje: Comunicación → Entorno                                                                                 |
| `epp-2018-40` | enunciado: «enrrollen» → «enrollen»                                                                         |
| `epp-2018-45` | eje: Comunicación → Entorno                                                                                 |
| `epp-2018-46` | eje: Desarrollo integral → Entorno                                                                          |
| `epp-2018-47` | eje: Comunicación → Entorno                                                                                 |
| `epp-2018-51` | grupo: sin grupo → `epp-r2018-51` (años 2018, 2019)                                                         |
| `epp-2018-52` | enunciado: «situaciòn» → «situación»                                                                        |
| `epp-2018-56` | eje: Comunicación → Entorno                                                                                 |
| `epp-2018-58` | eje: Currículum y normativa → Entorno                                                                       |
| `epp-2019-01` | eje: Comunicación → Currículum y normativa                                                                  |
| `epp-2019-02` | eje: Comunicación → Currículum y normativa                                                                  |
| `epp-2019-06` | eje: Currículum y normativa → Personal y social                                                             |
| `epp-2019-12` | eje: Comunicación → Desarrollo integral                                                                     |
| `epp-2019-19` | grupo: sin grupo → `epp-r2019-19` (años 2019, 2020)                                                         |
| `epp-2019-27` | eje: Currículum y normativa → Comunicación                                                                  |
| `epp-2019-28` | grupo: sin grupo → `epp-r2018-29` (años 2018, 2019)                                                         |
| `epp-2019-30` | eje: Comunicación → Entorno                                                                                 |
| `epp-2019-31` | eje: Comunicación → Entorno                                                                                 |
| `epp-2019-35` | grupo: epp-r2018-38 → `epp-r2017-47` (años 2017, 2018, 2019)                                                |
| `epp-2019-36` | eje: Currículum y normativa → Entorno                                                                       |
| `epp-2019-37` | eje: Comunicación → Entorno                                                                                 |
| `epp-2019-38` | eje: Currículum y normativa → Entorno                                                                       |
| `epp-2019-40` | eje: Comunicación → Entorno                                                                                 |
| `epp-2019-41` | eje: Currículum y normativa → Entorno                                                                       |
| `epp-2019-44` | eje: Comunicación → Entorno                                                                                 |
| `epp-2019-46` | eje: Currículum y normativa → Entorno                                                                       |
| `epp-2019-49` | grupo: sin grupo → `epp-r2018-51` (años 2018, 2019)                                                         |
| `epp-2020-01` | eje: Comunicación → Currículum y normativa                                                                  |
| `epp-2020-03` | eje: Personal y social → Currículum y normativa                                                             |
| `epp-2020-06` | eje: Desarrollo integral → Currículum y normativa                                                           |
| `epp-2020-07` | eje: Personal y social → Currículum y normativa                                                             |
| `epp-2020-09` | eje: Entorno → Desarrollo integral                                                                          |
| `epp-2020-19` | eje: Comunicación → Personal y social                                                                       |
| `epp-2020-25` | eje: Entorno → Personal y social                                                                            |
| `epp-2020-26` | eje: Comunicación → Personal y social                                                                       |
| `epp-2020-27` | eje: Comunicación → Personal y social                                                                       |
| `epp-2020-29` | grupo: sin grupo → `epp-r2020-29` (años 2020, 2021, 2022, 2023)                                             |
| `epp-2020-33` | grupo: sin grupo → `epp-r2020-33` (años 2020, 2021)                                                         |
| `epp-2020-34` | grupo: sin grupo → `epp-r2020-34` (años 2020, 2021, 2022, 2023); eje: Currículum y normativa → Comunicación |
| `epp-2020-37` | grupo: sin grupo → `epp-r2019-19` (años 2019, 2020)                                                         |
| `epp-2020-38` | eje: Currículum y normativa → Comunicación                                                                  |
| `epp-2020-44` | eje: Comunicación → Entorno                                                                                 |
| `epp-2020-45` | eje: Currículum y normativa → Entorno                                                                       |
| `epp-2021-01` | eje: Comunicación → Currículum y normativa                                                                  |
| `epp-2021-02` | eje: Comunicación → Currículum y normativa                                                                  |
| `epp-2021-04` | eje: Personal y social → Currículum y normativa                                                             |
| `epp-2021-06` | eje: Personal y social → Currículum y normativa                                                             |
| `epp-2021-13` | eje: Comunicación → Personal y social                                                                       |
| `epp-2021-18` | eje: Comunicación → Personal y social                                                                       |
| `epp-2021-21` | grupo: epp-r2021-21 → `epp-r2020-29` (años 2020, 2021, 2022, 2023)                                          |
| `epp-2021-23` | grupo: sin grupo → `epp-r2020-33` (años 2020, 2021)                                                         |
| `epp-2021-24` | grupo: sin grupo → `epp-r2020-34` (años 2020, 2021, 2022, 2023)                                             |
| `epp-2021-29` | enunciado: «los sonido: respondiendo» → «los sonidos, respondiendo»                                         |
| `epp-2021-30` | eje: Comunicación → Entorno                                                                                 |
| `epp-2021-34` | eje: Desarrollo integral → Entorno                                                                          |
| `epp-2022-01` | eje: Comunicación → Currículum y normativa                                                                  |
| `epp-2022-02` | eje: Entorno → Currículum y normativa                                                                       |
| `epp-2022-04` | eje: Comunicación → Currículum y normativa                                                                  |
| `epp-2022-05` | eje: Personal y social → Currículum y normativa                                                             |
| `epp-2022-06` | eje: Personal y social → Currículum y normativa                                                             |
| `epp-2022-09` | eje: Comunicación → Currículum y normativa                                                                  |
| `epp-2022-12` | enunciado: «es \| primera» → «es la primera»                                                                |
| `epp-2022-18` | eje: Comunicación → Personal y social                                                                       |
| `epp-2022-19` | eje: Comunicación → Personal y social                                                                       |
| `epp-2022-25` | eje: Comunicación → Personal y social                                                                       |
| `epp-2022-26` | eje: Comunicación → Personal y social                                                                       |
| `epp-2022-29` | eje: Comunicación → Personal y social                                                                       |
| `epp-2022-30` | grupo: epp-r2021-21 → `epp-r2020-29` (años 2020, 2021, 2022, 2023)                                          |
| `epp-2022-32` | eje: Desarrollo integral → Comunicación                                                                     |
| `epp-2022-33` | alternativa C: «descrubrir» → «descubrir»                                                                   |
| `epp-2022-34` | grupo: epp-r2022-34 → `epp-r2020-34` (años 2020, 2021, 2022, 2023)                                          |
| `epp-2022-41` | eje: Personal y social → Comunicación                                                                       |
| `epp-2022-43` | eje: Comunicación → Entorno                                                                                 |
| `epp-2022-45` | enunciado: «directas o de↵TIC» → «directas o de TIC»                                                        |
| `epp-2022-50` | eje: Personal y social → Entorno                                                                            |
| `epp-2022-52` | alternativa C: «Esun dibujo» → «Es un dibujo»                                                               |
| `epp-2023-01` | eje: Comunicación → Currículum y normativa                                                                  |
| `epp-2023-02` | eje: Entorno → Currículum y normativa                                                                       |
| `epp-2023-04` | eje: Comunicación → Currículum y normativa                                                                  |
| `epp-2023-05` | eje: Personal y social → Currículum y normativa                                                             |
| `epp-2023-06` | eje: Personal y social → Currículum y normativa                                                             |
| `epp-2023-09` | eje: Comunicación → Currículum y normativa                                                                  |
| `epp-2023-12` | enunciado: «es \| primera» → «es la primera»                                                                |
| `epp-2023-18` | eje: Comunicación → Personal y social                                                                       |
| `epp-2023-19` | eje: Comunicación → Personal y social                                                                       |
| `epp-2023-25` | eje: Comunicación → Personal y social                                                                       |
| `epp-2023-26` | eje: Comunicación → Personal y social                                                                       |
| `epp-2023-29` | eje: Comunicación → Personal y social                                                                       |
| `epp-2023-30` | grupo: epp-r2021-21 → `epp-r2020-29` (años 2020, 2021, 2022, 2023)                                          |
| `epp-2023-32` | eje: Desarrollo integral → Comunicación                                                                     |
| `epp-2023-33` | alternativa C: «descrubrir» → «descubrir»                                                                   |
| `epp-2023-34` | grupo: epp-r2022-34 → `epp-r2020-34` (años 2020, 2021, 2022, 2023)                                          |
| `epp-2023-41` | eje: Personal y social → Comunicación                                                                       |
| `epp-2023-43` | eje: Comunicación → Entorno                                                                                 |
| `epp-2023-45` | enunciado: «directas o de↵TIC» → «directas o de TIC»                                                        |
| `epp-2023-50` | eje: Personal y social → Entorno                                                                            |
| `epp-2023-52` | alternativa C: «Esun dibujo» → «Es un dibujo»                                                               |
| `epp-2024-01` | eje: Personal y social → Currículum y normativa                                                             |
| `epp-2024-02` | eje: Entorno → Currículum y normativa                                                                       |
| `epp-2024-03` | eje: Comunicación → Currículum y normativa                                                                  |
| `epp-2024-04` | eje: Personal y social → Currículum y normativa                                                             |
| `epp-2024-07` | eje: Desarrollo integral → Entorno                                                                          |
| `epp-2024-09` | eje: Entorno → Currículum y normativa                                                                       |
| `epp-2024-12` | eje: Personal y social → Desarrollo integral                                                                |
| `epp-2024-17` | eje: Comunicación → Personal y social                                                                       |
| `epp-2024-20` | eje: Comunicación → Personal y social                                                                       |
| `epp-2024-23` | eje: Entorno → Personal y social                                                                            |
| `epp-2024-26` | eje: Comunicación → Personal y social                                                                       |
| `epp-2024-32` | eje: Currículum y normativa → Personal y social                                                             |
| `epp-2024-40` | eje: Currículum y normativa → Comunicación                                                                  |
| `epp-2024-41` | eje: Entorno → Comunicación                                                                                 |
| `epp-2024-43` | eje: Entorno → Comunicación                                                                                 |
| `epp-2024-45` | enunciado: «”La vida en el mar”» → «“La vida en el mar”»                                                    |
| `epp-2024-54` | eje: Personal y social → Entorno                                                                            |
| `epp-2024-55` | eje: Comunicación → Entorno                                                                                 |
| `epp-2024-58` | eje: Comunicación → Entorno                                                                                 |
| `epp-2024-59` | eje: Desarrollo integral → Entorno                                                                          |

Correcciones de texto que ya venían así en la imagen original: `epp-2017-26`, `2017-37`, `2017-44`, `2017-53`, `2018-11`, `2018-40`, `2018-52`, `2022-33`, `2022-52` y `2024-45`. En `epp-2022-12` el «|» venía de la imagen recortada (la palabra «la» quedó cortada en el borde). En `epp-2021-29` la imagen dice «sonidos», no «sonido:».

## Dudas de clave

Ninguna clave se cambió. Decide Benjamin.

| id            | Clave oficial | La mía                  | Razonamiento                                                                                                                                                                                                                                                                                                                                        |
| ------------- | ------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `epp-2017-40` | A             | A (enunciado con error) | A oficial (densidad) es la intención, pero el enunciado dice que la glicerina sube sobre el agua; la glicerina es más densa que el agua (1,26 g/cm³) y queda abajo. La clave se mantiene, el error está en el enunciado original.                                                                                                                   |
| `epp-2017-45` | B             | A (o ambigua)           | B oficial; el esquema muestra placas que se separan (límite divergente), que origina volcanismo o una fosa tectónica (rift), no una fosa marina, que se forma por subducción en un límite convergente. Mi respuesta: A, o la pregunta queda ambigua.                                                                                                |
| `epp-2017-57` | D             | D o B (ambigua)         | D oficial (Eusebio Lillo, autor de la letra actual de 1847). El primer himno (1819) fue de Bernardo de Vera y Pintado (B), así que «el autor del himno nacional» admite dos lecturas. Sugiero precisar con una nota.                                                                                                                                |
| `epp-2018-13` | B             | D                       | B oficial (simbólico). La escena tiene roles asignados e interacción entre dos niños («señor constructor»), que es la definición de juego sociodramático (D). Discutible.                                                                                                                                                                           |
| `epp-2018-54` | A             | C                       | A oficial (tangrama). Las relaciones de orientación espacial (derecha, izquierda, arriba, abajo) se trabajan directamente con C (pulseras para identificar derecha e izquierda); el tangrama apunta a composición de figuras. Mi respuesta: C.                                                                                                      |
| `epp-2022-36` | B             | ninguna clara           | B oficial («no incorpora adverbios»). El relato sí usa un adverbio («no estaba»), y el objetivo evaluado trata de estructuras oracionales y conjugaciones, no de adverbios. Lo que falla en el relato es la estructura de la última oración (no queda claro quién atrapa a quién). Ninguna alternativa lo describe bien; la pregunta es discutible. |
| `epp-2024-06` | C             | D                       | C oficial (Mateo dice que no puede seguir jugando con Sofía porque no comparte). Ese desempeño describe el conflicto pero no una estrategia para resolverlo. D (Andrea le pide a Francisco compartir los materiales y le da la razón) es un intento de resolución dialogada. Mi respuesta: D.                                                       |
| `epp-2024-35` | A             | D                       | A oficial (copiar «mamá» o «papá»). La escritura emergente consiste en que el párvulo escriba libremente con sus propios signos; copiar una palabra modelo no es producir signos propios. D (escribir libremente su nombre junto al dibujo) calza con el objetivo y la estrategia. Mi respuesta: D.                                                 |

No hay grupos con claves distintas entre años (se revisaron todos, incluidos los nuevos).

## Pendientes

1. **Prueba 2023 completa.** Las 58 preguntas de 2023 tienen el mismo texto, las mismas claves (salvo la 11) y usan las mismas imágenes de 2022 (`/q/2022-NN.webp`); no hay imágenes propias de 2023. Hay que confirmar con el PDF oficial de 2023 que la prueba fue efectivamente la misma. Si lo fue, conviene dejarlo dicho en una nota; si no, faltan la transcripción y las imágenes reales de 2023.
2. **Imágenes recortadas al borde derecho** (necesitan recortarse de nuevo desde el PDF): `epp-2022-12` (se pierde «la»), `epp-2021-29` (se pierde la coma después de «sonidos»). Con texto pegado al borde pero legible: `epp-2021-06`, `epp-2021-15`, `epp-2022-11`, `epp-2022-20`.
3. **`epp-2024-45`:** el enunciado nombra mantarraya, delfín, tiburón y tortuga de mar, pero la alternativa A habla del pingüino, que no está en la lista. Viene así en la prueba. ¿Se agrega una nota `obs`?
4. **`epp-2017-40`:** el enunciado dice que la glicerina sube sobre el agua, lo que es físicamente incorrecto (la glicerina es más densa). ¿Se agrega una nota `obs` que lo aclare sin cambiar la clave?
5. **`epp-2017-57`:** sugiero una nota `obs` que explique que la letra original del himno (1819) es de Bernardo de Vera y Pintado y la actual (1847) de Eusebio Lillo.
6. **Grupo nuevo `epp-r2017-47`** (2017-47, 2018-38, 2019-35): es la misma tabla de tipos de reproducción y la misma respuesta (tiburón), pero el ejemplo de ovíparo cambia (avestruz o tortuga) y en 2017 la pregunta está redactada de otra forma. Lo agrupé siguiendo el criterio de los grupos existentes, que ya toleran cambios de redacción; si prefieres que cuenten como preguntas distintas, basta quitar `g` y `rep` en `epp-2017-47`.
7. **Criterio de ejes.** Reclasifiqué solo cuando el eje no tenía relación con el contenido (por ejemplo, la Guerra del Pacífico en «Currículum y normativa»). Dejé sin tocar los casos de borde, como teorías del desarrollo aplicadas a una situación de matemática. Si quieres un criterio más estricto, puedo hacer una segunda pasada.

## Hallazgos de interfaz

- En muchas preguntas de 2021 y 2022 la imagen original subraya palabras clave del enunciado («más adecuada», «directamente», «respectivamente»). En modo `t` ese subrayado se pierde, y en la prueba real cambia cómo se lee la pregunta. Podría mostrarse con `<u>` o negrita si el formato lo permitiera.
- Las imágenes de 2021 y 2022 vienen recortadas casi sin margen; en pantallas angostas, al ampliar, la última letra de algunas líneas queda pegada al borde.
- Las preguntas de 2023 muestran como imagen original la de 2022 (`/q/2022-NN.webp`). Si un estudiante amplía la imagen, no hay nada que le indique que es la misma prueba.

## Segunda pasada: reportes de Victoria

Victoria reportó problemas que la primera pasada no detectó. La comparación con OCR ignoraba saltos de línea y viñetas, y el control de caracteres raros aceptaba «=». Con eso a la vista se revisó todo el banco buscando el mismo tipo de error.

| Reporte                                                                       | Resultado                                                                                                                                                                      |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `epp-2022-27` y `epp-2022-28`: «=» en lugar de viñeta                         | Corregido (ahora «•»), también en 2023.                                                                                                                                        |
| `epp-2022-41`: diálogo unido en un párrafo                                    | Corregido: cada intervención en su línea, también en 2023.                                                                                                                     |
| `epp-2022-11`: clave oficial 2022 sería A                                     | **No cambiado.** Va a dudas de clave (abajo).                                                                                                                                  |
| `epp-2021-06`, `2021-11`, `2021-12`, `2021-14`, `2021-15`: falta el subrayado | Es cierto, pero no se puede corregir solo con datos: el texto se muestra como texto plano (`Texto.tsx`) y una marca como `<u>` aparecería literal. Va a hallazgos de interfaz. |
| `epp-2022-01`: sin descripción                                                | Revisé la imagen y el texto coincide; no encontré el problema. Falta saber qué vio Victoria.                                                                                   |

Búsqueda del mismo error en todo el banco (con la imagen a la vista):

| id            | Corrección                                                                                                                                                                                                                                                                            |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `epp-2017-25` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2017-31` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2017-40` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2017-49` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2017-54` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2018-20` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2018-25` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2018-41` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2018-42` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2018-43` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2018-45` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2018-52` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2019-32` | indicadores de logro: Nombran al menos una semejanza → indicadores de logro:↵• Nombran al menos una semejanza; plantas. De acuerdo con lo planificado → plantas.↵De acuerdo con lo planificado; plantas. Nombran al menos una diferencia → plantas.↵• Nombran al menos una diferencia |
| `epp-2019-33` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2019-39` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2019-44` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2020-12` | descripción: En esta → descripción:↵En esta                                                                                                                                                                                                                                           |
| `epp-2020-19` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2020-38` | definición: “Los → definición:↵“Los                                                                                                                                                                                                                                                   |
| `epp-2020-54` | Sociocultural: Comunica → Sociocultural:↵• Comunica; comunidad. Describe → comunidad.↵• Describe; comunidad. ¿Qué experiencia → comunidad.↵¿Qué experiencia                                                                                                                           |
| `epp-2021-11` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2021-13` | pregunta final pegada al párrafo anterior → en línea propia                                                                                                                                                                                                                           |
| `epp-2022-27` | viñetas «=» → viñetas «•»                                                                                                                                                                                                                                                             |
| `epp-2022-28` | viñetas «=» → viñetas «•»                                                                                                                                                                                                                                                             |
| `epp-2022-41` | favoritos”. La educadora pregunta → favoritos”.↵La educadora pregunta; pintura?”. Martina responde → pintura?”.↵Martina responde                                                                                                                                                      |
| `epp-2023-27` | viñetas «=» → viñetas «•»                                                                                                                                                                                                                                                             |
| `epp-2023-28` | viñetas «=» → viñetas «•»                                                                                                                                                                                                                                                             |
| `epp-2023-41` | favoritos”. La educadora pregunta → favoritos”.↵La educadora pregunta; pintura?”. Martina responde → pintura?”.↵Martina responde                                                                                                                                                      |
| `epp-2024-27` | cuchara. Estación 3 → cuchara.↵Estación 3; kraft. Estación 2 → kraft.↵Estación 2; mandarinas. Estación 4 → mandarinas.↵Estación 4                                                                                                                                                     |

`epp-2024-12` también tiene la pregunta final pegada al párrafo, pero así viene en la imagen original; se dejó igual.

### Reportes adicionales de Victoria

| Reporte                                                             | Resultado                                                                                                                                                                                                                        |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `epp-2021-31`: «Mezcla 1» y «Mezcla 2» en una sola línea            | Corregido: van en líneas separadas en las cuatro alternativas, igual que la imagen. Se corrigió también `epp-2020-48`, que es la misma pregunta (grupo `epp-r2020-48`). Ninguna otra alternativa del banco tiene esa estructura. |
| `epp-2021-29`, `2021-37`, `2021-38` y `2020-07`: falta el subrayado | Ciertos; ya estaban en la lista de subrayados de abajo. Requieren el cambio de interfaz.                                                                                                                                         |

### Duda de clave adicional

| id                                                                       | Clave en el banco | La mía | Razonamiento                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------ | ----------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `epp-2022-11` (grupo `epp-r2020-11`: 2020-11, 2021-08, 2022-11, 2023-11) | B                 | B      | Según Victoria, la planilla oficial 2022 (EP-123(22) Claves) marca A, igual que la de 2023. Por contenido, el estilo democrático es B (razonar, normas y afecto); A describe un estilo permisivo. Si la planilla 2022 de verdad dice A, hoy el banco no sigue la clave oficial de 2022, y hay que decidir lo mismo que se decidió para 2023-11: dejar B con una nota `obs` («La planilla oficial de 2022 marca A…») o usar A. No tengo la planilla para confirmarlo. |

### Subrayados del original (para cuando la interfaz los soporte)

Detección automática de subrayados en las imágenes; la lista puede estar incompleta: `2018-12`, `2018-33`, `2018-51`, `2018-54`, `2019-02`, `2019-15`, `2019-18`, `2019-21`, `2019-23`, `2019-32`, `2019-47`, `2019-49`, `2019-53`, `2020-07`, `2020-15`, `2020-30`, `2020-40`, `2020-47`, `2020-52`, `2021-06`, `2021-11`, `2021-12`, `2021-14`, `2021-15`, `2021-20`, `2021-29`, `2021-37`, `2021-38`. Casi siempre se subraya «más adecuada/o», «directamente» o «principalmente».

### Explicaciones pedagógicas (2017–2024)

Las 452 preguntas del banco tienen su explicación en `src/data/ecep/ebs/parvularia/explicaciones/AAAA.json` (formato de `docs/explicaciones.md`; las preguntas de grupo comparten la del representante) y la sección está activada con `explicaciones: true`. Las claves que se mantienen como en la planilla oficial pero son discutibles llevan una nota «Marcada para revisión» dentro de la explicación. Pendientes de decisión:

| id                      | Clave | Duda                                                                                                         |
| ----------------------- | ----- | ------------------------------------------------------------------------------------------------------------ |
| `epp-2017-40`           | —     | Glicerina: la clave no es del todo clara.                                                                    |
| `epp-2017-45`           | B     | Fosa marina frente a placas divergentes.                                                                     |
| `epp-2017-57`           | —     | Himno: letra vigente (Lillo) frente a la de Vera y Pintado (1819).                                           |
| `epp-2018-09`           | C     | Psicomotricidad fina frente a ejercicios con los pies.                                                       |
| `epp-2018-13`           | B     | Juego simbólico frente a sociodramático.                                                                     |
| `epp-2018-18`           | A     | Absurdos verbales: ¿pragmática o semántica?                                                                  |
| `epp-2018-23`           | B     | Familia de palabras: semántica (B) frente a morfosintáctica (D).                                             |
| `epp-2018-40`           | A     | Predicción frente a hipótesis.                                                                               |
| `epp-2018-54`           | —     | Tangrama (A) frente a pulseras (C).                                                                          |
| `epp-2019-13`           | B     | Relato con más errores.                                                                                      |
| `epp-2019-17`           | C     | Inmersión temática (C) frente a lectura pública (B).                                                         |
| `epp-2020-13`           | B     | Agarre digital pronado.                                                                                      |
| `epp-2020-48` (2021-31) | C     | En la pregunta de mezclas, A también podría servir.                                                          |
| `epp-2021-22`           | C     | Prelingüística: C frente a D.                                                                                |
| `epp-2022-15`           | —     | Vacunas del PNI: vigencia (rotavirus).                                                                       |
| `epp-2022-36`           | B     | Adverbios (B) frente a articulación vibrante (D).                                                            |
| `epp-2024-06`           | C     | Mateo decide no jugar más con Sofía: ¿resuelve o evita el conflicto?                                         |
| `epp-2024-14`           | B     | La D también describe consecuencias del estilo permisivo.                                                    |
| `epp-2024-34`           | B     | Con las tarjetas pollo, gato, gorro y pala hay dos pares con el mismo sonido inicial.                        |
| `epp-2024-35`           | A     | Copiar «mamá» o «papá» (A) frente a escribir libremente su nombre (D), más cercano a la escritura emergente. |
| `epp-2024-53`           | A     | Un polerón no es un utensilio doméstico ni un objeto tecnológico.                                            |
| `epp-2024-54`           | B     | La A también menciona una norma explícita ante sismos, pero repite lo que dijo la educadora.                 |
