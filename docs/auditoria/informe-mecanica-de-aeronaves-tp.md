# Informe de auditoría: Mecánica de Aeronaves (TP)

## Resumen

| Año  | Preguntas | Fuente       | Observaciones                                                                                                     |
| ---- | --------- | ------------ | ----------------------------------------------------------------------------------------------------------------- |
| 2017 | 60        | PDF de texto | Archivo de claves con nombre inconsistente (falta una "A"); se corrigió manualmente en la configuración de carga. |
| 2018 | 60        | PDF de texto | Carga directa.                                                                                                    |
| 2019 | 60        | PDF de texto | Carga directa.                                                                                                    |
| 2020 | 60        | PDF de texto | Dos ítems (52 y 58) requirieron reconstrucción manual (ver "Correcciones de carga").                              |
| 2021 | 18        | PDF de texto | **Examen de solo 18 ítems** (no 60); se corrigió el umbral de detección y el total esperado.                      |

Total: 258 preguntas (2017-2021). Esta especialidad solo cuenta con pruebas oficiales disponibles hasta el año 2021 (no existen exámenes 2022-2024 en el material fuente).

Modos: 249 `t` (texto), 9 `h` (con figura). No se registraron ítems `m:"i"` (opciones solo imagen).

## Estructura

Se definieron 6 ejes, correspondientes a los 6 dominios del Temario ECEP 2026 de Mecánica de Aeronaves:

- Inglés Técnico en el Mantenimiento Aeronáutico
- Fundamentos del Mantenimiento Aeronáutico
- Mantenimiento de Aeronaves
- Normativa para el Mantenimiento de Aeronaves
- Competencias Genéricas en la Especialidad de Mecánica de Aeronaves
- Enseñanza-Aprendizaje y Conocimiento del Currículum de EMTP

## Correcciones de carga

- El examen 2017 no fue emparejado automáticamente con su tabla de claves por `mkcfg.py`, debido a una inconsistencia en el nombre del archivo (el PDF principal se llama `...AERONA(17).pdf`, mientras que su archivo de claves se llama `...AERON(17)_claves.pdf`, sin la "A" final); se corrigió manualmente la entrada `"k"` en la configuración de carga.
- En 2021, el umbral de detección horizontal del número de pregunta (`xmax`) era insuficiente para ubicar el ítem 1; se corrigió de 60 a 95. Además, el total de ítems esperado se corrigió de 60 a 18, confirmado contra la tabla de claves oficiales del año (que efectivamente termina en el ítem 18) y contra el propio caché de reconocimiento óptico, que solo contenía contenido hasta ese ítem.
- Cuatro preguntas presentaron el problema recurrente de reconocimiento en dos columnas, con fragmentos del enunciado filtrándose dentro de la alternativa A: 2017-02, 2019-08, 2019-12 y 2021-15. En todos los casos se reconstruyó el enunciado y las opciones leyendo directamente la imagen de la pregunta recortada desde el PDF original.
- Se detectó un patrón similar, pero más extendido, en un grupo de preguntas de examen 2020 y 2021 referidas a análisis didáctico y gestión curricular: el enunciado real de la pregunta (incluyendo su primera alternativa) quedó capturado dentro del campo de enunciado, desplazando el resto de las alternativas una posición. Se corrigieron manualmente, leyendo el PDF de origen con `pdftotext`, los ítems 2020-52, 2020-58, 2021-04, 2021-05, 2021-06, 2021-09, 2021-11, 2021-13, 2021-14 y 2021-17.
- El ítem 2021-18 presentó el mismo problema de desplazamiento de alternativas; se corrigió de la misma forma, leyendo la imagen recortada del ítem.
- Se verificaron, contra la tabla de claves oficial de cada año (extraída con `pdftotext`), todas las claves de los ítems redactados, confirmando que los índices de respuesta correcta cargados coinciden exactamente con los publicados oficialmente.

## Verificaciones

- Se revisó cada una de las 9 preguntas con figura (`m:"h"`), confirmando que corresponden a diagramas o tablas técnicas genuinas (tabla de límites dimensionales de un "blade fan", diagrama esquemático de un sistema de aire de cabina, señalética de seguridad de "vía sin salida", tablas de troubleshooting de sistemas de alerta), sin ruido de diagramación ni recortes corruptos. Dos de ellas (2021-09 y 2020-51) corresponden al mismo pictograma de seguridad repetido entre años, verificado como legítimo.
- Se ejecutó `chk_r.py` y `build2.py` para cada uno de los 5 años: "faltan 0" en todos, sin preguntas pendientes de explicación ni discrepancias entre la clave oficial y el razonamiento de la explicación.
- Se verificó que las 258 rutas de imagen (`img`/`ie`) referenciadas en el banco existen en `public/ecep/eb-mecanica-de-aeronaves-tp/` (258 archivos en `q/`, 9 en `f/`); inicialmente el directorio no existía y las imágenes no habían sido copiadas desde el área de trabajo, lo que se corrigió antes de continuar.
- Se recalculó manualmente el circuito eléctrico de la pregunta 2018-31 (ley de Ohm, resistencias en serie) a partir de los valores indicados en el enunciado, obteniendo 0,3 A; la clave oficial marca 3,3 A (ver "Dudas de clave").

## Dudas de clave

Esta especialidad presentó un número inusualmente alto de preguntas en que la clave oficial no coincide con la respuesta que, por contenido técnico, parecería más directa o esperable. En todos los casos se verificó la clave contra la tabla oficial de claves del año correspondiente (extraída de los PDF fuente con `pdftotext`), confirmando que el valor cargado en el banco corresponde exactamente a lo publicado; se mantuvo la clave oficial en cada caso, dejando constancia de la duda en la explicación mediante una nota (`n`).

| Pregunta(s) | Detalle                                                                                                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 2018-03     | El enunciado (traducido) describe casi literalmente la definición de "motor de la aeronave", pero la clave marca "Auxiliary Power Unit".                                             |
| 2018-04     | El enunciado describe la definición estándar del "Structural Repair Manual", pero la clave marca "Illustrated Parts Catalog".                                                        |
| 2018-05     | El dato (peso máximo de despegue) se obtiene habitualmente del "Type Certificate Data Sheet", pero la clave marca "CMA Certificate".                                                 |
| 2018-08     | La descripción corresponde al dispositivo "slats" (borde de ataque), pero la clave marca "flaps".                                                                                    |
| 2018-13     | La función habitual de una golilla de aluminio en estructura de aluminio es evitar la corrosión galvánica, pero la clave marca "la fricción".                                        |
| 2018-14     | El propio texto del enunciado describe el mecanismo de la corrosión galvánica, pero la clave marca "inadecuada resistencia mecánica".                                                |
| 2018-15     | La herramienta habitual para verificar paralelismo de bielas son los bloques paralelos, pero la clave marca "calibrador de distancia".                                               |
| 2018-17     | El método descrito (combustión y análisis espectral de luz) es el análisis espectrométrico (SOAP), pero la clave marca "térmico".                                                    |
| 2018-20     | El procedimiento de peso y balance se asocia habitualmente al peso vacío y centro de gravedad, pero la clave marca "ángulo de ataque".                                               |
| 2018-21     | El "rango de temperatura crítica" se define habitualmente como el inicio del endurecimiento del metal, pero la clave marca "aparición de fisuras".                                   |
| 2018-23     | El fenómeno descrito se conoce habitualmente como "tendencia de traslación", pero la clave marca "de viraje".                                                                        |
| 2018-25     | La función del control de fricción de la palanca colectiva se describe habitualmente como evitar su propio movimiento, pero la clave marca "guiñada colectiva".                      |
| 2018-26     | La coordinación de rigging de un helicóptero se asocia al rotor principal y de cola, pero la clave marca términos de ala fija ("elevador", "estabilizador horizontal").              |
| 2018-27     | El núcleo atómico está compuesto, en general, por protones y neutrones, pero la clave marca "solo protones".                                                                         |
| 2018-28     | Un termistor es, por definición, sensible a la temperatura, pero la clave marca "variable a la luz".                                                                                 |
| 2018-29     | El instrumento que visualiza formas de onda es el osciloscopio, pero la clave marca "multímetro digital".                                                                            |
| 2018-31     | El cálculo directo por ley de Ohm (R1+R2=40Ω, V=12V) da 0,3 A, pero la clave marca 3,3 A.                                                                                            |
| 2018-32     | La frecuencia de un alternador depende de la velocidad y el número de polos, pero la clave marca "voltaje aplicado al rotor y estator".                                              |
| 2018-33     | El dispositivo que controla gran corriente con una pequeña corriente es el relé, pero la clave marca "interruptor".                                                                  |
| 2018-34     | La clasificación estándar de motores recíprocos es "en línea, en V, radial y opuesto", pero la clave marca otra combinación de términos.                                             |
| 2018-35     | La energía producida por la combustión del motor es química, pero la clave marca "eólica".                                                                                           |
| 2018-40     | El documento habitual exigido antes de instalar un componente es el formulario DGAC 8130-3, pero la clave marca "un formulario aprobado por el CMA".                                 |
| 2018-42     | La estructura habitual de un programa de capacitación es "inicial y recurrente", pero la clave marca una formulación distinta.                                                       |
| 2018-45     | La función de los EPP se describe habitualmente como protección ante medidas de control insuficientes, pero la clave marca "certifican la calidad de vida".                          |
| 2019-13     | El control normativo habitual de reparaciones en aeronaves de más de 5.700 kg usa el formulario DGAC 337, pero la clave marca "informe anual de reparaciones menores".               |
| 2019-24     | La revisión de EPP (arnés) sugiere revisar sus propias cintas y puntos de fijación, pero la clave marca "escaleras y andamios del área de trabajo" (la misma duda aplica a 2020-24). |
| 2019-34     | La imagen conserva la silueta del avión (rasgo de diagrama de instalación/pictórico), pero la clave la clasifica como "esquemático".                                                 |

## Explicaciones

Se redactaron 138 explicaciones propias (51 en 2017, 45 en 2018, 29 en 2019, 4 en 2020 y 9 en 2021, incluyendo los ítems fundadores de grupos de preguntas repetidas entre años) y se reutilizaron 120 explicaciones ya existentes en otros bancos de esta y otras especialidades TP, para preguntas genéricas, pedagógicas y repetidas entre años (herramientas tecnológicas, normativa de seguridad y residuos, principios curriculares, instrumentos de evaluación, etc.).

## Observaciones sobre la interfaz

Ninguna funcional. Como sugerencia menor: dado que esta especialidad incluye varios enunciados completos en idioma inglés (eje "Inglés Técnico en el Mantenimiento Aeronáutico"), podría convenir que la interfaz permita distinguir visualmente este tipo de pregunta (por ejemplo, con una pequeña etiqueta "EN"), ya que el estudiante debe saber de antemano que la comprensión lectora en inglés es parte de lo evaluado en ese eje, y no un error de carga del contenido.
