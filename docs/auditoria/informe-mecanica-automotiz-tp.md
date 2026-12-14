# Informe de auditoría: Mecánica Automotriz (TP)

## Resumen

| Año  | Preguntas | Fuente       | Observaciones                                                                                                            |
| ---- | --------- | ------------ | ------------------------------------------------------------------------------------------------------------------------ |
| 2017 | 60        | PDF de texto | Nombre de archivo con espacio final; `mkcfg.py` no lo detectó automáticamente, se agregó manualmente a la configuración. |
| 2018 | 60        | PDF de texto | Carga directa.                                                                                                           |
| 2019 | 60        | PDF de texto | Ítems 14 y 15 requirieron reconstrucción manual (ver "Correcciones de carga").                                           |
| 2020 | 60        | PDF de texto | Carga directa.                                                                                                           |
| 2021 | 60        | PDF de texto | **Examen idéntico al de 2020** (ver "Correcciones de carga").                                                            |
| 2022 | 42        | PDF de texto | Examen de 42 ítems (formato distinto a los demás años).                                                                  |
| 2023 | 42        | PDF de texto | Examen de 42 ítems; se corrigió el umbral de detección y el total esperado.                                              |
| 2024 | 60        | PDF de texto | Carga directa.                                                                                                           |

Total: 444 preguntas (2017-2024).

Modos: 379 `t` (texto), 62 `h` (con figura), 3 `i` (opciones solo imagen).

## Estructura

Se definieron 6 ejes, correspondientes a los 6 dominios del Temario ECEP 2026 de Mecánica Automotriz:

- Motores de Combustión Interna
- Sistemas Eléctricos y Electrónicos
- Sistemas de Control, Suspensión, Dirección y Frenos
- Hidráulica y Neumática
- Competencias Genéricas en la Especialidad de Mecánica Automotriz
- Enseñanza-Aprendizaje y Conocimiento del Currículum de EMTP

## Correcciones de carga

- El examen 2017 no fue detectado por `mkcfg.py` por tener un espacio final en el nombre del archivo PDF; se agregó manualmente la entrada correspondiente a la configuración de carga.
- En 2023, el umbral de detección horizontal del número de pregunta (`xmax`) era insuficiente para ubicar el ítem 1; se corrigió de 60 a 95. Además, el total de ítems esperado se corrigió de 60 a 42, confirmado contra la tabla de claves oficiales del año (que efectivamente termina en el ítem 42).
- **Se detectó que los exámenes de 2020 y 2021 son idénticos**: se compararon las cadenas de 60 claves oficiales de ambos años y coinciden exactamente; se verificó además, ítem por ítem, que el contenido de las preguntas es el mismo (la única diferencia encontrada, en el ítem 13, es una variación menor de redacción del enunciado, sin cambio de contenido ni de clave). En consecuencia, 2021 se trató como una repetición (DUP) de 2020, evitando escribir 60 explicaciones redundantes.
- Los ítems 2019-14 y 2019-15 presentaban un problema de desfase: el contenido de la pregunta 14 (componentes de una bomba bidireccional/unidireccional) había sido capturado también, por error, como contenido de la pregunta 15, mientras que el contenido real de la pregunta 15 (principio de Pascal) no había sido capturado en ningún ítem. Se verificó contra la tabla de claves oficiales (clave 14 = D, clave 15 = C, distintas entre sí) y contra el PDF original, reconstruyendo manualmente la imagen y el texto del ítem 15 a partir de la página correspondiente del documento fuente.
- Varias preguntas presentaron el problema recurrente de reconocimiento en dos columnas, con fragmentos del enunciado o de la pregunta siguiente filtrándose dentro de una alternativa: 2018-38, 2018-45, 2019-39, 2023-28, 2023-38. En todos los casos se reconstruyó el enunciado y las opciones leyendo directamente la imagen de la pregunta recortada desde el PDF original.
- Dos pares de preguntas resultaron ser el mismo contenido pero con el orden de las alternativas intercambiado entre años, por lo que no fueron agrupadas automáticamente y se trataron como ítems independientes, cada uno con su propia clave y recorte de imagen: 2017-08/2018-08 (diagrama de señal VAN de un Citroën Xsara Picasso) y 2018-24/2018-39 (propiedades del fluido hidráulico).
- El ítem 2020-13 (y, por la relación DUP, también 2021-13) había sido clasificado automáticamente como pregunta con figura (`m:"h"`) por un falso positivo del detector; se verificó que en realidad corresponde a una lista de alternativas de texto (A/B/C/D) sin imagen, y se corrigió a `ie: null`.
- Tres preguntas tienen sus cuatro alternativas como imágenes, sin texto de opción: 2017-08 (antes de la separación señalada arriba, corresponde solo a 2017), 2018-08 y 2023-35 (selección de marchas en una caja de cambios manual); se marcaron como `m:"i"` tras verificar visualmente cada caso.

## Verificaciones

- Se revisó una muestra representativa de las 62 preguntas con figura (`m:"h"`), confirmando que corresponden a diagramas técnicos genuinos (despieces de dirección y suspensión, circuitos hidráulicos y eléctricos, osciloscopios, vacuómetros, multímetros), sin ruido de diagramación ni recortes corruptos.
- Se verificaron manualmente las 3 preguntas `m:"i"` (opciones solo imagen), confirmando en cada caso que se trata de ítems legítimos de identificación visual (sinóptico de señal, selección de marcha) y no de errores de reconocimiento de opciones de texto.
- Se recalculó manualmente el circuito eléctrico de la pregunta 2019-39 (módulo TCM, cálculo de potencia disipada en una resistencia) a partir de los valores indicados en la figura, obteniendo un resultado que coincide con la clave oficial.
- Se ejecutó `chk_r.py` y `build2.py` para cada año: "faltan 0" en los 8 años (2021 cubierto automáticamente por la relación DUP con 2020), sin preguntas pendientes de explicación ni discrepancias entre la clave oficial y el razonamiento de la explicación.
- Se verificó que todas las rutas de imagen (`img`/`ie`) referenciadas en el banco (444 preguntas) existen en `public/ecep/eb-mecanica-automotiz-tp/`.

## Dudas de clave

| Pregunta(s)       | Detalle                                                                                                                                                                                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2018-14           | La clave oficial clasifica el sistema ABS/ESP como un elemento "pasivo" de seguridad, en un sentido distinto al uso habitual del término (seguridad activa/pasiva). Se mantiene la clave oficial.                                                                                                             |
| 2022-24           | No se pudo verificar con precisión total el alcance exacto del DS N°129/2002 citado en la pregunta sobre niveles de ruido. Se mantiene la clave oficial.                                                                                                                                                      |
| 2022-32 / 2023-28 | La clave oficial identifica el sensor de velocidad de la caja de transmisión (VSS) como componente de "seguridad activa", mientras que el actuador del airbag suele clasificarse como seguridad pasiva en otras preguntas de este mismo banco. Se mantiene la clave oficial en ambos ítems (comparten grupo). |
| 2023-13           | La clave oficial identifica como indicador de lista de cotejo la conexión de los bornes de la batería, un paso procedimental más básico que otros indicadores más específicos del sistema de luces evaluado. Se mantiene la clave oficial.                                                                    |
| 2024-04           | La clave oficial orienta a consultar al comité paritario de higiene y seguridad, mientras que la entrega del equipo de protección personal es, en general, un deber directo de la empresa. Se mantiene la clave oficial.                                                                                      |

## Explicaciones

Se redactaron 269 explicaciones propias (agrupadas en 94 grupos de preguntas repetidas entre años, más los ítems únicos de cada examen) y se reutilizaron 75 explicaciones ya existentes en otros bancos (de otras especialidades TP) para preguntas genéricas/pedagógicas idénticas (herramientas tecnológicas, normativa de seguridad y residuos, principios curriculares, instrumentos de evaluación, etc.). El examen 2021, al ser idéntico al de 2020, no requirió explicaciones propias adicionales.

## Observaciones sobre la interfaz

Ninguna funcional. Como sugerencia menor, igual que en auditorías anteriores: dado que varias preguntas de esta especialidad presentan imágenes con detalle técnico fino (diagramas de circuitos hidráulicos y eléctricos, símbolos normados ISO 1219, despieces mecánicos con piezas rotuladas por letras o números), convendría verificar que el recorte se vea con suficiente nitidez al ampliar en pantallas pequeñas, ya que la lectura correcta de esos rótulos es parte necesaria de la pregunta.
