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

## Dudas de clave (se mantiene la clave oficial)

| Pregunta                                    | Duda                                                                                               |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 2017-21                                     | La alternativa B dice «en circuito», probablemente «cortocircuito»; no altera la clave.            |
| 2017-31                                     | El condensador de 12 V frente al Zener 1N5929 de 15 V: la figura no deja claro el criterio exacto. |
| 2018-32                                     | El conteo de circuitos integrados depende de la figura y no se pudo verificar.                     |
| 2019-22                                     | El cálculo da cerca de 38,9 W; la clave indica 38,8 W.                                             |
| 2019-25                                     | El PDF original tiene una figura superpuesta que oculta parte del circuito (ver arriba).           |
| 2020-06                                     | La corriente IDSS se define con VGS = 0 y el enunciado usa −5 V; la clave D (100 mA) se mantiene.  |
| 2020-10, 2020-17, 2022-04, 2022-16, 2022-18 | Se agregó nota en la explicación por interpretación dependiente de la figura o del cálculo.        |
| 2024-02                                     | No se pudo reproducir la potencia de cada circuito a partir de la figura; la clave es D.           |
| 2024-31                                     | No se pudo comprobar el esquema completo; la clave es D.                                           |
| 2024-36, 2024-37                            | El cableado del contador no se pudo verificar con total certeza; las claves son A.                 |
| 2024-60                                     | Los contactos del diagrama no se leen con total claridad; la clave es C.                           |

## Explicaciones

Las 402 preguntas tienen explicación (las repetidas comparten el texto de la primera aparición; 75 se reutilizaron de preguntas idénticas de otras pruebas). En las dudas anteriores se agregó la «Nota marcada para revisión» sin alterar la clave.

## Observaciones sobre la interfaz

Ninguna: no se tocó la interfaz.
