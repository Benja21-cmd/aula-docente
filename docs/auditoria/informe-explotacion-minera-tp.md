# Informe de auditoría: Explotación Minera (Educación Media Técnico Profesional)

Banco: `src/data/ecep/ebs/explotacion-minera-tp/banco.json` (402 preguntas, 249 distintas tras agrupar las repetidas; años 2017 a 2022 y 2024). Esta especialidad se cargó desde cero a partir de los PDF de las pruebas y de las hojas de claves oficiales. Imágenes en `public/ecep/eb-explotacion-minera-tp/`.

## Resumen

| Año  | Preguntas | Fuente                                              | Observaciones                                                                             |
| ---- | --------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 2017 | 60        | PDF con texto (maquetación difícil) y claves en PDF | Dudas en 2017-03, 2017-07, 2017-14, 2017-18, 2017-23, 2017-32, 2017-36 y 2017-39          |
| 2018 | 60        | PDF con texto (maquetación difícil) y claves en PDF | Dudas en 2018-09, 2018-10, 2018-17, 2018-31, 2018-34, 2018-38, 2018-39, 2018-45 y 2018-47 |
| 2019 | 60        | PDF con texto y claves en PDF                       | Notas en 2019-03, 2019-06, 2019-15, 2019-16, 2019-19, 2019-26, 2019-41 y 2019-42          |
| 2020 | 60        | PDF con texto y claves en PDF                       | Dudas en 2020-12, 2020-13, 2020-15 y 2020-35                                              |
| 2021 | 60        | PDF escaneado (OCR); coincide con la prueba 2020    | Se cargó por posición a partir de 2020; sin dudas propias                                 |
| 2022 | 42        | PDF con texto; la prueba tiene 42 ítems             | Solo contiene ítems de competencias genéricas y de enseñanza, más 2022-25                 |
| 2024 | 60        | PDF con texto y claves en Excel                     | Dudas en 2024-01, 2024-33 y 2024-37                                                       |

No hay prueba 2023. La prueba 2022 tiene 42 ítems porque así viene en el PDF; se cargó completa. La prueba 2021 resultó idéntica a la de 2020 (salvo el ruido del OCR), por lo que se verificó posición por posición y se copió el texto de 2020.

## Estructura

- Ejes: los seis dominios del temario oficial 2026 (Perforación y tronadura, Desarrollo de minas, Carguío y transporte, Alimentación y chancado, Competencias genéricas y Enseñanza-aprendizaje y currículum de EMTP). La asignación sigue el contenido de cada ítem y la posición dentro de la prueba. Reparto: tronadura 163, enseñanza 71, desarrollo 59, carguío 39, genéricas 36, chancado 34.
- Modos: 345 preguntas en texto, 56 con figura (`h`) y 1 con alternativas en tabla (`i`, 2022-04).
- Preguntas repetidas: 85 grupos (`g`/`rep`), con la misma clave en todos los años.
- Subrayados del original en `<u>…</u>` detectados en 2017, 2019 y 2020 y propagados a las preguntas repetidas con el mismo enunciado.

## Correcciones de carga

- Los PDF de 2017 y 2018 separan las letras y números de las alternativas en líneas distintas; se ajustó la lectura (agrupación por fila y por espacios entre líneas) y se revisó pregunta por pregunta. Se restauraron a mano las alternativas de 2018-45 y se corrigieron los números de pregunta mal leídos en 2018-03 y 2018-24.
- Se corrigieron «◦» por «°», los guiones de fin de línea y los pies de página («Preguntas genéricas») que se habían colado en los textos.
- Alternativas con texto del enunciado mezclado (2017-08, 2020-06, 2020-36, 2022-11 y 2024-42) se reconstruyeron desde el PDF.
- 2022-33 y 2022-34 quedaban partidas entre páginas: se recompuso la imagen de 2022-33 y se recortó la de 2022-34.
- Se rehicieron los recortes de figura de 2018-03, 2018-17, 2018-24, 2018-47, 2019-24, 2019-43, 2019-44, 2022-17 y 2024-42, que incluían rótulos o texto ajeno. Los ítems 2017-60, 2018-02, 2022-04 y 2022-34 no contienen una figura propiamente tal y se cargaron como texto o con alternativas en imagen.

## Verificaciones

- Se recalcularon las preguntas numéricas: 2020-34 y 2022-25 (potencia relativa 0,96), 2020-37 (RQD, roca regular), 2020-13 (15 600 ÷ 1 132 ≈ 14), 2024-19 (32 886 m/mes), 2024-44 (450 m³/min ≈ 15 885 CFM) y 2024-60 (índice de trabajo ≈ 10 kWh/t).
- Las preguntas con figura se revisaron visualmente contra su clave.

## Dudas de clave (se mantiene la clave oficial)

| Pregunta                                                                                                            | Duda                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2017-14                                                                                                             | La clave D (muestreo sistemático) frente a un muestreo temporal.                                                                                                             |
| 2018-10                                                                                                             | La alternativa D parece más razonable que la clave B.                                                                                                                        |
| 2018-38                                                                                                             | La clave C (compactación) frente a la alternativa de vibraciones.                                                                                                            |
| 2018-39 y 2019-21                                                                                                   | Misma pregunta con claves distintas en el razonamiento: en 2018-39 la clave A («pila») y en 2019-21 la clave C («espécimen»), que es la coherente con la teoría de muestreo. |
| 2020-12                                                                                                             | La densidad figura como «6 000 ton/yd³», unidad inconsistente: solo con 6 000 lb/yd³ (≈ 2,7 t/yd³) se llega a 14 yd³.                                                        |
| 2020-13                                                                                                             | El cociente es 13,8; estrictamente caben 13 equipos y la clave oficial es 14.                                                                                                |
| 2020-15                                                                                                             | No se pudo reproducir el caudal de 1 496 m³/min con los datos del enunciado.                                                                                                 |
| 2020-35                                                                                                             | La producción calculada (≈ 54 000 t) se aproxima, pero no coincide exactamente con la alternativa B (54 403).                                                                |
| 2020-06, 2019-19, 2020-30                                                                                           | Alternativas distintas de la clave podrían ser igualmente válidas (chancador giratorio para 1 700 t/h; Raise Borer; conteo de pozos).                                        |
| 2024-01                                                                                                             | El enunciado habla de desechos de alta y baja ley y la clave solo reconoce botaderos de baja ley.                                                                            |
| 2024-33                                                                                                             | No se pudo confirmar el valor de 30 Hz con una fuente abierta.                                                                                                               |
| 2024-37                                                                                                             | El muestreo por conglomerados clásico toma todos los elementos de los grupos sorteados; la clave C corresponde a un muestreo bietápico.                                      |
| 2017-03, 2017-07, 2017-18, 2017-23, 2017-32, 2017-36, 2017-39, 2018-09, 2018-17, 2018-31, 2018-34, 2018-45, 2018-47 | Se agregó nota en la explicación por interpretación dependiente del enunciado o de la figura.                                                                                |
| 2019-03, 2019-06, 2019-15, 2019-16, 2019-26, 2019-41, 2019-42, 2020-08, 2020-23, 2020-29 y varios ítems de 2024     | No se pudo contrastar el valor o la afirmación con el texto del D.S. 132 o con una fuente abierta.                                                                           |

## Explicaciones

Las 402 preguntas tienen explicación (las repetidas comparten el texto de la primera aparición; 60 se reutilizaron de preguntas idénticas de otras pruebas). En las dudas anteriores se agregó la «Nota marcada para revisión» sin alterar la clave.

## Observaciones sobre la interfaz

Ninguna: no se tocó la interfaz.
