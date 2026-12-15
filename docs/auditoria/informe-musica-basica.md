# Informe: explicaciones de Música (segundo ciclo de Educación Básica)

Cada pregunta explica por qué la clave es correcta y por qué las otras tres no lo son. Las preguntas cuya clave oficial es discutible se mantienen y llevan una nota de revisión.

## Claves corregidas (la oficial es incorrecta por contenido)

Ninguna: se mantienen las claves oficiales en los 414 ítems (2017 a 2022 y 2024; no hay prueba 2023).

## Ítems con enunciado u opciones vacíos en el banco, reconstruidos desde la imagen fuente

Varios ítems de modalidad imagen (`m:'i'`) tenían el campo `s` y/o `o` vacíos en `banco.json`, con el contenido real visible solo en la imagen de origen (`public/ecep/eb-musica/q/<año>-<nn>.webp`). Se transcribió el enunciado y las opciones directamente desde la imagen y se corrigió `banco.json` en consecuencia (sin tocar `c` ni `x`):

- `ebu-2018-03, 2018-39, 2018-40, 2018-41, 2018-58`
- `ebu-2019-24, 2019-38, 2019-40, 2019-58`
- `ebu-2020-24, 2020-60`
- `ebu-2021-04, 2021-55`
- `ebu-2021-14` (ítem de texto mal etiquetado como imagen; se cambió `m` a `'t'` y se completó `s`/`o`)
- `ebu-2022-14` (mismo caso que 2021-14, texto de retroalimentación formativa repetido)
- `ebu-2022-55` (ítem de imagen, esquema rítmico de la Pericona)
- `ebu-2024-11, 2024-20, 2024-39, 2024-40, 2024-43, 2024-53` (enunciado y opciones reconstruidos desde la imagen)
- `ebu-2024-14` (ítem de imagen, posturas de manos en piano)

## Preguntas marcadas para revisión (se mantiene la clave oficial)

La explicación incluye una nota con la duda:

- `ebu-2024-43`: la partitura señalada como de menor dificultad (A) presenta alteraciones y saltos que, a primera vista, podrían parecer más exigentes que otra opción (B) sin alteraciones y de movimiento más continuo; se mantiene la clave oficial.

## Preguntas repetidas entre años (mismo contenido, mismo enunciado o misma imagen)

Se identificaron varios ítems reutilizados de un año a otro, con la misma clave en ambas ocasiones:

- Registros vocales para 3ª y 4ª voz (partitura del Magníficat): `ebu-2018-41` y `ebu-2019-38` (clave A).
- Armonización con línea de bajo (comparación de imágenes A/B): `ebu-2018-40`, `ebu-2019-40` y `ebu-2020-...` (clave B).
- Diagramas de acordes para ukelele soprano (serie Lam-Do-SolM): `ebu-2019-24` y `ebu-2020-24` (clave A).
- Objetivo de aprendizaje sobre el concierto para dos solistas (imaginar diálogo): `ebu-2017-04` y `ebu-2020-60` (clave B).
- Retroalimentación formativa sobre galopas/síncopas (conjunto instrumental de 7° Básico): `ebu-2021-14` y `ebu-2022-14` (clave D).
- Acompañamiento tradicional chileno con compases de amalgama (canto a lo poeta): `ebu-2021-45` y `ebu-2022-45` (clave D).
- Esquema rítmico del bombo y la guitarra en la Pericona: `ebu-2021-55` y `ebu-2022-55` (clave A).

## Limitaciones

- Las preguntas de audición se explican a partir del enunciado, el contexto pedagógico y la clave oficial, porque las grabaciones no se pudieron escuchar.
- Las preguntas que son imagen, incluidas las de partituras, diagramas de acordes y fotografías de postura, se explican a partir del análisis visual de la imagen fuente y de la clave oficial.
- No existen archivos de carga (`cfg`, overlay, carpeta de extracción) para esta especialidad en el entorno de trabajo: toda corrección de `banco.json` se hizo mediante parches directos de un solo uso, no a través del pipeline de carga usado en las especialidades TP.
