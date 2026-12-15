# Informe: carga de Agropecuaria mención Agricultura TP

## Resumen

Especialidad nueva, cargada por primera vez desde los PDF oficiales (prueba y planilla de claves)
entregados por el cliente. Se cargaron las 8 pruebas disponibles (2017 a 2024, 444 preguntas en
total). Las pruebas de 2022 y 2023 tienen 42 preguntas oficiales cada una (no 60).

| Año  | Preguntas | Pendientes de transcripción |
| ---- | --------- | --------------------------- |
| 2017 | 60        | 0                           |
| 2018 | 60        | 5                           |
| 2019 | 60        | 4                           |
| 2020 | 60        | 5                           |
| 2021 | 60        | 26                          |
| 2022 | 42        | 1                           |
| 2023 | 42        | 0                           |
| 2024 | 60        | 1                           |

Las claves oficiales se mantienen tal cual figuran en la planilla/PDF del Ministerio; no se cambió
ninguna.

## Cómo se cargó

- Las pruebas de 2017 a 2020 y 2024 vienen con texto extraíble en el PDF; 2021 a 2023 son PDF
  escaneados y se procesaron con OCR (tesseract, español).
- La planilla de claves de 2017 a 2020 es una tabla sin capa de texto (imagen/vectorial); se
  transcribió a mano, leyendo directamente la imagen de cada página contra el PDF oficial, para no
  arriesgar una lectura OCR incorrecta de la clave.
- La de 2021 y 2023 sí trae texto extraíble; la de 2024 viene en un Excel (`.xlsx`) con una fila por
  pregunta.
- Las imágenes de cada pregunta (`public/ecep/eb-agropecuaria-agricultura-tp/q/`) y, cuando corresponde,
  la figura o tabla del enunciado (`.../f/`) se recortaron automáticamente del PDF original.

## Ítems pendientes de transcripción manual (`m: "i"`, sin texto extraído)

42 preguntas (de las 444) quedaron en modo imagen completa (`m: "i"`), sin `s`/`o` en texto, porque la
extracción automática no logró separar las cuatro alternativas del enunciado (normalmente porque el
PDF original las ordena en dos columnas, o porque son preguntas con una tabla de datos incrustada en
las propias alternativas). Cada una queda con una nota en `obs` indicando que falta transcribirla
desde la imagen. Se puede estudiar con la imagen igual, pero no se puede buscar por texto ni queda
lista para redactar su explicación hasta que alguien la transcriba.

Además, 28 preguntas que sí quedaron en modo texto (`m: "h"`) tienen alternativas que probablemente se
mezclaron con una tabla del enunciado durante la extracción automática (el texto de la alternativa es
inusualmente largo o repite encabezados de tabla). Quedan marcadas con una nota en `obs` para que se
revisen contra la imagen y se corrijan a mano.

## Clasificación de ejes (`a`)

Los ejes se asignaron con un clasificador automático por palabras clave (suelos y riego, reproducción
y manejo de cultivos, control fitosanitario, manejo y alimentación animal, cosecha/postcosecha y
maquinaria, competencias genéricas, enseñanza-aprendizaje). Es una primera pasada: no hay garantía de
que cada pregunta haya quedado en el eje correcto, en particular las 42 preguntas en modo imagen
(`m: "i"`), que no tienen texto para clasificar y quedaron con el eje por defecto (marcadas en `obs`).
Falta una auditoría pregunta por pregunta de esta clasificación.

## Limitaciones y pendientes

- **Sin explicaciones todavía.** La especialidad queda con `explicaciones: false` en `registro.ts`:
  las 444 preguntas tienen banco, imágenes y clave, pero no el desarrollo paso a paso. Se agregarán en
  una carga posterior, específicalidad por sí sola, siguiendo el mismo proceso que las demás
  especialidades ya explicadas.
- Los ejes de `areas.ts` se definieron a partir del temario oficial 2026 del CPEIP, agrupando sus 11
  dominios en 7 ejes; esta agrupación es una propuesta razonable, no una clasificación oficial, y
  puede ajustarse.
- 42 preguntas en modo imagen y 28 con alternativas posiblemente mezcladas quedan pendientes de
  transcripción/corrección manual (detalle arriba).
- No se intentó resolver dudas de clave: se tomó siempre la clave oficial de la planilla/PDF/Excel
  correspondiente.
