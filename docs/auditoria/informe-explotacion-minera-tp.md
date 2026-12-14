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

## Dudas de clave (revisión 2026-12-14)

**Resueltas (clave corregida):**

| Pregunta(s) | Cambio | Motivo |
|---|---|---|
| 2018-39 / 2019-21 | A → C ("Un espécimen") | Misma pregunta en ambos años con claves distintas; la teoría del muestreo (Gy) establece que una selección que no respeta la equiprobabilidad es un «espécimen», no una «muestra». Se unificaron con el mismo `g`. |
| 2018-10 | B → D | Solo la alternativa D (metros de perforación requeridos por día ÷ rendimiento del equipo) es dimensionalmente consistente con calcular un número de equipos. |
| 2018-38 | C → D ("Vibraciones") | Las vibraciones son el único efecto transitorio de la lista; degradación, desplazamiento y compactación son efectos permanentes del macizo. |

**Verificadas, se mantiene la clave oficial (cálculo confirmado):**

| Pregunta | Verificación |
|---|---|
| 2020-35 | Recalculando productividad de la pala (40,5 yd³ × 0,85 de llenado × densidad 1,9 ton/m³ × 1080 min/día) se obtiene ≈ 54 025 t/día, consistente con la alternativa B (54 403 t/día) dentro del margen de redondeo esperable en un ejercicio de este tipo. |
| 2020-13 | 520 000 CFM × 0,03 = 15 600 m³/min disponibles; 15 600 ÷ 1 132 ≈ 13,8 cargadores. No hay alternativa "13"; entre las opciones dadas (1, 3, 14, 34), 14 es la aproximación razonable para un ejercicio de este tipo. |
| 2020-06 | Para roca de baja/nula abrasividad, el chancador de impacto es la opción técnicamente más adecuada (se prefiere sobre giratorio/mandíbula justamente cuando la abrasividad es baja); la clave oficial es correcta. |

**Pendientes (no se pudo verificar con confianza suficiente; se mantiene la clave oficial):**

2017-14 (el enunciado real de este id es sobre tipos de fortificación, no sobre muestreo como describía una versión anterior de este informe; hay indicios de que «Fortificación Activa» podría ser más correcta que «Fortificación Sistemática», pero sin una fuente de terminología específica del curso no se cambia), 2020-12, 2020-15 (cálculos de D.S. 132 que requieren la fórmula exacta del reglamento), 2019-19 (TBM vs Raise Borer, ambas definiciones son técnicamente defendibles sin el texto fuente exacto), 2020-30 (condiciones previas a tronadura según D.S. 132, no se encontró el artículo exacto), 2024-01 (clasificación de botaderos por ley), 2024-33 (frecuencia de geófono, sin fuente abierta confiable), 2024-37 (la clave oficial describe en realidad un muestreo bietápico, no un muestreo por conglomerados clásico; ninguna alternativa calza exactamente con la definición estricta de conglomerados — se marca como pregunta con posible error de diseño, pero sin una alternativa claramente mejor no se cambia), y el resto de ítems de 2017, 2018, 2019, 2020 y 2024 ya documentados como "no se pudo contrastar con el D.S. 132 o con fuente abierta" en la versión anterior de este informe, que siguen en el mismo estado.

## Explicaciones

Las 402 preguntas tienen explicación (las repetidas comparten el texto de la primera aparición; 60 se reutilizaron de preguntas idénticas de otras pruebas). En las dudas anteriores se agregó la «Nota marcada para revisión» sin alterar la clave.

## Observaciones sobre la interfaz

Ninguna: no se tocó la interfaz.
