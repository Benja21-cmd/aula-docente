# Informe: carga de Agropecuaria mención Pecuaria TP

## Resumen

Especialidad nueva, cargada por primera vez desde los PDF oficiales (prueba y planilla de claves)
entregados por el cliente. Se cargaron las 7 pruebas disponibles con planilla de claves (2017 a 2023,
384 preguntas en total). **Falta 2024**: el material entregado trae el PDF de la prueba, pero no su
planilla de claves ni un Excel equivalente, así que esa prueba no se pudo cargar. La prueba de 2023
tiene 42 preguntas oficiales (no 60).

| Año  | Preguntas | Pendientes de transcripción |
| ---- | --------- | --------------------------- |
| 2017 | 60        | 0                           |
| 2018 | 60        | 0                           |
| 2019 | 60        | 0                           |
| 2020 | 60        | 0                           |
| 2021 | 60        | 26 (+ 1 sin enunciado)      |
| 2022 | 42        | 2                           |
| 2023 | 42        | 2                           |
| 2024 | —         | no cargada (falta la clave) |

Las claves oficiales se mantienen tal cual figuran en la planilla/PDF del Ministerio; no se cambió
ninguna.

## Cómo se cargó

- Las pruebas de 2017 a 2020 vienen con texto extraíble en el PDF (incluida su planilla de claves);
  2021 a 2023 son PDF escaneados y se procesaron con OCR (tesseract, español).
- Las planillas de claves de 2019 y 2020 vienen con un nombre de archivo distinto al de su prueba
  (`75.EMTP-AGRO-PECU(19)_claves.pdf`, con guion, en vez de `75.EMTP-AGRO_PECU(19)_claves.pdf`); se
  usaron igual, verificando que su contenido corresponda a la prueba de ese año.
- Las imágenes de cada pregunta (`public/ecep/eb-agropecuaria-pecuaria-tp/q/`) y, cuando corresponde,
  la figura o tabla del enunciado (`.../f/`) se recortaron automáticamente del PDF original.

## Ítems pendientes de transcripción manual (`m: "i"`, sin texto extraído)

30 preguntas (de las 384) quedaron en modo imagen completa (`m: "i"`), sin `s`/`o` en texto: 29 porque
la extracción automática no logró separar las cuatro alternativas del enunciado (normalmente porque
el PDF original las ordena en dos columnas), y 1 (`agpe-2021-08`) porque la extracción asoció todo el
texto del enunciado a la figura y no quedó texto para el enunciado mismo. Cada una queda con una nota
en `obs` indicando que falta transcribirla desde la imagen.

Además, 32 preguntas que sí quedaron en modo texto (`m: "h"`) tienen alternativas que probablemente se
mezclaron con una tabla del enunciado durante la extracción automática. Quedan marcadas con una nota
en `obs` para que se revisen contra la imagen y se corrijan a mano.

## Clasificación de ejes (`a`)

Los ejes se asignaron con un clasificador automático por palabras clave (producción de leche,
reproducción animal, zootecnia, reproducción vegetal y control fitosanitario, suelos y praderas,
competencias genéricas, enseñanza-aprendizaje). Es una primera pasada: no hay garantía de que cada
pregunta haya quedado en el eje correcto, en particular las preguntas en modo imagen (`m: "i"`), que no
tienen texto para clasificar y quedaron con el eje por defecto (marcadas en `obs`). Falta una auditoría
pregunta por pregunta de esta clasificación.

## Limitaciones y pendientes

- **Falta la prueba 2024 completa**: no se incluyó su planilla de claves en el material entregado.
  Queda pendiente que Benjamin la consiga para poder cargarla.
- **Sin explicaciones todavía.** La especialidad queda con `explicaciones: false` en `registro.ts`:
  las 384 preguntas tienen banco, imágenes y clave, pero no el desarrollo paso a paso. Se agregarán en
  una carga posterior, siguiendo el mismo proceso que las demás especialidades ya explicadas.
- Los ejes de `areas.ts` se definieron a partir del temario oficial 2026 del CPEIP; el dominio 5 del
  temario (que correspondería a "Aspectos básicos de manejo y alimentación animal" en otras menciones
  de Agropecuaria) no aparece en el temario de esta mención, así que no se usó. Esta agrupación es una
  propuesta razonable, no una clasificación oficial, y puede ajustarse.
- 30 preguntas en modo imagen y 32 con alternativas posiblemente mezcladas quedan pendientes de
  transcripción/corrección manual (detalle arriba).
- No se intentó resolver dudas de clave: se tomó siempre la clave oficial de la planilla/PDF
  correspondiente.

## Explicaciones en formato completo (dic. 2026)

Se reescribieron las 389 explicaciones (2017 a 2023) al formato completo: análisis del problema, conceptos, razonamiento paso a paso, análisis de cada alternativa, error frecuente, ejemplo, pregunta de práctica, dictamen y regla para recordar. Se siguió siempre la clave del banco. Las preguntas repetidas entre años o con otras especialidades (ítems docentes comunes con Agricultura) comparten el mismo razonamiento. Donde la clave del banco fue cambiada por DeProfe respecto de la planilla oficial, la explicación lo indica y la marca "para revisión". Cuando una misma pregunta aparece en distintos años con claves distintas (por ejemplo la edad de sexaje de pavos, el pH del ensilaje, los segundos de descongelado de la pajuela, la sala de ordeña), cada año explica su propia clave y la marca para revisión; no se unificaron. Esas diferencias deben resolverse con la fuente oficial.

| Año | Preguntas | Marcadas para revisión | De ellas, clave cambiada por DeProfe | Con matiz |
| --- | --- | --- | --- | --- |
| 2017 | 60 | 32 | 23 | 10 |
| 2018 | 60 | 30 | 26 | 12 |
| 2019 | 60 | 26 | 20 | 22 |
| 2020 | 60 | 22 | 18 | 30 |
| 2021 | 60 | 31 | 15 | 22 |
| 2022 | 47 | 3 | 1 | 19 |
| 2023 | 42 | 2 | 1 | 18 |
