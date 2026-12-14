# Informe de auditoría: Instalaciones Sanitarias (TP)

## Resumen

| Año  | Preguntas | Fuente                       | Observaciones                                                |
| ---- | --------- | ---------------------------- | ------------------------------------------------------------ |
| 2017 | 60        | PDF de texto                 | Carga directa.                                               |
| 2018 | 60        | PDF de texto                 | Carga directa.                                               |
| 2019 | 60        | PDF de texto                 | Carga directa.                                               |
| 2020 | 60        | PDF de texto                 | Carga directa.                                               |
| 2021 | 46        | PDF OCR                      | Examen de 46 ítems (no 60); ver "Correcciones de carga".     |
| 2022 | 42        | PDF OCR                      | Examen de 42 ítems (formato distinto a los demás años).      |
| 2023 | —         | No existe                    | No se encontró examen de esta especialidad para el año 2023. |
| 2024 | 60        | PDF de texto, claves en xlsx | Carga directa.                                               |

Total: 388 preguntas, 2017-2022 y 2024 (sin 2023; 2021 con 46 ítems).

A diferencia de otras especialidades TP auditadas hasta ahora (Gráfica, Gastronomía), en Instalaciones Sanitarias **no existe ningún año que sea un examen repetido (DUP) de otro**: se comparó la cadena de claves oficiales de los 7 años entre sí (todas las combinaciones posibles) y ninguna coincide exactamente. Por lo tanto, cada año tiene su propio conjunto completo de preguntas y explicaciones propias (salvo los ítems genéricos/pedagógicos que se repiten textualmente entre años o que se reutilizaron desde otras especialidades).

## Estructura

Se definieron 5 ejes, correspondientes a los 5 dominios del Temario ECEP 2026 de Instalaciones Sanitarias:

- Estudio de Proyectos Sanitarios y de Gas
- Instalación de Proyectos Sanitarios
- Mantenimiento de Redes y Artefactos Sanitarios y de Gas
- Competencias Genéricas en la Especialidad de Instalaciones Sanitarias
- Enseñanza-Aprendizaje y Conocimiento del Currículum de EMTP

Modos: 250 `t` (texto), 123 `h` (con figura), 15 `i` (opciones solo imagen). El alto número de preguntas con figura (123 de 388, un 32%) es consistente con el carácter de la especialidad, centrada en lectura e interpretación de planos de agua potable, gas y alcantarillado.

## Correcciones de carga

- El año 2021 (PDF en modo OCR) falló por completo en la carga inicial (ningún ítem encontrado): el texto del número de pregunta en este PDF se ubica en una posición horizontal (`x0≈85-92`) más a la derecha que el umbral por defecto del detector (`xmax=60`); se corrigió subiendo el umbral a 95, lo que resolvió casi todos los ítems.
- Tras corregir el umbral anterior, quedaron sin encontrar los ítems 45 a 60 del año 2021. Se verificó contra el propio PDF (que tiene solo 29 páginas, terminando en el ítem 46) y contra la tabla de claves oficiales del año (que también termina en el ítem 46) que **el examen 2021 tiene 46 ítems, no 60**; se corrigió el total esperado en la configuración.
- Con el total correcto, solo quedó sin resolver el ítem 45 de 2021; se detectó que el OCR había transcrito el número de la pregunta como "A5.-" en vez de "45.-" (confusión de dígito 4 por letra A); se corrigió directamente en la caché de texto reconocido y se volvió a cargar ese ítem.
- Varias preguntas de distintos años (2017-01/02/03, 2018-01/05/38, 2018-28, 2019-01/16/38, 2020-16, 2021-10, 2022-06, 2024-11/19) tienen las cuatro alternativas como imágenes (planos, símbolos, diagramas de zanja, tipos de línea), sin texto de opción; se marcaron como `m:"i"` tras verificar visualmente cada caso.
- Un conjunto de preguntas presentaba un problema recurrente de reconocimiento de texto en dos columnas (el enunciado dividido en dos bloques que el lector intercaló con las primeras letras de las alternativas, por ejemplo "A 90°. La normativa..." mezclado dentro de una opción, o un literal "A" y "C" de la columna derecha filtrándose en medio del enunciado de la columna izquierda): 2018-07, 2018-16, 2018-43, 2018-44, 2018-59, 2019-07, 2019-09, 2019-12, 2019-13, 2019-20, 2019-21, 2020-08, 2020-17, 2021-12, 2021-25, 2021-43, 2024-36, además de los tres ítems de "cubicación de fittings" repetidos en 2017-11/2018-12/2019-13. En todos los casos se reconstruyó el enunciado y las opciones leyendo directamente la imagen de la pregunta recortada desde el PDF original.

## Verificaciones

- Se revisó una muestra representativa de las 123 preguntas con figura (`m:"h"`), confirmando que corresponden a planos técnicos genuinos (isométricos de agua potable, cortes de zanja, esquemas de gas, detalles constructivos de fosa séptica, tramos de alcantarillado), sin ruido de diagramación ni recortes corruptos.
- Se verificaron manualmente las 15 preguntas `m:"i"` (opciones solo imagen), confirmando en cada caso que se trata de ítems legítimos de identificación de símbolos, diagramas de sección transversal o tipos de línea, y no de errores de reconocimiento de opciones de texto.
- Se ejecutó `chk_r.py` y `build2.py` para cada año: "faltan 0" en los 7 años, sin preguntas pendientes de explicación ni discrepancias entre la clave oficial y el razonamiento de la explicación.
- Se verificó que todas las rutas de imagen (`img`/`ie`) referenciadas en el banco existen en `public/ecep/eb-instalaciones-sanitarias-tp/`.

## Dudas de clave

_Revisión 2026-12-14: se revisaron las dudas de este informe contra el banco actual. La mayoría depende de planos, figuras o tablas normativas (DS 66/2007, catálogos técnicos) que requieren acceso a la imagen original o a la norma exacta; se mantienen como pendientes por falta de una fuente verificable con suficiente confianza. Se mantiene la clave oficial en todos los casos de este informe._


| Pregunta(s)                                                                                                         | Detalle                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2017-10, 2017-12, 2017-16, 2017-18, 2017-34, 2017-45                                                                | No se pudo verificar con precisión total contra el plano o esquema original la suma exacta de cotas, el cálculo de soportes, el diámetro fuera de norma o el detalle gráfico de las piezas. Se mantiene la clave oficial en todos los casos.                |
| 2018-04, 2018-11, 2018-13, 2018-14, 2018-39, 2018-41, 2018-45                                                       | Dudas sobre la simbología exacta de una cámara, sumas de cotas en croquis, o la secuencia constructiva exacta frente a napa freática. Se mantiene la clave oficial en todos los casos.                                                                      |
| 2019-05, 2019-08, 2019-09, 2019-10, 2019-11, 2019-13, 2019-19, 2019-20, 2019-21, 2019-22, 2019-25, 2019-32, 2019-36 | Cálculos de volumen, cotas o distancias que no pudieron verificarse con precisión total contra el plano original, y una duda sobre el procedimiento exacto exigido por el fabricante en una electrofusión. Se mantiene la clave oficial en todos los casos. |
| 2020-06, 2020-12, 2020-13, 2020-14, 2020-19, 2020-31, 2020-32, 2020-37, 2020-38                                     | Conteos y cálculos de metrajes, tablas de volumen normativo y detalles gráficos de esquemas que no se pudieron verificar con total precisión. Se mantiene la clave oficial en todos los casos.                                                              |
| 2021-05, 2021-12, 2021-22                                                                                           | Altura exacta de la te de prueba en caseta de GLP y longitud máxima de chimenea según la figura 40 del DS 66/2007. Se mantiene la clave oficial en todos los casos.                                                                                         |
| 2022-10                                                                                                             | Duda sobre la existencia exacta de un "manual basado en código ASME" como recurso específico de referencia. Se mantiene la clave oficial.                                                                                                                   |
| 2024-16, 2024-22, 2024-28, 2024-29, 2024-31, 2024-46, 2024-47, 2024-50, 2024-51, 2024-54, 2024-55, 2024-59          | Contenido exacto a reforzar, criterio de comparación entre cámaras, alturas mínimas de relleno, volúmenes y potencias según tablas del DS 66/2007, y causa exacta de variación de presión. Se mantiene la clave oficial en todos los casos.                 |

## Explicaciones

Se redactaron explicaciones propias para 317 preguntas (prácticamente la totalidad de 2017-2022 y 2024, dado que no existe ningún año duplicado de otro) y se reutilizaron 71 explicaciones ya existentes en otros bancos (de otras especialidades TP) para preguntas genéricas/pedagógicas idénticas (herramientas tecnológicas, principios curriculares, retroalimentación formativa, etc.).

## Observaciones sobre la interfaz

Ninguna funcional. Como sugerencia menor, igual que en auditorías anteriores: dado el alto porcentaje de preguntas con figura en esta especialidad (32%), convendría verificar que el recorte de plano se vea con suficiente nitidez al ampliar en pantallas pequeñas, ya que varios esquemas isométricos tienen anotaciones de texto pequeño (diámetros, cotas) que son parte necesaria de la lectura de la pregunta.
