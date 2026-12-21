# Informe: carga de Agropecuaria mención Vitivinícola TP

## Resumen

Especialidad nueva, cargada por primera vez desde los PDF oficiales (prueba y planilla de claves)
entregados por el cliente. Se cargaron las 8 pruebas disponibles (2017 a 2024, 444 preguntas en
total). La prueba de 2023 tiene 42 preguntas oficiales (no 60).

| Año  | Preguntas | Pendientes de transcripción |
| ---- | --------- | --------------------------- |
| 2017 | 60        | 2                           |
| 2018 | 60        | 1                           |
| 2019 | 60        | 4                           |
| 2020 | 60        | 4                           |
| 2021 | 60        | 26                          |
| 2022 | 42        | 2                           |
| 2023 | 42        | 2                           |
| 2024 | 60        | 0                           |

Las claves oficiales se mantienen tal cual figuran en la planilla/PDF del Ministerio; no se cambió
ninguna.

## Cómo se cargó

- Las pruebas de 2017 a 2020 y 2024 vienen con texto extraíble en el PDF (incluida su planilla de
  claves); 2021 a 2023 son PDF escaneados y se procesaron con OCR (tesseract, español).
- Las imágenes de cada pregunta (`public/ecep/eb-agropecuaria-vitivinicola-tp/q/`) y, cuando
  corresponde, la figura o tabla del enunciado (`.../f/`) se recortaron automáticamente del PDF
  original.

## Ítems pendientes de transcripción manual (`m: "i"`, sin texto extraído)

41 preguntas (de las 444) quedaron en modo imagen completa (`m: "i"`), sin `s`/`o` en texto, porque la
extracción automática no logró separar las cuatro alternativas del enunciado (normalmente porque el
PDF original las ordena en dos columnas). Cada una queda con una nota en `obs` indicando que falta
transcribirla desde la imagen.

Además, 38 preguntas que sí quedaron en modo texto (`m: "h"`) tienen alternativas que probablemente se
mezclaron con una tabla del enunciado durante la extracción automática. Quedan marcadas con una nota
en `obs` para que se revisen contra la imagen y se corrijan a mano.

## Clasificación de ejes (`a`)

Los ejes se asignaron con un clasificador automático por palabras clave (elaboración de vinos, suelos
y riego, reproducción y manejo de cultivos, manejo y alimentación animal, competencias genéricas,
enseñanza-aprendizaje). Es una primera pasada: no hay garantía de que cada pregunta haya quedado en el
eje correcto, en particular las preguntas en modo imagen (`m: "i"`), que no tienen texto para clasificar
y quedaron con el eje por defecto (marcadas en `obs`). Falta una auditoría pregunta por pregunta de
esta clasificación.

## Limitaciones y pendientes

- **Sin explicaciones todavía.** La especialidad queda con `explicaciones: false` en `registro.ts`:
  las 444 preguntas tienen banco, imágenes y clave, pero no el desarrollo paso a paso. Se agregarán en
  una carga posterior, siguiendo el mismo proceso que las demás especialidades ya explicadas.
- Los ejes de `areas.ts` se definieron a partir del temario oficial 2026 del CPEIP, agrupando sus 9
  dominios en 6 ejes; esta agrupación es una propuesta razonable, no una clasificación oficial, y
  puede ajustarse.
- 41 preguntas en modo imagen y 38 con alternativas posiblemente mezcladas quedan pendientes de
  transcripción/corrección manual (detalle arriba).
- No se intentó resolver dudas de clave: se tomó siempre la clave oficial de la planilla/PDF
  correspondiente.

## Explicaciones en formato completo (dic. 2026)

Se reescribieron las 444 explicaciones (2017 a 2024) al formato completo: análisis del problema, conceptos, razonamiento paso a paso, análisis de cada alternativa, error frecuente, ejemplo, pregunta de práctica, dictamen y regla para recordar. Se siguió siempre la clave del banco. Las preguntas repetidas entre años (esta prueba repite muchas de 2017 a 2019 en 2020 y 2021) o con otras especialidades (ítems docentes comunes con Agricultura y Pecuaria) comparten el mismo razonamiento, siempre que la clave sea la misma. Donde la clave del banco fue cambiada por DeProfe respecto de la planilla oficial, la explicación lo indica y la marca "para revisión". En 2024 hay preguntas que no corresponden al área vitivinícola (propagación de avellano, ración para bovinos de engorda, control de malezas de potrero); se explicaron con la clave del banco y se marcaron con matiz.

| Año | Preguntas | Marcadas para revisión | De ellas, clave cambiada por DeProfe | Con matiz |
| --- | --- | --- | --- | --- |
| 2017 | 60 | 32 | 27 | 14 |
| 2018 | 60 | 28 | 23 | 17 |
| 2019 | 60 | 27 | 24 | 25 |
| 2020 | 60 | 24 | 21 | 32 |
| 2021 | 60 | 24 | 21 | 32 |
| 2022 | 42 | 1 | 0 | 10 |
| 2023 | 42 | 0 | 0 | 15 |
| 2024 | 60 | 0 | 0 | 26 |

Las alternativas con matiz señalan que la clave oficial se siguió sin poder confirmarla con la normativa o la bibliografía; conviene revisarlas con la fuente antes de usarlas como referencia técnica.
