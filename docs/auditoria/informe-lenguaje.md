# Informe de auditoría: Lenguaje y Comunicación, segundo ciclo (`lenguaje-basica`)

Banco: `src/data/ecep/ebs/lenguaje/banco.json` (389 preguntas: 2017, 2018, 2019, 2020, 2021, 2022 y 2024). Imágenes: `public/ecep/eb-lenguaje/`.

Se revisó cada pregunta, año por año desde 2024 hacia atrás, comparando lo que muestra la plataforma (enunciado, alternativas y formato) con la imagen de la prueba, y resolviendo cada pregunta para contrastar la clave. Después se cruzaron todos los años para encontrar preguntas repetidas. Este banco no tiene explicaciones, así que no hubo que actualizarlas.

El detalle, una fila por hallazgo, está en `reporte-lenguaje.tsv` (mismo formato que la hoja «Reportes», con una columna de estado).

## Resumen

| Concepto                                                             | Cantidad               |
| -------------------------------------------------------------------- | ---------------------- |
| Preguntas revisadas                                                  | 389                    |
| Preguntas modificadas en el banco                                    | 244                    |
| Hallazgos en el reporte                                              | 156 (en 149 preguntas) |
| Formato (versos, párrafos, diálogos, títulos, fuentes, agrupaciones) | 96                     |
| Subrayados que faltaban                                              | 24                     |
| Ortografía (tildes, puntuación, palabras repetidas, cortes)          | 24                     |
| Imágenes                                                             | 9                      |
| Dudas de clave (se mantiene la oficial)                              | 3                      |
| Claves cambiadas                                                     | 0                      |
| Pendientes                                                           | 0                      |

Varias filas del reporte agrupan el mismo problema en varias preguntas (por ejemplo, el mismo poema repetido en dos o tres años), por eso hay más preguntas modificadas que filas.

## Lo más importante

- **Poemas y obras de teatro comprimidos.** Es lo más frecuente en este banco: sonetos, décimas, romances, haikus y fragmentos dramáticos venían en un solo párrafo, y muchas preguntas preguntan justamente por la forma (cuartetos y tercetos, décima, anáfora al inicio de cada verso, acotaciones). Se recuperó un verso por línea y una intervención por línea, tal como en la prueba, en todos los años donde se repiten.
- **Textos de otras preguntas pegados como imagen.** `2017-27`, `2017-35`, `2017-38`, `2018-23`, `2019-01`, `2019-12`, `2020-01` y `2020-12` mostraban, como segunda imagen, el texto de lectura de las preguntas siguientes. Se quitó (esas preguntas ya lo tienen).
- **`2019-44` y `2020-44`:** la imagen del cómic no tenía los números de las viñetas, y las alternativas hablan de «la viñeta 2» y «la viñeta 3». Se recortó de nuevo desde la prueba, con la numeración.
- **`2018-22` (y su par de 2017):** es un caligrama y la pregunta dice «según su forma»; en texto plano la figura se perdía. Quedó como imagen.
- **Subrayados:** se marcaron los 24 que trae la prueba («predomina», «más adecuada», «mejor manera», «disturba / perturba», los versos finales de «La ciudad» en 2017, etc.).
- **Preguntas repetidas sin agrupar:** 29 grupos de preguntas idénticas entre años no estaban marcados, así que en la práctica general aparecían dos o tres veces. Se agruparon. En tres de esos pares el eje no coincidía; se igualó (detalle en el reporte).
- **Ortografía:** «Goehte» (Goethe), «Esteé Lauder» (Estée), «Ramón Diaz» (Díaz), «Si, ya voy» (Sí), «caraterísticas», «es es», «el el», alternativas mal cortadas en `2017-39`, «8°Básico» sin espacio en 2020 y puntos suspensivos con espacios («[. . . ]»).

## Dudas de clave

| id            | Clave oficial | Clave en la plataforma | Resultado                                                                                                                                                                         |
| ------------- | ------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ebl-2024-47` | C             | D (corregida)           | Es una columna de opinión: los datos están al servicio del cierre argumentativo («¿Debemos frenar...? No. Pero sí es necesario... regulaciones»). El propósito predominante es promover la reflexión. Nota `obs` agregada. |
| `ebl-2024-53` | D             | C (corregida)           | La oración subrayada empieza con «si»: es condicional y marca un requisito, no una razón (que llevaría «porque»/«ya que»). Nota `obs` agregada.                                   |
| `ebl-2024-56` | B             | B (se mantiene)         | La C tiene un error: «dónde se elabora el postre» es relativa/locativa, no interrogativa, y debería ir sin tilde. La B tilda correctamente sus dos usos.                           |

## Separación entre estrofas (segunda pasada)

La plataforma descartaba las líneas en blanco, así que en los poemas no se veía dónde termina una estrofa. Se cambió `src/lib/enunciado.ts` para conservar una línea en blanco dentro del texto de lectura (la pregunta y las notas no cambian), con su prueba en `enunciado.test.ts`.

Después se revisaron contra la prueba todos los poemas del banco (unos 45 textos, incluidas las alternativas que son poemas) y se marcaron las estrofas donde la prueba las separa: `2017-43`, `2018-19`, `2018-21`, `2018-29`, `2018-32`, `2019-30`, «Crótalo» (`2019-25`, `2020-25`, `2021-21`), `2021-22`, `2021-24`, `2022-03`, `2022-19`, `2022-20`, `2022-22` y `2024-28`. Los demás poemas van sin separación en la prueba y quedaron igual.

En la misma pasada:

- `2022-20` («Venus en el pudridero»): dos versos venían pegados («Yo pienso en el gusano. ¿Oís…» y «Yo pienso en el gusano. Si veis…»).
- `2019-26` y `2020-26`: «después que con mortales bledos, tomillos y cantuesos,» es un solo verso; estaba partido en dos.
- `2017-52` y `2020-31`: la prueba dice «¡Qué tremolinatan a deshora!»; el sainete de Ramón de la Cruz dice «¡Qué tremolina / tan a deshora!». Se corrigió a «¡Qué tremolina tan a deshora!».
- `2020-34` y `2021-26`: la fuente decía «Enrique IV», pero la escena (Castillo de Kenilworth, la rebelión de Cade, acto IV, escena IX) es de «Enrique VI» (segunda parte). Se corrigió la fuente; la clave no cambia.

## Explicaciones

Se redactaron las 389 explicaciones de Lenguaje segundo ciclo (2017–2024), con el formato de `docs/explicaciones.md`. La clave oficial manda en todas. Quedan marcadas para revisión, con nota dentro de la explicación:

- ebl-2024-47: revisión posterior — se corrigió la clave a D. Es una columna de opinión: los datos de los dos primeros párrafos están al servicio del cierre argumentativo («¿Debemos frenar...? No. Pero sí es necesario... generar discusión, regulaciones»), por lo que el propósito predominante es promover la reflexión, no solo informar. Nota `obs` agregada.
- ebl-2024-53: revisión posterior — se corrigió la clave a C. La oración subrayada empieza con «si», lo que la marca gramaticalmente como condicional: plantea un requisito, no una razón (que llevaría «porque»/«ya que»). Nota `obs` agregada.
- ebl-2024-56: revisado de nuevo; se mantiene la clave oficial B. La C tiene un error: «Consulté en el café dónde se elabora el postre» es una subordinada relativa/locativa (no interrogativa), por lo que debería ir sin tilde («donde»); la B tilda correctamente sus dos usos de «donde»/«dónde». «Dondequiera» debería escribirse junto, pero eso no afecta la tildación que pregunta el ítem.
- ebl-2017-24 y su copia ebl-2018-13: con *gustar*, el sujeto es la subordinada «que nos cuenten cuentos», que no está entre las alternativas; se mantiene la B.
