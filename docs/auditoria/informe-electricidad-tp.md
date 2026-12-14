# Informe de auditoría: Electricidad (Educación Media Técnico Profesional)

Banco: `src/data/ecep/ebs/electricidad-tp/banco.json` (402 preguntas, 292 distintas tras agrupar las repetidas; años 2017 a 2022 y 2024). Esta especialidad se cargó desde cero a partir de los PDF de las pruebas y de las hojas de claves oficiales. Imágenes en `public/ecep/eb-electricidad-tp/`.

## Resumen

| Año  | Preguntas | Fuente                                        | Observaciones                                    |
| ---- | --------- | --------------------------------------------- | ------------------------------------------------ |
| 2017 | 60        | PDF con texto y claves en PDF                 | Sin observaciones graves                         |
| 2018 | 60        | PDF con texto y claves en PDF                 | Duda en 2018-47 (símbolo)                        |
| 2019 | 60        | PDF con texto y claves en PDF                 | Dudas en 2019-13, 2019-22, 2019-42               |
| 2020 | 60        | PDF con texto y claves en PDF                 | Sin observaciones graves                         |
| 2021 | 60        | PDF escaneado (OCR); idéntico al de 2020      | Mismas preguntas y claves que 2020, por posición |
| 2022 | 42        | PDF escaneado (OCR); la prueba tiene 42 ítems | Duda en 2022-21 y 2022-41                        |
| 2024 | 60        | PDF con texto y claves en Excel               | Duda en 2024-40 y 2024-56                        |

No hay prueba 2023. La prueba 2021 coincide con la de 2020 pregunta por pregunta y con las mismas claves; se cargó con sus propias imágenes y se agrupó con 2020 mediante `g`/`rep`.

## Estructura

- Ejes: los seis dominios del temario oficial 2026 (Proyectos eléctricos, Circuitos eléctricos, Máquinas y equipos eléctricos, Automatización, Competencias genéricas en la especialidad y Enseñanza-aprendizaje y currículum de EMTP). Cada pregunta se asignó según su contenido, no según su posición en la prueba, porque en 2022 y 2024 los ítems de pedagogía y de técnica van mezclados. Reparto: proyectos 107, máquinas 83, enseñanza 72, circuitos 63, genéricas 40, automatización 37.
- Modos: 261 preguntas en texto, 119 con figura (`h`) y 22 con alternativas en imagen (`i`).
- Preguntas repetidas: 83 grupos (`g`/`rep`), con la misma clave en todos los años.
- Subrayados del original en `<u>…</u>` para 2017 a 2021. En 2022 y 2024 no se verificaron subrayados.

## Verificaciones

- Se recalcularon todas las preguntas numéricas y las claves coinciden con las oficiales, entre ellas 2017-04 (5300 W), 2018-06 (10,7 kW), 2018-07 (10 296 CLP), 2018-19 (35 V), 2018-24 (560 Ω defectuoso), 2019-33 (35 Hz), 2019-39 (198,2 W), 2020-33 (12,5 A), 2020-34 (5,03 A), 2022-18 (583,2 kWh), 2022-36 (25 A), 2022-37 (73,26 %), 2022-38 (2 centésimas bajo) y las de 2024 con cálculo (22, 23, 24, 26, 27, 32, 34, 41, 46, 47, 53, 57).
- Las preguntas con figura se revisaron visualmente contra su clave.
- En 2019-39 las alternativas venían sin coma decimal («198 209 W»); se dejaron como 198,209 W, 209,170 W, 253,359 W y 267,370 W.

## Dudas de clave (se mantiene la clave oficial)

| Pregunta         | Duda                                                                                                                                                                    |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2018-47          | La imagen es el símbolo de riesgo biológico; la clave D dice «residuos radiactivos de baja intensidad» y la C («biológicos infecciosos») parece la correcta.            |
| 2018-13, 2019-13 | Disyuntor de 16 A y carga de 12 A en lugar seco: la clave D (1,67 Ω) equivale a 50 ÷ (2,5 × 12). Con la corriente del disyuntor (16 A) resultan 1,25 Ω (alternativa C). |
| 2019-4, 2020-20  | Usan la corriente nominal de la protección con K = 2,5 (2 Ω); no es el mismo criterio de 2018-13.                                                                       |
| 2019-22          | Con los datos de la figura (200 vueltas, 50,8 mm, 82,3 μm², 40 mH) se obtiene cerca de 617, no 1 543,2.                                                                 |
| 2019-42          | La clave (9) no cuenta los termistores como entradas; si se contaran, serían 12.                                                                                        |
| 2020-10          | El cálculo con 3 % de 220 V da cerca de 5,48 mm²; la clave es 5,435 mm².                                                                                                |
| 2022-21          | La clave C («más de 3 circuitos» por diferencial) no se pudo confirmar en el RIC.                                                                                       |
| 2022-41          | El extracto muestra V0–V2047 para variables internas; la clave 256 no se deduce de la tabla.                                                                            |
| 2024-40          | El factor de potencia calculado es 0,9487; la alternativa dice 0,94 (es la única consistente en unidades).                                                              |
| 2024-56          | Las alternativas A y D son idénticas en el enunciado; la clave es A.                                                                                                    |
| 2024-06          | La clave D (PowerPoint) es discutible: un procesador de texto también cumple.                                                                                           |
| 2017-51          | La descripción (inagotable, intermitente, difícil de almacenar) encaja tanto con solar como con eólica; la clave es B (eólica).                                         |
| 2017-06, 2017-07 | Dependen del plano compartido; no se pudo reproducir el conteo con total certeza.                                                                                       |
| 2020-51, 2017-28 | La interpretación del pictograma (vía sin salida) y de la numeración del despiece (5.01 = rotor) depende del dibujo.                                                    |

## Explicaciones

Las 402 preguntas tienen explicación (292 redactadas; las repetidas comparten el texto de la primera aparición). En la mayoría de las dudas anteriores se agregó la «Nota marcada para revisión» en la explicación, sin alterar la clave.

## Observaciones sobre la interfaz

Ninguna: no se tocó la interfaz.
