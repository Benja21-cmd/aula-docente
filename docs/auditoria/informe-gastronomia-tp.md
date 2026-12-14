# Informe de auditoría: Gastronomía (TP)

## Resumen

| Año  | Preguntas | Fuente                       | Observaciones                                                                          |
| ---- | --------- | ---------------------------- | -------------------------------------------------------------------------------------- |
| 2017 | 60        | PDF de texto (33.EMTP-GASTR) | Carga directa.                                                                         |
| 2018 | 60        | PDF de texto                 | Carga directa.                                                                         |
| 2019 | 60        | PDF de texto                 | Carga directa.                                                                         |
| 2020 | 60        | PDF de texto                 | Carga directa.                                                                         |
| 2021 | 60        | PDF OCR                      | Idéntica a 2020 (misma clave); se reutilizó el banco y las explicaciones de 2020.      |
| 2022 | 42        | PDF OCR                      | Examen de 42 ítems (formato distinto a los demás años).                                |
| 2023 | 42        | PDF OCR                      | Examen de 42 ítems; preguntas propias, no es repetición de 2022 pese al mismo formato. |
| 2024 | 60        | PDF de texto, claves en xlsx | Carga directa.                                                                         |

Total: 444 preguntas, 2017–2024.

## Estructura

Se definieron 9 ejes, correspondientes a los 9 dominios del Temario ECEP 2026 de Gastronomía:

- Planificación de la Producción Gastronómica (27)
- Higiene y Seguridad en Gastronomía (47)
- Técnicas Generales de Producción Gastronómica (109)
- Técnicas de Bodega (9)
- Servicio de Comedor (27)
- Técnicas de Producción Gastronómica de Cocina y Coctelería (46)
- Técnicas de Producción Gastronómica de Pastelería y Repostería (51)
- Competencias Genéricas en la Especialidad de Gastronomía (24)
- Enseñanza-Aprendizaje y Conocimiento del Currículum de EMTP (104)

Modos: 400 `t` (texto), 36 `h` (con figura), 8 `i` (opciones solo imagen). 95 grupos de preguntas repetidas entre años.

## Correcciones de carga

- El año 2023 estaba inicialmente mal configurado como examen de 60 ítems en modo OCR; se detectó que en realidad es un examen de 42 ítems (igual formato que 2022) y se corrigieron los parámetros de recorte antes de volver a cargarlo.
- Varias preguntas quedaron mal segmentadas por el OCR y se corrigieron manualmente contra la imagen original: preguntas de montaje de plato con opciones solo imagen (2017-42, 2018-3, 2018-41, 2019-39) quedaron marcadas como `m:"i"`.
- Dos preguntas de "menú vegano" (2019-7, 2020-10) habían sido recortadas como figura por error; se reconstruyeron como texto completo con su lista de viñetas.
- Tres preguntas (2017-60, 2018-30, 2019-40) tenían recortes de figura que en realidad correspondían a ruido de diagramación (pie de página del formulario, listas de texto o arrastre de la imagen de la pregunta anterior); se convirtieron a texto plano.
- Se reconstruyó el enunciado completo de tres preguntas donde el OCR cortó el texto a mitad de una lista o tabla (2022-19, 2022-30, 2022-31).
- Se corrigieron errores de reconocimiento de símbolos en varias opciones: "°C" leído como "*C" o "%", el símbolo "®" leído como "(1)" o "(;)", y palabras partidas como "Auntipo" o "Ala rusa".

## Verificaciones

- Se comprobó mediante lectura directa de las imágenes que las 36 preguntas con figura (fichas técnicas, diagramas de flujo HACCP, tablas de rotación FIFO, montajes de plato) están correctamente recortadas y corresponden a su enunciado.
- Se verificó por igualdad de clave que el examen 2021 es idéntico al de 2020 y se reutilizó su banco y sus explicaciones.
- Se verificó con `reuse.py` que 77 de las 444 explicaciones podían reutilizarse de otras especialidades o años ya auditados; el resto (367, incluyendo las de 2020 que después cubrieron también 2021) se redactaron específicamente para esta especialidad.
- Se contrastó cada "Correcta" de las explicaciones contra la clave oficial (`chk_r.py`) antes de cada carga; los desajustes detectados se corrigieron (ver sección de dudas).

## Dudas de clave

_Revisión 2026-12-14: se revisaron las dudas de este informe contra el banco actual. La mayoría depende de planos, figuras o tablas normativas (DS 66/2007, catálogos técnicos) que requieren acceso a la imagen original o a la norma exacta; se mantienen como pendientes por falta de una fuente verificable con suficiente confianza. Se mantiene la clave oficial en todos los casos de este informe._


No se modificó ninguna clave oficial. Se dejaron notas de duda (`n=`) donde la justificación técnica no pudo verificarse de forma independiente o donde otra alternativa también parecía razonable, manteniendo siempre la clave oficial:

| Pregunta                           | Duda                                                                                                                                                                                                                                      |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2020-07, 2020-15, 2020-17          | Composición exacta de algunas preparaciones típicas no verificable en fuente abierta.                                                                                                                                                     |
| 2022-33, 2022-36, 2022-35          | Identificación de imagen de montaje y de ingredientes típicos (macho ruso, morchella/changle) no verificable en detalle.                                                                                                                  |
| 2023-15, 2023-16, 2023-18, 2023-37 | Detalle exacto de algunas combinaciones de menú y de un procedimiento de pastelería no verificable en fuente abierta.                                                                                                                     |
| 2023-20                            | La clave señala que 65 °C de temperatura interna es insuficiente para carne molida; no se pudo verificar el valor exacto exigido por el RSA para este caso, aunque el criterio (mayor riesgo microbiológico en carne molida) es correcto. |
| 2024-19, 2024-32, 2024-53, 2024-59 | Detalle exacto de una combinación de menú, de un componente opcional del etiquetado, de un paso de pastelería y de una causa de defecto en hallullas no verificable en fuente abierta.                                                    |

## Explicaciones

Se redactaron explicaciones propias para 367 preguntas (incluidas las de 2020, que cubren también 2021 por tratarse del mismo examen) y se reutilizaron 77 ya existentes de otras especialidades. Todas pasaron la verificación de concordancia entre la alternativa marcada como correcta en la explicación y la clave oficial.

## Observaciones sobre la interfaz

Ninguna: no se tocó la interfaz. Se sugiere, para una futura revisión de UI, considerar la visualización de preguntas con opciones de solo imagen (`m:"i"`) en pantallas pequeñas, ya que esta especialidad tiene 8 preguntas de ese tipo (montaje de platos).
