# Informe de auditoría — Educación Física Básica (edfisica)

## Resumen

| Ítem | Cantidad |
|---|---|
| Preguntas revisadas | 395 (2017–2022, 2024; todos los años disponibles) |
| Correcciones aplicadas | 7 (5 de modo/transcripción + 2 de alternativas mal transcritas) |
| Pendientes (requieren decisión de Benjamin) | 9 pares/grupos de posibles duplicados sin agrupar + 1 artefacto de OCR |
| Dudas de clave | 0 |
| Explicaciones agregadas | 395/395 (100%, incluyendo duplicados agrupados) |

## Correcciones aplicadas

### Modo (`m`) mal clasificado — preguntas de texto marcadas como `i` (todo en imagen)

| id | Antes | Después | Detalle |
|---|---|---|---|
| ebe-2017-39 | `m:"i"`, sin `s`/`o` | `m:"t"`, con texto y alternativas transcritas | Pregunta de fútbol/visión periférica, texto plano con alternativas en texto. |
| ebe-2018-58 | `m:"i"` | `m:"h"`, `pre` + alternativas en texto | Enunciado con diagrama de piso de danza; alternativas en texto (Pequén/Refalosa/Cielito/Palomita). |
| ebe-2019-58 | `m:"i"` | `m:"t"` | Pregunta de minibásquetbol "no aplica", texto plano. |
| ebe-2020-44 | `m:"i"` | `m:"t"` | Misma pregunta que ebe-2017-39 (fútbol/visión periférica), no estaba agrupada vía `g`. |
| ebe-2021-40 | `m:"i"` | `m:"t"` | Misma pregunta que ebe-2017-39, tampoco agrupada vía `g`. |

### Alternativas mal transcritas (OCR concatenado/garbled)

| id | Problema | Corrección |
|---|---|---|
| ebe-2018-14 | Opciones de test Navette/Ruffier mezcladas en texto ilegible | Transcritas de la imagen original, cotejadas contra el enunciado. |
| ebe-2018-16 | Opciones de circuito (Resistencia anaeróbica/Fuerza explosiva/Agilidad/Velocidad) concatenadas | Transcritas de la imagen original. |

### Otro

| id | Problema | Corrección |
|---|---|---|
| ebe-2018-58 | `m:"h"` sin campo `ie` (imagen de explicación), fallaba la verificación de datos | Se asignó `ie` = `img` (misma imagen ya existente en el banco); no existe un archivo `/f/` dedicado para esta pregunta. Ver Hallazgos de interfaz. |

**Claves (`c`):** se verificaron los 395 valores de clave contra las planillas oficiales del Mineduc (PDFs/XLSX de los 7 años) — **0 discrepancias**. No fue necesario corregir ninguna clave.

**Imágenes:** se verificó que todas las rutas de `img`/`ie` referenciadas existen en `public/ecep/eb-edfisica/` — 0 faltantes (salvo el caso de `ie` corregido arriba).

## Dudas de clave

Ninguna. Las 395 claves oficiales coinciden exactamente con las planillas del Mineduc.

## Pendientes (requieren decisión de Benjamin)

Se detectaron preguntas que se repiten entre años con el mismo contenido (enunciado y alternativas) pero **no están vinculadas** mediante los campos `g`/`rep` del banco. Por la regla de auditoría, no se modificó la agrupación directamente (afecta el progreso de práctica de los usuarios y la lógica de `unicas()`/`representante()`), pero se dejan aquí para que Benjamin decida si corresponde agruparlas:

| Preguntas | Tema |
|---|---|
| ebe-2019-10 ≈ ebe-2020-10 | Golpe de antebrazo en voleibol (mismas opciones en recuadro) |
| ebe-2019-43 ≈ ebe-2020-43 | Diagramas "acompañar la jugada" |
| ebe-2019-58 ≈ ebe-2020-58 | Minibásquetbol, principio "no aplica" |
| ebe-2017-14 ≈ ebe-2020-59 | Diabetes tipo I |
| ebe-2017-23 ≈ ebe-2020-60 | Test de fuerza abdominal con fotos |
| ebe-2017-39 ≈ ebe-2020-44 ≈ ebe-2021-40 | Fútbol, visión periférica (ya corregidas de `m` en esta auditoría, pero no agrupadas) |
| ebe-2018-58 ≈ ebe-2019-38 | Danza folclórica — diseño de piso |
| ebe-2019-35 ≈ ebe-2021-08 | Gimnasia artística, voltereta atrás con apoyo de manos |

Nota: se revisó también ebe-2018-27 frente a ebe-2022-01 (ambas tratan cifosis/hiperlordosis) y **se confirmó que no son duplicadas** — el contenido es distinto.

Adicionalmente: `ebe-2019-09` tiene un artefacto residual de OCR (una línea suelta "A") justo antes de las alternativas en el texto crudo original; es un detalle menor que no afecta el contenido final, solo se deja registrado.

## Hallazgos de interfaz

- `ebe-2018-58` no tiene una imagen dedicada de explicación (carpeta `/f/`) a diferencia del resto de las preguntas en modo `h`; se reutilizó la imagen del enunciado (`img`) como `ie` para no dejar el campo vacío. Si se genera más adelante un recorte dedicado, puede reemplazarse.

## Explicaciones

Se agregaron explicaciones a las 395 preguntas del banco (287 "primarias" con contenido original, más 108 que son copias within-group de preguntas agrupadas vía `g`/`rep`, a las que se les copió la misma explicación de su representante del grupo, dado que comparten enunciado, alternativas y clave). La prueba de cobertura (`Explicaciones Educación Física Básica: cobertura`) pasa sin pendientes.
