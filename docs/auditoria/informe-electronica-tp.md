# Informe de auditoría: Electrónica (Educación Media Técnico Profesional)

Banco: `src/data/ecep/ebs/electronica-tp/banco.json` (402 preguntas, 288 distintas tras agrupar las repetidas; años 2017 a 2022 y 2024). Esta especialidad se cargó desde cero a partir de los PDF de las pruebas y de las hojas de claves oficiales. Imágenes en `public/ecep/eb-electronica-tp/`.

## Resumen

| Año  | Preguntas | Fuente                                        | Observaciones                                    |
| ---- | --------- | --------------------------------------------- | ------------------------------------------------ |
| 2017 | 60        | PDF con texto y claves en PDF                 | Dudas en 2017-21 y 2017-31                       |
| 2018 | 60        | PDF con texto y claves en PDF                 | Duda en 2018-32                                  |
| 2019 | 60        | PDF con texto y claves en PDF                 | Dudas en 2019-22 y 2019-25                       |
| 2020 | 60        | PDF con texto y claves en PDF                 | Dudas en 2020-06, 2020-10 y 2020-17              |
| 2021 | 60        | PDF escaneado (OCR); idéntico al de 2020      | Mismas preguntas y claves que 2020, por posición |
| 2022 | 42        | PDF escaneado (OCR); la prueba tiene 42 ítems | Dudas en 2022-04, 2022-16 y 2022-18              |
| 2024 | 60        | PDF con texto y claves en Excel               | Dudas en 2024-02, 2024-31, 2024-36 y 2024-60     |

No hay prueba 2023. La prueba 2021 coincide con la de 2020 pregunta por pregunta y con las mismas claves; se cargó con sus propias imágenes y se agrupó con 2020 mediante `g`/`rep`.

## Estructura

- Ejes: los cuatro dominios del temario oficial 2026 (Circuitos electrónicos, Automatización electrónica, Competencias genéricas y Enseñanza-aprendizaje y currículum de EMTP). Cada pregunta se asignó según su contenido, porque en 2022 y 2024 los ítems de pedagogía van mezclados con los técnicos. Reparto: circuitos 154, automatización 138, enseñanza 89, genéricas 21. En 2022 y 2024 no hay preguntas de competencias genéricas.
- Modos: 217 preguntas en texto, 173 con figura (`h`) y 12 con alternativas en imagen (`i`).
- Preguntas repetidas: 86 grupos (`g`/`rep`), con la misma clave en todos los años.
- Subrayados del original en `<u>…</u>` para 2017 a 2019 (2017-29, 2017-30, 2018-10, 2019-15). En 2020 a 2024 no se verificaron subrayados.

## Imágenes corregidas

- 2017-60: el recorte incluía el encabezado naranja de la hoja de respuestas; se recortó de nuevo y se eliminó la figura aparte.
- 2022-41: la alternativa D del diagrama de escalera quedaba cortada; se recortó de nuevo desde la página del escaneo.
- 2019-25: en el PDF original una imagen de un convertidor DC-DC se superpone al circuito con TRIAC y oculta parte de las alternativas A y B. La imagen del banco se reconstruyó con el recorte superior de la página y el texto de las alternativas; la superposición es un defecto del original.

## Verificaciones

- Se recalcularon las preguntas numéricas y las claves coinciden con las oficiales, entre ellas 2018-17 (15,04 W), 2019-16 (BC107), 2020-33 (0,01563 mA/bit), 2022-17 (27,76 mW), 2022-29 (18,306 W), 2024-24 (4,5 W), 2024-28 (9,91 V), 2024-35 (388 800 J), 2024-44 (32 kA) y 2024-49 (1 024 datos).
- Las preguntas con figura se revisaron visualmente contra su clave.

## Dudas de clave — revisión 2026-12-14

Se investigó cada duda pendiente contra la imagen real y, donde fue posible, con cálculo independiente.

### Confirmadas (se mantiene la clave oficial, con evidencia)

| Pregunta | Verificación |
| --- | --- |
| 2019-22 | Pdis = (Tj − Tc) ÷ Rjc = (155 − 85) ÷ 1,8 = 38,89 W ≈ 38,8 W. Coincide con la clave B. |
| 2020-06 | La hoja de datos confirma que IDSS se mide a VGS = 0 (no a −5 V como dice el enunciado); con los datos disponibles en el extracto no hay forma de recalcular la corriente a −5 V sin el voltaje de pinch-off, así que la pregunta exige reconocer igual el dato de la tabla. Se mantiene D, documentado como posible imprecisión del enunciado original (no de la transcripción). |
| 2024-36 | En el esquema, el AND de reinicio depende de Q1 y Q3; si el conteo real se detiene en 8 (1000) en vez de 10, la causa más consistente es que la conexión de Q1 a la compuerta AND esté fallando (quedando la entrada fija en 1), lo que gatilla el clear apenas Q3 sube. Coincide con la clave A. |
| 2024-60 | Se trazó cada línea de la escalera: el segundo renglón exige B=0 (contacto NC), C=1 y D=1, condición que solo cumple A B C D = 1 0 1 1. Coincide con la clave C. |

### Pendientes (no se pudieron verificar con confianza)

| Pregunta | Por qué sigue pendiente |
| --- | --- |
| 2017-21 | La alternativa B dice «en circuito», probablemente un error de transcripción por «cortocircuito»; no altera la clave, pero se deja para que Benjamin confirme contra la planilla si corresponde corregir el texto. |
| 2017-31 | El circuito muestra un condensador electrolítico de 4 700 µF/12 V y un Zener 1N5929 junto a una etiqueta «VC1: 25 V» sin que quede claro a qué componente corresponde; no se pudo determinar con certeza cuál es el referente que usó el técnico para la escala del voltímetro. Se deja la clave oficial. |
| 2018-32 | El circuito combinacional tiene más de quince compuertas de tipos distintos (AND, NAND, OR, NOR, NOT) entrelazadas; no fue posible contar con certeza cuántas son compuertas AND puras (sin burbuja de negación) para derivar la cantidad de integrados 7408. Se deja la clave oficial. |
| 2019-25 | El PDF original tiene una figura superpuesta que oculta parte del circuito; no es verificable sin el documento original. |
| 2024-02 | Pregunta en modo imagen completa (`m: i`); no se pudo recalcular la potencia de cada circuito sin transcribir manualmente los valores de la figura. Se deja la clave oficial. |
| 2024-31 | El esquema de control de brillo con fotorresistencia tiene varias ramas; no se pudo aislar con certeza el componente a reemplazar entre las cuatro opciones (I–IV) solo con la imagen. Se deja la clave oficial. |
| 2024-37 | El contador con biestables JK y compuertas de realimentación (NAND con dos inversores) no se pudo trazar con certeza suficiente para confirmar el rango de conteo mostrado. Se deja la clave oficial (A: de 0 a 4). |
| 2020-10, 2020-17, 2022-04, 2022-16, 2022-18 | Se mantiene la nota en la explicación por interpretación dependiente de la figura o del cálculo; no se encontró evidencia nueva para cambiar la clave. |

## Explicaciones

Las 402 preguntas tienen explicación (las repetidas comparten el texto de la primera aparición; 75 se reutilizaron de preguntas idénticas de otras pruebas). En las dudas anteriores se agregó la «Nota marcada para revisión» sin alterar la clave.

## Observaciones sobre la interfaz

Ninguna: no se tocó la interfaz.
