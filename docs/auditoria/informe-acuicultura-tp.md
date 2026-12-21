# Informe: carga de Acuicultura TP

## Resumen

Especialidad nueva, cargada por primera vez desde los PDF oficiales (prueba y planilla de claves)
entregados por el cliente. Se cargaron las 8 pruebas disponibles (2017 a 2024, 444 preguntas en
total). Las pruebas de 2022 y 2023 tienen 42 preguntas oficiales cada una (no 60) y son, según los
PDF oficiales, **exactamente la misma prueba repetida** (mismo cuadernillo y misma planilla de
claves, verificado pregunta por pregunta).

| Año  | Preguntas | Pendientes de transcripción |
| ---- | --------- | --------------------------- |
| 2017 | 60        | 0                           |
| 2018 | 60        | 0                           |
| 2019 | 60        | 0                           |
| 2020 | 60        | 0                           |
| 2021 | 60        | 23 (+ 1 imagen incompleta)  |
| 2022 | 42        | 17                          |
| 2023 | 42        | 17                          |
| 2024 | 60        | 0                           |

Las claves oficiales se mantienen tal cual figuran en la planilla/PDF del Ministerio; no se cambió
ninguna.

## Cómo se cargó

- Las pruebas de 2017 a 2020 y 2024 vienen con texto extraíble en el PDF; 2021 a 2023 son PDF
  escaneados y se procesaron con OCR (tesseract, español).
- **Los archivos de 2021 vienen con el nombre cambiado**: el PDF llamado
  `EMTP-ACUICUL(21).pdf` contiene en realidad la planilla de claves (2 páginas, solo números y
  letras), y el llamado `EMTP-ACUICUL(21)_claves.pdf` (28 páginas) contiene la prueba completa
  escaneada. Se usaron intercambiados, según su contenido real, no según su nombre.
- La planilla de claves de 2017 a 2020 es una tabla sin capa de texto (imagen/vectorial); se
  transcribió a mano, leyendo directamente la imagen de cada página contra el PDF oficial, para no
  arriesgar una lectura OCR incorrecta de la clave.
- La de 2021 y 2023 trae texto extraíble (una vez corregido el intercambio de 2021); la de 2024 viene
  en un Excel (`.xlsx`) con una fila por pregunta.
- Las imágenes de cada pregunta (`public/ecep/eb-acuicultura-tp/q/`) y, cuando corresponde, la figura
  o tabla del enunciado (`.../f/`) se recortaron automáticamente del PDF original.

## Ítems pendientes de transcripción manual (`m: "i"`, sin texto extraído)

57 preguntas (de las 444) quedaron en modo imagen completa (`m: "i"`), sin `s`/`o` en texto, porque la
extracción automática no logró separar las cuatro alternativas del enunciado (normalmente porque el
PDF original las ordena en dos columnas). Cada una queda con una nota en `obs` indicando que falta
transcribirla desde la imagen. Las de 2022 y 2023 son las mismas 17 preguntas en ambos años (mismo
cuadernillo repetido), así que en la práctica son 17 preguntas distintas por transcribir, no 34.

La pregunta `acui-2021-21` quedó además con un problema adicional: el recorte automático de su imagen
quedó incompleto (solo se ve parte de las alternativas C y D); queda marcada en `obs` para recortarla
de nuevo desde el PDF original.

Además, 18 preguntas que sí quedaron en modo texto (`m: "h"`) tienen alternativas que probablemente se
mezclaron con una tabla del enunciado durante la extracción automática. Quedan marcadas con una nota
en `obs` para que se revisen contra la imagen y se corrijan a mano.

## Clasificación de ejes (`a`)

Los ejes se asignaron con un clasificador automático por palabras clave (reproducción, crecimiento y
sanidad del cultivo, cosecha, seguridad y medio ambiente, competencias genéricas, enseñanza-
aprendizaje). Es una primera pasada: no hay garantía de que cada pregunta haya quedado en el eje
correcto, en particular las 57 preguntas en modo imagen (`m: "i"`), que no tienen texto para clasificar
y quedaron con el eje por defecto (marcadas en `obs`). Falta una auditoría pregunta por pregunta de
esta clasificación.

## Limitaciones y pendientes

- **Sin explicaciones todavía.** La especialidad queda con `explicaciones: false` en `registro.ts`:
  las 444 preguntas tienen banco, imágenes y clave, pero no el desarrollo paso a paso. Se agregarán en
  una carga posterior, siguiendo el mismo proceso que las demás especialidades ya explicadas.
- Los ejes de `areas.ts` se definieron a partir del temario oficial 2026 del CPEIP, agrupando sus 6
  dominios en 6 ejes; esta agrupación es una propuesta razonable, no una clasificación oficial, y
  puede ajustarse.
- 57 preguntas en modo imagen (una de ellas con la imagen incompleta) y 18 con alternativas
  posiblemente mezcladas quedan pendientes de transcripción/corrección manual (detalle arriba).
- No se intentó resolver dudas de clave: se tomó siempre la clave oficial de la planilla/PDF/Excel
  correspondiente.


## Explicaciones en formato completo (dic. 2026)

Se reescribieron las 443 explicaciones (2017 a 2024) al formato completo: análisis del problema, conceptos, razonamiento paso a paso, análisis de cada alternativa, error frecuente, ejemplo, pregunta de práctica, dictamen y regla para recordar. Las preguntas repetidas entre años o con otras especialidades (la prueba 2021 coincide con la de 2020 y la 2023 con la de 2022) comparten el mismo razonamiento y se verificaron contra la imagen y la clave antes de reutilizarlas. Los ítems docentes se redactaron individualmente.

| Año | Preguntas | Marcadas para revisión | Con matiz |
| --- | --- | --- | --- |
| 2017 | 60 | 8 (2017-17, 2017-24, 2017-29, 2017-52, 2017-59, 2017-45, 2017-51, 2017-60) | 24 |
| 2018 | 60 | 6 (2018-48, 2018-51, 2018-24, 2018-29, 2018-45, 2018-50) | 30 |
| 2019 | 60 | 6 (2019-51, 2019-29, 2019-13, 2019-28, 2019-50, 2019-52) | 31 |
| 2020 | 60 | 2 (2020-17, 2020-56) | 32 |
| 2021 | 59 | 2 (2021-17, 2021-56) | 31 |
| 2022 | 42 | 0 | 18 |
| 2023 | 42 | 0 | 18 |
| 2024 | 60 | 4 (2024-16, 2024-22, 2024-31, 2024-48) | 17 |
