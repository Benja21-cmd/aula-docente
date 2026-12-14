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

## Dudas de clave — revisión 2026-12-14

Se investigó cada duda pendiente de la lista anterior.

### Corregidas (clave cambiada, con nota en `obs`)

| Pregunta | Antes | Ahora | Razonamiento |
| --- | --- | --- | --- |
| 2018-13, 2019-13 | D (1,67 Ω) | C (1,25 Ω) | La NCh Elec. 4/2003 calcula R = 50 / (2,5 x I) con la corriente nominal de la proteccion, no de la carga; asi lo confirman 2019-4 y 2020-20 (10 A -> 2 Ω), que usan ese mismo criterio de forma explicita. Con el disyuntor de 16 A: R = 50 / (2,5 x 16) = 1,25 Ω. |
| 2024-06 | D (PowerPoint) | C (procesador de texto) | Lo pedido es un documento secuencial e imprimible (procedimiento paso a paso) con tablas y graficos, para usar en terreno; eso es lo propio de un procesador de texto como Word, no de un software de laminas de presentacion. |

Se actualizaron las explicaciones de `tel-2018-13`, `tel-2019-13` (2018.json y 2019.json) y `tel-2024-06` (2024.json).

### Se mantiene la clave oficial (verificado, coincide)

| Pregunta | Verificacion |
| --- | --- |
| 2019-22 | Si el area de la bobina se toma en mm² (82,3 mm²) en vez de μm² como aparece rotulada en la imagen, μr = (0,04 x 0,0508) / (4e-7 x 200² x 82,3e-6) ≈ 1 543,2, que coincide con la clave D. El rotulo "μm²" de la imagen parece el origen de la confusion original, pero el calculo de la clave es consistente si se usa mm². |
| 2019-42 | La pregunta pide entradas digitales. Los termistores son sensores analogicos, por lo que no se cuentan; 9 es correcto (presostato, parada de emergencia, selector, 3 start, 3 stop). |
| 2020-51 | La señaletica (puerta con una persona corriendo, tachada) corresponde mejor a "via sin salida" que a las otras tres opciones; se mantiene B. |
| 2017-28 | En el despiece, 5.01 señala la pieza cilindrica con el devanado sobre el eje (el rotor), distinta de 5.02 (una chaveta/pasador); se mantiene "Rotor". |
| 2024-40 | fp = 6 / raiz(6² + 2²) = 6 / 6,3246 = 0,9487. De las alternativas disponibles (1 o 0,94), 0,94 es la mas cercana; se mantiene C. |

### Pendientes (no se pudieron verificar con confianza)

| Pregunta | Por que sigue pendiente |
| --- | --- |
| 2018-47 | Ya resuelta en una sesion anterior (clave C, simbolo de riesgo biologico); se confirmo que sigue asi, no se toco de nuevo. |
| 2020-10 | El calculo con S = 2ρLI·cosφ / ΔV da 5,478 mm², contra 5,435 mm² de la clave; la diferencia (~0,8 %) es compatible con un redondeo intermedio distinto en la pauta oficial que no se puede reproducir sin ella. Se deja la clave oficial. |
| 2022-21 | No se encontro en el RIC (DS N.º 8/2019) un articulo que confirme o descarte el limite de "mas de 3 circuitos" por protector diferencial sin acceso al pliego completo. Se deja la clave oficial, pendiente de la norma. |
| 2022-41 | La tabla visible (V0-V2047, 2048 variables internas tipo V) no permite deducir 256 memorias "de tipo VB" sin mas contexto de la hoja de datos original (posiblemente recortada). Se deja la clave oficial. |
| 2024-56 | Las alternativas A y D del banco son identicas en el texto ("Una entrada analoga y cuatro digitales"). No afecta la clave (A sigue siendo correcta), pero se informa como hallazgo de transcripcion para que Benjamin revise la planilla original y corrija la alternativa D si corresponde. |
| 2017-51 | La descripcion (inagotable, intermitente, dificil de almacenar) encaja tanto con solar como con eolica sin un dato que decante con certeza; se deja la clave oficial (eolica). |
| 2017-06, 2017-07 | Dependen del plano compartido (conteo de luminarias y cajas de derivacion); el plano es legible pero el conteo exacto de puntos requiere criterios de norma (holgura, agrupacion de cajas) que no se pueden fijar solo con la imagen. Se deja la clave oficial. |

## Explicaciones

Las 402 preguntas tienen explicacion (292 redactadas; las repetidas comparten el texto de la primera aparicion). Se actualizaron las de `tel-2018-13`, `tel-2019-13` y `tel-2024-06` tras el cambio de clave. En el resto de las dudas investigadas se mantiene la nota existente o no se requeria, segun el caso.

## Observaciones sobre la interfaz

Ninguna: no se tocó la interfaz.
