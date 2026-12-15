# Informe: explicaciones de Religión Evangélica (segundo ciclo de Educación Básica)

Cada pregunta explica por qué la clave es correcta y por qué las otras tres no lo son. Las preguntas cuya clave oficial es discutible se mantienen y llevan una nota de revisión.

## Claves corregidas (la oficial es incorrecta por contenido)

Ninguna: se mantienen las claves oficiales en los 414 ítems (2017, 2018, 2019, 2020, 2021, 2022 y 2024; no hay prueba 2023 para esta especialidad).

## Ítems con enunciado u opciones vacíos en el banco, reconstruidos desde la imagen fuente

Varios ítems de modalidad imagen (`m:'i'`) tenían el campo `s` y/o `o` vacíos en `banco.json`, con el contenido real visible solo en la imagen de origen (`public/ecep/eb-religion-evangelica/q/<año>-<nn>.webp`). Se transcribió el enunciado y las opciones directamente desde la imagen y se corrigió `banco.json` en consecuencia (cambiando `m` a `'t'` cuando el contenido era puramente textual, sin tocar `c` ni `x`):

- `ebv-2017-56` (noticia sobre damnificados de ONEMI y respuesta bíblica práctica).
- `ebv-2018-58` (pregunta sobre el concepto de restitución, unidad "Los principios del reino").
- `ebv-2019-15` (pregunta sobre el sentido de la señal de Jonás).
- `ebv-2019-58` (indicador de evaluación sobre comprensión del contenido de los libros bíblicos).
- `ebv-2020-60` / `ebv-2021-60` (misma pregunta repetida en ambos años, sobre el favoritismo de Jacob hacia José y el versículo que confronta ese tipo de crianza).
- `ebv-2024-25` (cita de 2 Corintios 8,1-4 sobre la generosidad de la Iglesia de Macedonia).
- `ebv-2024-58` (cita de Hechos 16,28-34 sobre el arrepentimiento del carcelero de Filipos).

## Preguntas marcadas para revisión (se mantiene la clave oficial)

Ninguna requirió nota de duda adicional: en todos los casos la clave oficial resultó justificable con el contenido bíblico o pedagógico del ítem, una vez revisado con atención el enunciado completo.

## Preguntas repetidas entre años (mismo contenido, mismo enunciado o misma imagen)

Se identificó un conjunto amplio de ítems reutilizados de un año a otro (enlazados mediante el campo `g`/`rep` del banco), con la misma clave en todas sus apariciones. El caso más notorio:

- Pregunta sobre el versículo que confronta el favoritismo de Jacob hacia José en la crianza: `ebv-2020-60` y `ebv-2021-60` (clave B en ambas).

Además, un número considerable de ítems de 2019, 2020 y 2022 (identificados en el banco con etiquetas `Gr<año>-<nn>`) corresponden a primeras ocurrencias de grupos de preguntas reutilizadas en años posteriores dentro del mismo banco, resueltas automáticamente por el pipeline de construcción (`build2.py`) a partir de la explicación del primer año en que aparecen.

## Limitaciones

- Los ítems de imagen (`m:'h'` e `m:'i'`) se explican a partir del análisis visual directo de la imagen fuente y de la clave oficial.
- No existen archivos de carga (`cfg`, overlay, carpeta de extracción) para esta especialidad en el entorno de trabajo: toda corrección de `banco.json` se hizo mediante parches directos de un solo uso, no a través del pipeline de carga usado en las especialidades TP.
- Los ejes/áreas de esta especialidad (`doctrina`, `ensenanza`, `biblia`, `vida`) ya estaban correctamente definidos en `src/data/ecep/ebs/areas.ts` y correctamente asignados en `banco.json`; no fue necesario ningún trabajo de wiring de ejes para esta especialidad.
