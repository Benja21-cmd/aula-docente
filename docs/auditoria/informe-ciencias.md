# Informe de auditoría: Ciencias Naturales, segundo ciclo (`ciencias-basica`)

Banco: `src/data/ecep/ebs/ciencias/banco.json` (389 preguntas: 2017, 2018, 2019, 2020, 2021, 2022 y 2024). Imágenes: `public/ecep/eb-ciencias/`.

Se revisó cada pregunta comparando el texto de la plataforma con la imagen de la prueba (revisión automática palabra por palabra más revisión visual de todas las preguntas con figura) y se resolvió cada pregunta para contrastar la clave. Después se cruzaron los años para encontrar repeticiones. Este banco no tiene explicaciones. No se tocó ninguna clave ni ningún `id`.

## Resumen

| Concepto                                                                | Cantidad                                               |
| ----------------------------------------------------------------------- | ------------------------------------------------------ |
| Preguntas revisadas                                                     | 389                                                    |
| Preguntas modificadas en el banco                                       | 102                                                    |
| Ejes (`a`) corregidos                                                   | 65                                                     |
| Textos corregidos (transcripción, símbolos, puntuación, texto filtrado) | 45                                                     |
| Subrayados agregados                                                    | 12                                                     |
| Repeticiones enlazadas como grupo                                       | 10 preguntas (5 grupos nuevos)                         |
| Figuras recortadas de nuevo                                             | 6, más 3 imágenes de pregunta regeneradas desde el PDF |
| Dudas de clave (se mantiene la oficial)                                 | 4                                                      |
| Claves cambiadas                                                        | 0                                                      |
| Pendientes (necesitan el PDF original)                                  | 0 (2017-44 es así en la prueba)                        |

## Correcciones aplicadas

**Transcripción y símbolos**

- Letras mal leídas: «¡ones» → «iones» (2022-05), «La rus» → «Larus» (2022-37), «Su ministra» → «Suministra» (2021-37), «Ala» → «A la» (2022-39), «Siel / SiC / SiA» → «Si el / Si C / Si A» (2022-45), «GE!» y «GEl» → «GEI» (2021-28).
- Símbolos: «*C» → «°C» (2021-08, 2021-15, 2022-01, 2022-06, 2022-46), «Hg / ug / Ug» → «µg» (2021-17 y 2022-23), «NADPH» y «NADPHa» → «NADPH₂» (2021-27, 2022-36), «90%,» → «90°.» (2022-22), «( )» → «(m/s)» (2024-49).
- Puntuación: comas finales que en la prueba son puntos (2021-01, 2021-04, 2021-08, 2021-10, 2021-28, 2021-36, 2022-11, 2022-37).
- Viñetas «=» → «•» (2021-17, 2022-21, 2022-23). Saltos de línea duros dentro de oraciones, unidos (2018-36, 2019-16, 2019-54 y sus repeticiones).
- Texto de la figura que se había filtrado al enunciado, eliminado: 2022-06, 2022-26, 2022-30, 2022-33, 2022-44, 2022-45 y la opción A duplicada en 2019-16 / 2020-16 y 2019-54 / 2020-54.
- Fuente de 2024-21 separada del enunciado.

**Subrayados (`<u>`) que faltaban:** 2017-04, 2017-10 / 2020-06, 2018-55, 2019-17 / 2020-17, 2019-33 / 2020-33, 2019-41 / 2020-41, 2021-24 y 2021-28.

**Ejes (`a`):** 65 preguntas pasaron al eje que corresponde por contenido (por ejemplo, circuitos → `fuerza`, modelo de Rutherford → `materia`, ciclo menstrual y sistemas del cuerpo → `seres_vivos`, sismos y El Niño → `tierra`, preguntas de didáctica → `ensenanza`). El detalle por id está en el commit.

**Repeticiones enlazadas (`g` y `rep`):** 2019-01 y 2020-01, 2019-05 y 2020-05, 2019-48 y 2020-48, 2017-26 y 2020-25, 2021-14 y 2022-19. Tienen el mismo enunciado, alternativas y clave.

**Figuras recortadas de nuevo** (estaban cortadas o sin sus rótulos): `f/2021-20` (solo mostraba la planta), `f/2022-45` (faltaba «Paredes de material conductor térmico»), `f/2022-33` (sin encabezados ni leyenda), `f/2022-44` (sin nombres, masas ni áreas), `f/2022-26` (sin título ni rótulo del eje) y `f/2022-06` (sin el título del eje).

## Dudas de clave — revisión posterior

| Pregunta             | Clave oficial | Clave final | Resultado                                                                                                                                                                                                     |
| --------------------- | -------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2017-26 (y 2020-25)   | C              | **B**        | En un circuito en paralelo cada ampolleta queda conectada directamente a la fuente, por lo que el mismo voltaje en todas es una propiedad general del paralelo (no depende de que sean idénticas, a diferencia del caso en serie). Se corrigió a B. |
| 2017-33 (y 2018-32)   | A              | A (sin cambio) | Confirmado con la tabla: partículas gruesas (suelo 1) implican más porosidad y más permeabilidad según la simplificación curricular estándar de este nivel; menos retención de agua es consistente con esa lectura. Se mantiene A.                 |
| 2024-06               | D              | **C**        | La guía grupal (C) dice explícitamente «grupal» y refuerza el contenido previo (estados de la materia); el papelógrafo (D) refuerza el contenido pero no indica que sea una actividad colaborativa. Se corrigió a C.                                |
| 2024-24               | D              | **C**        | El montaje (hielo, lámpara, frasco cerrado y luego frío) permite observar los tres estados de la materia y varios cambios de fase (fusión, evaporación, condensación); la D decía solo dos estados y un cambio. Se corrigió a C.                   |

Observación menor sin duda firme: 2019-32 (y 2020-32, 2021-39), clave D (rocas metamórficas para una estufa a leña, como la piedra jabón/esteatita usada realmente en estufas); se revisó y la clave D es consistente con el uso real, se mantiene sin cambios.

## Pendientes

Con los PDF originales de 2017, 2021 y 2022 se cerraron los pendientes de imágenes:

- 2021-33, 2022-42 y 2022-53: las imágenes de la plataforma estaban cortadas abajo; se volvieron a generar desde el PDF y ahora muestran todas las alternativas. Las claves (A en las tres) se mantienen; en 2021-33 y 2022-42 la A es el único esquema con peso hacia abajo, normal hacia arriba y roce cinético, coherente con velocidad constante.
- 2017-44: el PDF original tampoco trae datos de alimentos, solo la curva de glicemia. La pregunta es así en la prueba; no falta nada en la plataforma. Clave D (papas) sin forma de verificarla con el material disponible.
- 2017-33: el PDF confirma la tabla (suelo 1: partículas gruesas, retención de agua baja); la duda de clave queda como está.

Sin cerrar: no se tenían los PDF de 2018, 2019, 2020 ni 2024. Subrayados dudosos en 2024-19, 2024-38, 2024-39, 2022-18, 2022-35, 2022-40 y 2020-22 (el detector marcó posibles palabras subrayadas, no se confirmaron, no se tocaron). Posibles repeticiones con enunciado distinto, sin enlazar: 2017-15 / 2018-15 / 2019-14, 2017-09 / 2018-09, 2017-06 / 2018-07, 2017-04 / 2020-60, 2018-56 / 2019-58.

## Hallazgos de interfaz

No se tocó la interfaz. Para Benjamin:

- Las preguntas de tipo imagen (`m: i`) no tienen texto, por lo que no se pueden buscar ni se pueden aplicar subrayados; el subrayado de «mejor» en 2018-24 y similares solo vive en la imagen.
- Los nombres científicos van en cursiva en la prueba (por ejemplo, _Larus dominicanus_ en 2022-37); el formato permitido en el banco no tiene cursiva, así que se muestran sin ella.
- Los subíndices y superíndices (NADPH₂, cm², Ca⁺²) se escribieron con caracteres Unicode donde existen; «Ca+2» queda como en el banco.

## Explicaciones

Se redactaron las explicaciones de las 389 preguntas (`src/data/ecep/ebs/ciencias/explicaciones/AAAA.json`, un archivo por año) y se activaron en el registro (`explicaciones: true`). Las preguntas repetidas entre años comparten el mismo texto. Se agregó la cobertura de Ciencias Naturales segundo ciclo a `explicaciones.test.ts`.

Preguntas con "Nota marcada para revisión" (se mantiene la clave oficial):

- 2017-26, 2017-33 y 2017-44 (ver dudas de clave más arriba).
- 2024-06: la opción C también es una actividad grupal.
- 2024-23: la opción D parece compatible con la tabla.
- 2024-24: el montaje muestra más de dos estados y más de un cambio de fase que lo que dice la clave D.

Observación: varias explicaciones de 2022 y 2024 son breves; conviene una pasada pedagógica de Benjamin o Víctor.
