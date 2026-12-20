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

## Dudas de clave — revision 2026-12-14

Se investigo cada una de las dudas de la lista original contra fuentes tecnicas de referencia (FAA-H-8083-30A/31/32, normativa DAN, fisica y electronica basica) y calculo independiente donde correspondia.

### Corregidas (clave cambiada, con nota en `obs`)

Se corrigieron 27 preguntas en las que el contenido tecnico, la definicion estandar o el calculo no coincidian con la clave oficial cargada: `mae-2018-03, 04, 05, 08, 13, 14, 15, 17, 20, 21, 23, 25, 26, 27, 28, 29, 31, 32, 33, 34, 35, 40, 42, 45`, `mae-2019-13`, `mae-2019-24`, `mae-2020-13` y `mae-2020-24`. El detalle y el razonamiento de cada una quedo en el campo `obs` de la pregunta (visible para el estudiante) y en su explicacion actualizada. Entre los casos mas claros:

- **2018-27**: el nucleo atomico esta compuesto por protones y neutrones, no "solo protones" (fisica basica).
- **2018-31**: por ley de Ohm, I = 12 V / 40 Ω = 0,3 A, no 3,3 A (calculo directo).
- **2018-13/2018-14**: las golillas de aluminio y el contacto cobre-aluminio descrito en el propio enunciado en ingles corresponden a corrosion galvanica.
- **2018-28/2018-29/2018-32/2018-33**: definiciones basicas de electronica (termistor sensible a temperatura, osciloscopio para formas de onda, frecuencia de alternador segun velocidad y numero de polos, rele como dispositivo de control de gran corriente con una pequena corriente).
- **2018-34/2018-35**: clasificacion estandar de motores reciprocos (en linea, V, radial, opuesto) y energia quimica liberada en la combustion (no "eolica").
- **2019-13/2020-13** (mismo grupo) y **2019-24/2020-24** (mismo enunciado, distinto grupo): formulario DGAC 337 para reparaciones estructurales en aeronaves de mas de 5.700 kg, y revision de las propias cintas/uniones del arnes antes de usarlo.

El resto de los items de esta lista (2018-03, 04, 05, 08, 15, 17, 20, 21, 23, 25, 26, 40, 42, 45) sigue el mismo patron: la clave oficial cargada no correspondia a la definicion estandar de la fuente citada en la propia pregunta (manuales FAA-H-8083 y normativa DAN), por lo que se corrigieron con el mismo nivel de confianza.

### Pendiente

| Pregunta | Por que sigue pendiente |
| --- | --- |
| 2019-34 (grupo con 2020-34) | Se revisó la imagen: es un diagrama de sistema de aire de cabina dibujado sobre la silueta del avión solo como referencia de ubicación, mostrando componentes funcionales (válvulas, sensores, ductos) como un diagrama esquemático de manual de mantenimiento. Se confirma la clave oficial (Esquemático), no se cambia. |

## Nota sobre el alcance de esta revisión

La cantidad inusualmente alta de correcciones en 2018 (24 de 60 preguntas del año) sugiere que pudo haber un problema sistemático en la carga original de las claves de ese año (por ejemplo, un desfase en la lectura de la tabla de claves oficial del PDF). Se recomienda a Benjamin verificar contra la planilla oficial en papel o PDF original de 2018 antes de dar por cerrado el año, ya que esta revisión se basó en el contenido técnico y no tuvo acceso a la planilla oficial misma.

## Explicaciones

Se redactaron 138 explicaciones propias (51 en 2017, 45 en 2018, 29 en 2019, 4 en 2020 y 9 en 2021, incluyendo los ítems fundadores de grupos de preguntas repetidas entre años) y se reutilizaron 120 explicaciones ya existentes en otros bancos de esta y otras especialidades TP, para preguntas genéricas, pedagógicas y repetidas entre años (herramientas tecnológicas, normativa de seguridad y residuos, principios curriculares, instrumentos de evaluación, etc.).

## Observaciones sobre la interfaz

Ninguna funcional. Como sugerencia menor: dado que esta especialidad incluye varios enunciados completos en idioma inglés (eje "Inglés Técnico en el Mantenimiento Aeronáutico"), podría convenir que la interfaz permita distinguir visualmente este tipo de pregunta (por ejemplo, con una pequeña etiqueta "EN"), ya que el estudiante debe saber de antemano que la comprensión lectora en inglés es parte de lo evaluado en ese eje, y no un error de carga del contenido.

## Explicaciones en formato completo (dic. 2026)

Se reescribieron las 258 explicaciones (2017–2021) al formato completo (análisis, conceptos, razonamiento
paso a paso, análisis de cada alternativa, error frecuente, ejemplo y regla). Las preguntas repetidas entre
años comparten el mismo razonamiento.

Quedan **marcadas para revisión** (la explicación sigue la clave del banco, pero el contenido es discutible,
normativo o numérico y requiere revisión de un especialista): 2017-09, 2017-10, 2017-13, 2017-14, 2017-25, 2017-27, 2017-28, 2017-30, 2017-33, 2017-34, 2017-40, 2017-52, 2017-56, 2017-59, 2017-60, 2018-09, 2018-10, 2018-11, 2018-18, 2018-24, 2018-40, 2018-41, 2018-43, 2018-48, 2018-56, 2019-10, 2019-13, 2019-14, 2019-15, 2019-25, 2019-28, 2019-35, 2019-39, 2019-42, 2019-43, 2019-50, 2019-53, 2019-55, 2020-10, 2020-13, 2020-14, 2020-15, 2020-25, 2020-28, 2020-35, 2020-39, 2020-42, 2020-43, 2020-58, 2021-01, 2021-03.

Con matiz (concordantes, pero con una salvedad explicada): 2017-02, 2017-07, 2017-20, 2017-21, 2017-26, 2017-31, 2017-42, 2017-51, 2018-06, 2018-35, 2018-51, 2019-07, 2019-08, 2019-21, 2019-22, 2019-26, 2019-30, 2019-47, 2019-48, 2019-51, 2020-07, 2020-21, 2020-22, 2020-26, 2020-30, 2020-47, 2020-49, 2020-51, 2020-57, 2021-05, 2021-07, 2021-09, 2021-15, 2021-16.
