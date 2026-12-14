# Informe de auditoría: Elaboración Industrial de Alimentos (Educación Media Técnico Profesional)

Banco: `src/data/ecep/ebs/alimentos-tp/banco.json` (388 preguntas, 250 distintas tras agrupar las repetidas; años 2017 a 2022 y 2024). Esta especialidad se cargó desde cero a partir de los PDF de las pruebas y de las hojas de claves oficiales. Imágenes en `public/ecep/eb-alimentos-tp/`.

## Resumen

| Año  | Preguntas | Fuente                                        | Observaciones                                                  |
| ---- | --------- | --------------------------------------------- | -------------------------------------------------------------- |
| 2017 | 60        | PDF con texto y claves en PDF                 | Dudas en 2017-17, 2017-24, 2017-34 y 2017-38                   |
| 2018 | 60        | PDF con texto y claves en PDF                 | Dudas en 2018-15 y 2018-30                                     |
| 2019 | 60        | PDF con texto y claves en PDF                 | Dudas en 2019-10, 2019-17, 2019-21, 2019-33 y 2019-34          |
| 2020 | 60        | PDF con texto y claves en PDF                 | Dudas en 2020-10, 2020-16, 2020-32, 2020-33 y 2020-38          |
| 2021 | 46        | PDF escaneado (OCR); la prueba tiene 46 ítems | Sin dudas propias; repite ítems de 2019 y 2020                 |
| 2022 | 42        | PDF escaneado (OCR); la prueba tiene 42 ítems | Duda en 2022-03                                                |
| 2024 | 60        | PDF con texto y claves en Excel               | Dudas en 2024-04, 2024-08, 2024-32, 2024-37, 2024-39 y 2024-44 |

No hay prueba 2023. Las pruebas de 2021 y 2022 son más cortas que las demás (46 y 42 ítems) porque así vienen en los PDF; se cargaron completas.

## Estructura

- Ejes: los cinco dominios del temario oficial 2026 (Técnicas de elaboración y envasado, Control de procesos, Recepción, almacenaje y despacho, Competencias genéricas y Enseñanza-aprendizaje y currículum de EMTP). La asignación sigue la posición de cada ítem dentro de la prueba, que respeta el orden del temario, y el contenido en 2022 y 2024, donde los ítems de pedagogía van al inicio de la prueba. Reparto: elaboración 133, control 109, enseñanza 71, recepción 39, genéricas 36. En 2022 y 2024 no hay preguntas de competencias genéricas.
- Modos: 310 preguntas en texto, 70 con figura (`h`) y 8 con alternativas en imagen o tabla (`i`).
- Preguntas repetidas: 85 grupos (`g`/`rep`), con la misma clave en todos los años.
- Subrayados del original en `<u>…</u>` detectados en las pruebas de 2017 a 2022 y propagados a las preguntas repetidas con el mismo enunciado. En 2024 no se verificaron subrayados.

## Correcciones de carga

- Se corrigió el símbolo de grado mal leído («◦») en los textos.
- Dos números de pregunta mal leídos por el OCR (2021-45 y 2022-02) se corrigieron al cargar.
- 2024-41: el texto extraído mezclaba el enunciado con las alternativas; se reconstruyó desde el PDF.
- Las preguntas con alternativas en tabla o imagen (2018-45, 2019-45, 2020-43, 2020-44, 2021-30, 2021-31, 2022-42 y 2024-13) se cargaron con modo `i`.

## Verificaciones

- Se recalcularon las preguntas numéricas y las claves coinciden con las oficiales, entre ellas 2019-02 (846 kg), 2019-16 (2,05 m³), 2018-45 (LIFO), 2019-45 (FIFO), 2020-07 (humedad crítica 0,95), 2020-21 (plan de tres clases, ambos lotes rechazados), 2024-02 (pasteurizador 1, 1 333 L/kWh) y 2024-23 (2,4 T de azúcar).
- Las preguntas con figura se revisaron visualmente contra su clave.

## Dudas de clave (se mantiene la clave oficial)

| Pregunta                           | Duda                                                                                                      |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 2017-17                            | La temperatura de congelación del enunciado (−25 °C) frente a la de referencia (−18 °C).                  |
| 2017-24                            | El lavado de manos también es una medida válida.                                                          |
| 2017-34                            | No se pudo confirmar el criterio normativo exacto de la clave.                                            |
| 2017-38                            | No se pudo confirmar en el RSA el valor de 3,9 °C para leche fresca.                                      |
| 2018-15                            | El enunciado equipara °Brix con sólidos solubles; la clave depende de esa equivalencia.                   |
| 2018-30                            | Los cuatro alimentos superan 22,5 g/100 g de azúcares; la clave D (mermelada) se mantiene.                |
| 2019-10                            | La clave depende de leer el mayor rendimiento en el tratamiento T3.                                       |
| 2019-17                            | La clave depende de la lectura del diagrama.                                                              |
| 2019-21                            | Con 5 muestras sobre m y c = 3, el plan rechazaría el lote; la clave D indica «medianamente aceptable».   |
| 2019-33                            | La alternativa D también es verdadera para los cuatro productos; la clave es B.                           |
| 2019-34                            | La tabla indica el colesterol en «g» y no en mg.                                                          |
| 2020-10, 2020-16, 2020-33, 2020-38 | Se agregó nota en la explicación por interpretación dependiente del enunciado o de la figura.             |
| 2020-32                            | Con 16 % del valor diario, las proteínas también podrían considerarse «buena fuente».                     |
| 2022-03                            | La clave C (sellado) no calza del todo con lo que describe el enunciado.                                  |
| 2024-04                            | Las alternativas B y C también describen riesgos reales.                                                  |
| 2024-08                            | No se pudo contrastar con el texto oficial del perfil de egreso.                                          |
| 2024-32                            | El aspartamo también es edulcorante y debe destacarse; la clave combina tartrazina y acesulfamo potásico. |
| 2024-37, 2024-39, 2024-44          | No se pudieron verificar los valores de referencia con una fuente abierta.                                |

## Explicaciones

Las 388 preguntas tienen explicación (las repetidas comparten el texto de la primera aparición; 75 se reutilizaron de preguntas idénticas de otras pruebas). En las dudas anteriores se agregó la «Nota marcada para revisión» sin alterar la clave.

## Observaciones sobre la interfaz

Ninguna: no se tocó la interfaz.
