# Informe de auditoría: Gráfica (TP)

## Resumen

| Año  | Preguntas | Fuente                       | Observaciones                                                       |
| ---- | --------- | ---------------------------- | ------------------------------------------------------------------- |
| 2017 | 60        | PDF de texto                 | Carga directa.                                                      |
| 2018 | 60        | PDF de texto                 | Carga directa.                                                      |
| 2019 | 60        | PDF de texto                 | Carga directa.                                                      |
| 2020 | 60        | PDF OCR                      | Mismo examen que 2019 (misma clave); se reutilizó el banco de 2019. |
| 2021 | 60        | PDF OCR                      | Mismo examen que 2019 (misma clave); se reutilizó el banco de 2019. |
| 2022 | 42        | PDF OCR                      | Examen de 42 ítems (formato distinto a los demás años).             |
| 2023 | 42        | PDF OCR                      | Mismo examen que 2022 (misma clave); se reutilizó el banco de 2022. |
| 2024 | 60        | PDF de texto, claves en xlsx | Carga directa.                                                      |

Total: 444 preguntas, 2017–2024.

## Estructura

Se definieron 5 ejes, correspondientes a los 5 dominios del Temario ECEP 2026 de Gráfica:

- Pre-impresión (71)
- Impresión (214)
- Post-impresión (40)
- Competencias Genéricas en la Especialidad de Gráfica (20)
- Enseñanza-Aprendizaje y Conocimiento del Currículum de EMTP (99)

Modos: 421 `t` (texto), 17 `h` (con figura), 6 `i` (opciones solo imagen). 100 grupos de preguntas repetidas entre años.

## Correcciones de carga

- El año 2023 estaba inicialmente mal configurado como examen de 60 ítems en modo OCR; se detectó que en realidad es un examen de 42 ítems (igual formato que 2022) y se corrigieron los parámetros de recorte antes de volver a cargarlo (mismo tipo de ajuste que se hizo en la auditoría de Gastronomía).
- Varias preguntas de imposición de páginas con opciones solo imagen quedaron marcadas como `m:"i"` (2017-16, 2018-14, 2018-17, 2019-16, 2021-16, heredada a 2020-16 por repetición).
- Cinco preguntas tenían recortes de figura que en realidad correspondían a ruido de diagramación (pie de página con RUT/Sexo/Sala, o listas de especificaciones técnicas de un producto mal segmentadas como imagen): 2017-60, 2018-15, 2018-35, 2018-38 y 2019-35. Se reconstruyeron como texto plano con su contenido completo.
- El examen 2021 presentó una franja extensa de preguntas (ítems 2, 10, 16 al 19, 23 al 26 y 48 al 60) con el OCR fuertemente degradado: en varios casos el texto de una alternativa "se filtraba" antes de la lista A)-D), revelando que todo el bloque de opciones estaba corrido en una posición. Se resolvió releyendo directamente la página original del PDF fuente (renderizada de nuevo a mayor resolución) y transcribiendo el enunciado y las alternativas completas para cada ítem afectado.
- La figura de la pregunta 2021-16 (imposición de catálogo con 4 opciones de imagen) estaba recortada a mitad de la opción C, sin la opción D; se volvió a recortar desde la página original del PDF para incluir las 4 alternativas completas.
- Se detectó un error de agrupamiento automático: 11 preguntas de la sección genérica/enseñanza (ítems 24, 46, 48, 50, 52, 53, 55, 56, 57, 58, 59 y 60) habían sido enlazadas como "repetidas" entre 2019/2020/2021 por compartir el mismo formato de examen, pero varias de ellas tienen enunciado y/o clave oficial distintos entre años (p. ej. el ítem 48 trata temas de especialidades distintas en cada año, y los ítems 46/50/52/53/55/56/57/58 comparten el mismo enunciado y opciones pero la clave oficial marca una alternativa distinta según el año). Se separaron esos ítems para que cada año tenga su propia explicación, sin modificar ninguna clave oficial.

## Verificaciones

- Las 17 preguntas con figura (`m:"h"`) se revisaron una a una contra la imagen recortada, confirmando que todas corresponden a elementos gráficos genuinos (tablas de viscosidad/pH de tintas, diagramas de imposición de páginas, fotografías de productos, símbolo de riesgo biológico, listas de especificaciones técnicas de archivos digitales).
- Se ejecutó `chk_r.py` y `build2.py` para cada año: "faltan 0" en los 8 años, sin preguntas pendientes de explicación.
- Se verificó que todas las rutas de imagen (`img`/`ie`) referenciadas en el banco existen en `public/ecep/eb-grafica-tp/`.

## Dudas de clave

_Revisión 2026-12-14: se revisaron las dudas de este informe contra el banco actual. La mayoría depende de planos, figuras o tablas normativas (DS 66/2007, catálogos técnicos) que requieren acceso a la imagen original o a la norma exacta; se mantienen como pendientes por falta de una fuente verificable con suficiente confianza. Se mantiene la clave oficial en todos los casos de este informe._


| Pregunta(s)                                                                                                                  | Detalle                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2017-15, 2017-39, 2017-42                                                                                                    | No se pudo verificar con fuente abierta el cálculo o el procedimiento exacto detrás de la clave oficial (imposición de trípticos, hendido antes de plegar, causa de rasgado en troquelado). Se mantiene la clave oficial.                                                                                                                                                                                                 |
| 2017-16, 2018-14, 2018-15, 2018-17                                                                                           | Preguntas de imposición/medición con opciones solo imagen o cálculo geométrico; no se pudo verificar en detalle contra la imagen el fundamento exacto de la clave. Se mantiene la clave oficial.                                                                                                                                                                                                                          |
| 2019-21, 2019-28, 2019-37, 2019-42                                                                                           | No se pudo verificar con fuente abierta la nomenclatura exacta de Preps, el cálculo de aprovechamiento de pliego, el mecanismo de cambio de tono por tensión de bobinado, ni la cifra exacta de fresado. Se mantiene la clave oficial.                                                                                                                                                                                    |
| 2022-14, 2022-24, 2022-31, 2022-32, 2022-39                                                                                  | Dudas puntuales sobre el contenido pedagógico exacto que relaciona reología de tinta con mezcla sustractiva, la distinción entre "díptico" y "cuadernillo" en la organización de un pliego, la nomenclatura del "tamaño mercurio", el mecanismo exacto de falla de secado por acidez del papel, y el criterio exacto de humedad relativa para evitar quiebres al plegar. Se mantiene la clave oficial en todos los casos. |
| 2024-15, 2024-17, 2024-18, 2024-36                                                                                           | Dudas sobre la distinción exacta entre indicadores de evaluación de un RIP, entre "orden de medición" y "medición relativa y absoluta" como contenido de refuerzo, y entre rúbrica y pauta de cotejo para evaluar cumplimiento de pasos. Se mantiene la clave oficial en todos los casos.                                                                                                                                 |
| 2020-46, 2020-48, 2020-50, 2020-52, 2020-53, 2020-55, 2020-56, 2020-57, 2020-58, 2021-46, 2021-50, 2021-53, 2021-56, 2021-57 | Ítems genéricos/pedagógicos donde la clave oficial de 2019 difiere de la de 2020/2021 pese a tener el mismo enunciado y las mismas opciones (ver "Correcciones de carga"). Se mantiene la clave oficial de cada año en su explicación respectiva, sin asumir que una esté "mal" frente a la otra.                                                                                                                         |

## Explicaciones

Se redactaron explicaciones propias para 383 preguntas (todas las de 2017-2019, 2022, 2024, más los ítems de 2020/2021 que no pudieron reutilizarse por discrepancia de clave) y se reutilizaron 61 explicaciones ya existentes en otros bancos para preguntas genéricas/pedagógicas idénticas compartidas entre especialidades TP.

## Observaciones sobre la interfaz

Ninguna funcional. Como sugerencia menor, igual que en auditorías anteriores: para preguntas `m:"i"` (opciones solo imagen, usadas aquí en ítems de imposición de catálogo) convendría verificar que las cuatro miniaturas se vean con suficiente nitidez en pantallas pequeñas, ya que la diferencia entre las opciones puede ser sutil (orden de páginas).
