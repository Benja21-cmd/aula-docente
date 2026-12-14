# Informe de auditoría: Forestal (Educación Media Técnico Profesional)

Banco: `src/data/ecep/ebs/forestal-tp/banco.json` (444 preguntas, unas 289 distintas tras agrupar las repetidas; años 2017 a 2024). Esta especialidad se cargó desde cero a partir de los PDF de las pruebas y de las hojas de claves oficiales. Imágenes en `public/ecep/eb-forestal-tp/`.

## Resumen

| Año  | Preguntas | Fuente                                              | Observaciones                                             |
| ---- | --------- | --------------------------------------------------- | --------------------------------------------------------- |
| 2017 | 60        | PDF con texto (maquetación difícil) y claves en PDF | Dudas en 2017-18, 2017-37, 2017-38 y 2017-39              |
| 2018 | 60        | PDF con texto (maquetación difícil) y claves en PDF | Dudas en 2018-42 y 2018-45                                |
| 2019 | 60        | PDF con texto y claves en PDF                       | Notas en 2019-05, 2019-33 y 2019-43                       |
| 2020 | 60        | PDF con texto y claves en PDF                       | Notas en varias preguntas, ver explicaciones              |
| 2021 | 60        | PDF escaneado (OCR); coincide con la prueba 2020    | Se cargó por posición a partir de 2020; sin dudas propias |
| 2022 | 42        | PDF con texto; la prueba tiene 42 ítems             | Duda en 2022-40                                           |
| 2023 | 42        | PDF escaneado (OCR); coincide con la prueba 2022    | Se cargó por posición a partir de 2022; sin dudas propias |
| 2024 | 60        | PDF con texto y claves en Excel                     | Notas en preguntas dependientes de figura o de normativa  |

Las pruebas 2021 y 2023 resultaron idénticas a las de 2020 y 2022 (misma clave y mismo orden), lo que se verificó por igualdad de claves y similitud de texto; el OCR de 2023 desplazaba la numeración en los ítems 24 a 26, por lo que se copió el texto y las imágenes de 2022.

## Estructura

- Ejes: los seis dominios del temario oficial 2026 (Parámetros forestales, Sistema forestal, Cosecha forestal, Protección ambiental e incendios, Competencias genéricas y Enseñanza-aprendizaje y currículum de EMTP). Reparto: manejo 190, enseñanza 87, cosecha 63, parámetros 36, genéricas 36, protección 32.
- Modos: 419 preguntas en texto y 25 con figura (`h`).
- Preguntas repetidas: 127 grupos (`g`/`rep`), con la misma clave en todos los años.

## Correcciones de carga

- Los PDF de 2017 y 2018 separan las letras de las alternativas en líneas distintas; se ajustó la lectura y se revisó pregunta por pregunta.
- Se reconstruyeron enunciados y alternativas donde el texto de la alternativa A se había deslizado al enunciado (2017-29, 2017-44, 2018-24, 2018-40, 2018-45, 2019-13, 2020-02, 2022-15, 2024-05 y 2024-12) y la lista con viñetas de 2024-36.
- Se eliminaron los pies de página («Hoja de respuestas», «Preguntas genéricas») que se habían colado en los textos.
- Falsas figuras (encabezados de 2017-60 y 2018-46, lista de 2024-36) se cargaron como texto. Se rehicieron los recortes de 2018-47 y 2022-17.

## Verificaciones

- Se recalcularon las preguntas numéricas: área basal (2017-25 y 2024-19), cubicaciones de Smalian (2017-28, 2017-36 y 2024-53), dosis de nitrógeno (2022-29) y conversiones de 2017-27.
- Se verificó que el razonamiento «Correcta» de cada explicación coincida con la clave oficial.

## Dudas de clave (se mantiene la clave oficial)

| Pregunta                   | Duda                                                                                                                         |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 2017-18                    | La figura sugiere un raleo por lo alto (alternativa A); la clave es D.                                                       |
| 2017-37                    | El DAP se mide a 1,3 m y la clave habla de 1,2 m; la alternativa A también es válida.                                        |
| 2017-38                    | El cálculo de densidad da cerca de 29, lejos del rango de la clave (45 a 50).                                                |
| 2017-39                    | Rhyacionia buoliana es un insecto y no una enfermedad de plántulas; la clave es D.                                           |
| 2017-07 y 2018-07          | «Nothogagus» está mal escrito en el original; hoy la familia es Nothofagaceae.                                               |
| 2018-42                    | La clave B; la alternativa D describe mejor el proceso.                                                                      |
| 2018-45                    | «Savia fruta» por «savia bruta» en el original; se dejó tal como está impreso.                                               |
| 2019-05, 2019-33 y 2019-43 | Otra alternativa también sería válida.                                                                                       |
| 2022-40                    | La clave C (fajas perpendiculares a la curva de nivel) contradice la práctica de fajas paralelas usada en 2017-24 y 2018-02. |
| 2022-17                    | Los volúmenes calculados (0,249; 0,238; 0,241) difieren levemente de los de la alternativa C; el orden coincide.             |
| Varias de 2017 a 2024      | No se pudo contrastar el valor o la afirmación con una fuente abierta; se agregó nota en la explicación.                     |

## Explicaciones

Las 444 preguntas tienen explicación (las repetidas comparten el texto de la primera aparición). En las dudas anteriores se agregó la «Nota marcada para revisión» sin alterar la clave.

## Observaciones sobre la interfaz

Ninguna: no se tocó la interfaz.
