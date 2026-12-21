# Informe: completar carga de Vestuario y Confección Textil TP (2018-2024)

## Resumen

Esta especialidad ya tenía cargada y auditada la prueba 2017 (60 preguntas, con explicaciones). Se
agregaron los años 2018 a 2024, usando los PDF oficiales (prueba y planilla de claves) entregados por
el cliente. **La prueba 2017 y sus explicaciones no se modificaron**: solo se agregaron preguntas
nuevas al banco.

| Año  | Preguntas cargadas | Observación                                                                                           |
| ---- | ------------------ | ----------------------------------------------------------------------------------------------------- |
| 2017 | 60                 | Ya estaba cargada y auditada (sin cambios).                                                           |
| 2018 | 60                 |                                                                                                       |
| 2019 | 60                 |                                                                                                       |
| 2020 | 60                 |                                                                                                       |
| 2021 | 60                 | Año con más preguntas en modo imagen completa por errores de OCR, pero todas quedaron con su recorte. |
| 2022 | 42                 | 42 preguntas oficiales, no 60.                                                                        |
| 2023 | 42                 | 42 preguntas oficiales, no 60.                                                                        |
| 2024 | 60                 |                                                                                                       |

Total: 444 preguntas, sin exclusiones (a diferencia de otras especialidades de esta tanda, en este
caso no hubo preguntas que debieran descartarse por falta de imagen o texto). Las claves oficiales se
mantienen tal cual figuran en la planilla/PDF del Ministerio; no se cambió ninguna.

## Cómo se cargó

- Las planillas de claves de 2017 a 2020 son PDF escaneados sin capa de texto; se transcribieron a
  mano, página por página, leyendo la tabla renderizada como imagen.
- Las de 2021 a 2023 sí traen capa de texto. La de 2024 viene en Excel.
- La prueba 2023 mostró el mismo desfase visto en otras especialidades: se confirmó contra la última
  página de la planilla de claves que tiene 42 preguntas oficiales, no 60; se ajustó el año 2022 de la
  misma forma (ya detectado automáticamente por la herramienta).
- El año 2021 (modo OCR) tuvo una tasa de error más alta al separar enunciado de alternativas, pero a
  diferencia de otras especialidades cargadas en esta misma tanda, ninguna pregunta quedó sin imagen
  ni tuvo que excluirse: las que no se pudieron separar en texto quedaron en modo imagen completa.

## Ítems pendientes de transcripción manual

132 preguntas (de las 444) quedaron en modo imagen completa (`m: "i"`), sin `s`/`o` en texto, por el
habitual problema de alternativas en dos columnas o enunciados con figura. Además, 42 preguntas que sí
quedaron en modo texto (todas de 2018 a 2024) tienen alternativas que probablemente se mezclaron con
una tabla o figura del enunciado; quedan marcadas en `obs` para revisión manual.

## Clasificación de ejes (`a`)

Las preguntas de 2017 mantienen el eje que ya tenían asignado (no se tocaron). Las preguntas nuevas
(2018-2024) se clasificaron con un clasificador automático por palabras clave, usando los 5 ejes ya
definidos para la especialidad (materiales y maquinaria, diseño y patronaje, confección, competencias
genéricas, enseñanza-aprendizaje). Es una primera pasada: las preguntas en modo imagen o con enunciados
muy breves (que remiten a "la imagen anterior") suelen caer en el eje por defecto (confección), que
también es el dominio con más contenido real. Falta una auditoría pregunta por pregunta de esta
clasificación.

## Explicaciones en formato completo (dic. 2026)

Se reescribieron en formato paso a paso las explicaciones de las pruebas 2017 a 2024 (444 preguntas con explicación). Se siguió la clave oficial; cuando no se pudo verificar un dato, la explicación lo indica como «concordante con matiz» o «marcada para revisión». En 8 preguntas de 2017 la explicación anterior de la planilla mencionaba otra alternativa distinta de la clave; se siguió la clave y se señaló el matiz. Las pruebas 2020 y 2021 repiten casi por completo las de 2017 a 2019, y la 2023 es copia exacta de la 2022, por lo que comparten explicaciones con ellas.

| Año | Preguntas | Marcadas para revisión | Clave cambiada por DeProfe | Concordantes con matiz |
|---|---|---|---|---|
| 2017 | 60 | 4 | 1 | 45 |
| 2018 | 60 | 2 | 2 | 47 |
| 2019 | 60 | 6 | 3 | 47 |
| 2020 | 60 | 5 | 0 | 44 |
| 2021 | 60 | 6 | 0 | 52 |
| 2022 | 42 | 4 | 0 | 38 |
| 2023 | 42 | 4 | 0 | 38 |
| 2024 | 60 | 3 | 0 | 57 |

Las preguntas «marcadas para revisión» y las de «clave cambiada por DeProfe» conviene confirmarlas con la fuente oficial antes de darlas por definitivas.

## Limitaciones y pendientes

- **Explicaciones**: cubren las pruebas 2017 a 2024 en formato completo (ver sección anterior).
- 42 preguntas con posible mezcla de alternativas y tabla, marcadas en `obs` para revisión manual.
- Clasificación de ejes de 2018-2024: primera pasada automática, pendiente de revisión fina.
