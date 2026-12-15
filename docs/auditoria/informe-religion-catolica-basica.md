# Informe: explicaciones de Religión Católica (segundo ciclo de Educación Básica)

Cada pregunta explica por qué la clave es correcta y por qué las otras tres no lo son. Las preguntas cuya clave oficial es discutible se mantienen y llevan una nota de revisión.

## Claves corregidas (la oficial es incorrecta por contenido)

Ninguna: se mantienen las claves oficiales en los 414 ítems (2017, 2018, 2019, 2020, 2021, 2022 y 2024; no hay prueba 2023 para esta especialidad).

## Ítems con enunciado u opciones vacíos en el banco, reconstruidos desde la imagen fuente

Varios ítems de modalidad imagen (`m:'i'`) tenían el campo `s` y/o `o` vacíos en `banco.json`, con el contenido real visible solo en la imagen de origen (`public/ecep/eb-religion-catolica/q/<año>-<nn>.webp`). Se transcribió el enunciado y las opciones directamente desde la imagen y se corrigió `banco.json` en consecuencia (cambiando `m` a `'t'` cuando el contenido era puramente textual, sin tocar `c` ni `x`):

- `ebk-2017-12` (pregunta sobre la carta paulina que profundiza en el tema de la gracia).
- `ebk-2018-02` (misma pregunta que `2017-12`, reutilizada en 2018 con idéntico enunciado, opciones y clave).
- `ebk-2018-58` (actividad sobre pecado social, unidad de 7° Básico).
- `ebk-2019-58` (misma pregunta que `2018-58`, reutilizada en 2019 con idéntico enunciado y clave).
- `ebk-2020-60` (actividad sobre parábolas del Reino).
- `ebk-2021-19` (pregunta sobre la forma correcta de citar un fragmento subrayado de Mt 11, 25-30).
- `ebk-2022-19` (misma pregunta que `2021-19`, reutilizada en 2022 con idéntico enunciado, subrayados y clave).
- `ebk-2024-22` (pregunta sobre el paralelismo paulino "vivir en tinieblas" / "ser hombre viejo").
- `ebk-2024-33` (pregunta sobre el sentido de la frase de San Agustín "ama y haz lo que quieras").
- `ebk-2024-34` (pregunta sobre el significado del término "objeto" en la calificación del acto moral).

## Preguntas marcadas para revisión (se mantiene la clave oficial)

- `ebk-2024-22`: la clave oficial marca la opción D ("las y los judíos que rechazaron a Cristo") para identificar a quiénes alude San Pablo con las expresiones "vivir en tinieblas" y "ser hombre viejo". En los textos paulinos que emplean este lenguaje (por ejemplo, Efesios 4, 17-24), dichas expresiones se aplican de modo más general a la condición pecadora de toda persona antes de su conversión a Cristo, sin una referencia explícita y exclusiva a los judíos que lo rechazaron. Se mantiene la clave oficial D y se deja constancia de la duda en el campo `n` del ítem.

## Preguntas repetidas entre años (mismo contenido, mismo enunciado o misma imagen)

Se identificaron varios ítems reutilizados de un año a otro, con la misma clave en ambas ocasiones:

- Carta paulina que profundiza en el tema de la gracia: `ebk-2017-12` y `ebk-2018-02` (clave D).
- Actividad sobre pecado social (unidad de 7° Básico): `ebk-2017-58`, `ebk-2018-58`, `ebk-2019-58` y `ebk-2020-60` (clave A en todas; el ítem de 2020 reutiliza en realidad la actividad sobre parábolas del Reino, también repetida con el mismo enunciado de `2017-58`, con clave D en ese caso puntual).
- Forma correcta de citar el fragmento subrayado de Mt 11, 25-30: `ebk-2021-19` y `ebk-2022-19` (clave C en ambas).

## Limitaciones

- Los ítems de imagen (`m:'h'` e `m:'i'`) se explican a partir del análisis visual directo de la imagen fuente y de la clave oficial.
- No existen archivos de carga (`cfg`, overlay, carpeta de extracción) para esta especialidad en el entorno de trabajo: toda corrección de `banco.json` se hizo mediante parches directos de un solo uso, no a través del pipeline de carga usado en las especialidades TP.
- Los ejes/áreas de esta especialidad (`biblia`, `fe`, `moral`, `ensenanza`) ya estaban correctamente definidos en `src/data/ecep/ebs/areas.ts` y correctamente asignados en `banco.json`; no fue necesario ningún trabajo de wiring de ejes para esta especialidad.
