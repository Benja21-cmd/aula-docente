# Informe: explicaciones de Tecnología (segundo ciclo de Educación Básica)

Cada pregunta explica por qué la clave es correcta y por qué las otras tres no lo son. Las preguntas cuya clave oficial es discutible se mantienen y llevan una nota de revisión.

## Claves corregidas (la oficial es incorrecta por contenido)

Ninguna: se mantienen las claves oficiales en los 294 ítems (2017, 2018, 2019, 2020 y 2024; no hay prueba 2021, 2022 ni 2023 para esta especialidad).

## Ítems con enunciado u opciones vacíos en el banco, reconstruidos desde la imagen fuente

Varios ítems de modalidad imagen (`m:'i'`) tenían el campo `s` y/o `o` vacíos en `banco.json`, con el contenido real visible solo en la imagen de origen (`public/ecep/eb-tecnologia/q/<año>-<nn>.webp`). Se transcribió el enunciado y las opciones directamente desde la imagen y se corrigió `banco.json` en consecuencia (sin tocar `c` ni `x`):

- `ebt-2018-58` (ítem de texto sobre reciclaje de residuos orgánicos y TIC, mal etiquetado como imagen; se cambió `m` a `'t'` y se completó `s`/`o`).
- `ebt-2019-58` (la misma pregunta que `2018-58`, reutilizada en 2019 con idéntico enunciado, opciones y clave, pero sin estar vinculada por un campo de grupo `g`/`rep` en `banco.json`; se corrigió de la misma forma).
- `ebt-2020-19` (ítem de texto sobre fidelización de clientes en agencias de viaje, mal etiquetado como imagen; se completó `s`/`o`).
- `ebt-2020-24` y `ebt-2024-24` (ítem genuinamente visual, con cuatro tablas de criterios para evaluar dos sillas; se mantuvo como modalidad imagen (`m:'h'`), se completó el enunciado y un resumen de cada tabla en `s`/`o`, y se enlazó el campo `ie` a la imagen fuente en `public/ecep/eb-tecnologia/q/`, ya que no existe un recorte específico en la carpeta `f/` para este ítem).
- `ebt-2020-60` (ítem de texto sobre huella digital y empleabilidad, mal etiquetado como imagen; se completó `s`/`o`).

## Preguntas marcadas para revisión (se mantiene la clave oficial)

Ninguna requirió nota de revisión en esta especialidad: en todos los casos la clave oficial resultó consistente con el análisis del enunciado, la imagen fuente o el contenido curricular correspondiente.

## Preguntas repetidas entre años (mismo contenido, mismo enunciado o misma imagen)

Se identificaron varios ítems reutilizados de un año a otro, con la misma clave en ambas ocasiones:

- Reciclaje de residuos orgánicos y creación de material de lectura con TIC (documento hipertextual): `ebt-2018-58` y `ebt-2019-58` (clave B).
- Fidelización del cliente ante el cambio de estrategia digital de las agencias de viaje: `ebt-2020-19` y `ebt-2024-19` (clave A).
- Tablas de criterios de funcionalidad y comodidad para evaluar dos sillas de distintos movimientos artísticos: `ebt-2020-24` y `ebt-2024-24` (clave C).

## Limitaciones

- Los ítems de imagen (`m:'h'` e `m:'i'`) se explican a partir del análisis visual directo de la imagen fuente y de la clave oficial.
- No existen archivos de carga (`cfg`, overlay, carpeta de extracción) para esta especialidad en el entorno de trabajo: toda corrección de `banco.json` se hizo mediante parches directos de un solo uso, no a través del pipeline de carga usado en las especialidades TP.
- Los ejes/áreas de esta especialidad (`proceso`, `tic`, `sociedad`, `ensenanza`) ya estaban correctamente definidos en `src/data/ecep/ebs/areas.ts` y correctamente asignados en `banco.json`; no fue necesario ningún trabajo de wiring de ejes para esta especialidad.
