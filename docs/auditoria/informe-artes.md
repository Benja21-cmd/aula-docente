# Informe de auditoría — Artes Visuales Básica (artes)

## Resumen

| Ítem | Cantidad |
|---|---|
| Preguntas revisadas | 414 (2017–2022, 2024; todos los años disponibles) |
| Correcciones aplicadas | 0 |
| Dudas de clave | 0 |
| Imágenes faltantes | 0 |
| Pendientes (requieren decisión de Benjamin) | 9 pares de posibles duplicados sin agrupar |

## Correcciones aplicadas

Ninguna. La estructura de datos del banco se revisó íntegramente y no se encontraron errores de modo (`m`), transcripción visiblemente rota, ni inconsistencias estructurales (todas las preguntas `t` tienen `s`/`o`, todas las `h` tienen `ie`, todas las `i` tienen `img` y no tienen alternativas de texto sueltas).

**Claves (`c`):** se extrajeron programáticamente las 414 claves oficiales desde las planillas del Mineduc (PDFs y XLSX de los 7 años: 2017, 2018, 2019, 2020, 2021, 2022, 2024) y se compararon contra el banco — **0 discrepancias**.

**Imágenes:** se verificó que las 100% de las rutas de `img`/`ie` referenciadas en las 414 preguntas existen en `public/ecep/eb-artes/` — 0 faltantes.

## Dudas de clave

Ninguna. Las 414 claves oficiales coinciden exactamente con las planillas del Mineduc.

## Pendientes (requieren decisión de Benjamin)

Se detectaron, por similitud de enunciado, preguntas que se repiten entre años con contenido equivalente pero **no están vinculadas** mediante los campos `g`/`rep`. Se verificó manualmente cada par: en todos los casos el enunciado y la clave coinciden (solo cambia la redacción o el curso mencionado). No se modificó la agrupación (afecta el progreso de práctica de los usuarios), pero se dejan aquí para que Benjamin decida si agruparlas:

| Preguntas | Tema |
|---|---|
| eba-2017-51 ≈ eba-2021-33 | "Los nómades del mar", Paz Errázuriz |
| eba-2017-14 ≈ eba-2020-16 | Unidad "Íconos Sociales" |
| eba-2018-12 ≈ eba-2019-12 | Unidad "Creación visual, hombre y medio ambiente" |
| eba-2018-06 ≈ eba-2019-06 | Unidad "El entorno artístico: Arte contemporáneo" |
| eba-2018-07 ≈ eba-2019-07 | Unidad "Creación visual, persona y naturaleza" |
| eba-2018-15 ≈ eba-2019-15 | Unidad de Grabado |
| eba-2017-07 ≈ eba-2020-12 | Arte precolombino |
| eba-2017-34 ≈ eba-2018-22 | Collage en el Cubismo sintético |
| eba-2021-14 ≈ eba-2022-14 | Unidad "Imágenes digitales en las Artes Visuales" |

**Limitación declarada:** la búsqueda de duplicados se hizo por similitud de texto del enunciado (`s`). Las preguntas en modo `h`/`i` (180 + 29 = 209 de las 414) dependen en gran parte de una imagen para su contenido, y el campo de apoyo `pre` es mayormente texto genérico ("Observe la siguiente imagen:"), por lo que no sirve para detectar duplicados de ese tipo por similitud textual. No se revisó exhaustivamente, imagen por imagen, la posible existencia de duplicados entre preguntas basadas en imagen; si Benjamin lo requiere, se puede hacer como un segundo pase dedicado.

## Hallazgos de interfaz

Ninguno.

## Explicaciones

Pendiente (ver tarea siguiente): se procederá a escribir las explicaciones de las preguntas "primarias" del banco (no duplicadas entre sí dentro de un mismo grupo `g`), siguiendo el mismo criterio aplicado en Educación Física e Historia Básica.
