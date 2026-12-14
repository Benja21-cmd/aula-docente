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

## Dudas de clave — revisión posterior

Se revisó cada caso con cálculo directo cuando fue posible (tablas, planes de muestreo, umbrales de
etiquetado) y se corrigió el único caso donde el cálculo no coincidía con la clave oficial:

| Pregunta | Clave oficial | Clave final | Resultado |
| --- | --- | --- | --- |
| 2019-21 | D | **C** | Con el plan de 3 clases (n=5, c=3, m=10, M=100), las 5 muestras (12, 22, 90, 85, 90 UFC/g) caen entre m y M; al superar las c=3 muestras marginales permitidas, el plan exige **rechazar** el lote, no «medianamente aceptable». Se corrigió a C. |

Las demás quedan con la clave oficial, revisadas de nuevo:

| Pregunta | Duda | Conclusión |
| --- | --- | --- |
| 2017-17 | Temperatura de congelación del enunciado (-25 °C) frente a la de referencia (-18 °C). | Se mantiene: para pescados grasos con uso a 3 meses (más exigente que lo habitual), -25 °C evita mejor el enranciamiento oxidativo. |
| 2017-24 | El lavado de manos también es una medida válida. | Se mantiene, sin evidencia decisiva para preferir una sobre otra. |
| 2017-34 | No se pudo confirmar el criterio normativo exacto de la clave. | Pendiente del PDF/norma de toma de muestras. |
| 2017-38 | No se pudo confirmar en el RSA el valor de 3,9 °C para leche fresca. | Pendiente de fuente abierta del RSA. |
| 2018-15 | El enunciado equipara °Brix con sólidos solubles; la clave depende de esa equivalencia. | Se mantiene, es la equivalencia estándar usada en la industria. |
| 2018-30 | Los cuatro alimentos superan 22,5 g/100 g de azúcares; la clave D (mermelada) se mantiene. | Sin evidencia de una exención normativa clara para mieles/jarabes naturales; se mantiene, pendiente de confirmación. |
| 2019-10 | La clave depende de leer el mayor rendimiento en el tratamiento T3. | Revisado con la tabla: T1 tiene la menor viscosidad (mejor filtrabilidad) de forma clara (110 cP vs 473 cP de T3) con un rendimiento similar (72,4 % vs 74,3 %). Se mantiene A. |
| 2019-17 | La clave depende de la lectura del diagrama. | Revisado: el tratamiento térmico intermedio (70 °C/20 min, PCC3) es redundante con la esterilización final (121 °C/15 min) y agregar aditivos (PCC2) no suele ser un punto crítico por sí solo. Se mantiene B. |
| 2019-33 | La alternativa D también es verdadera para los cuatro productos; la clave es B. | Confirmado con la tabla: los cuatro queques superan también el umbral de grasas saturadas y de sodio, no solo azúcares y calorías. El ítem admite más de un par como «siempre verdadero»; queda documentado como ambiguo, se mantiene B. |
| 2019-34 | La tabla indica el colesterol en «g» y no en mg. | Pendiente: no se pudo confirmar si es un error de transcripción o del documento original. |
| 2020-10, 2020-16, 2020-38 | Notas en la explicación por interpretación dependiente del enunciado. | Se mantienen, no requieren tabla o figura para verificar. |
| 2020-33 | — | Revisado con la tabla: ambos productos dan 10-19 % de la DDR de fibra (15,6 % y 10,4 %), «buena fuente» en ambos. Confirma la clave A. |
| 2020-32 | Con 16 % del valor diario, las proteínas también podrían considerarse «buena fuente». | Revisado: los hidratos de carbono dan 22,9 % de la DDR (umbral de «excelente fuente», no «buena fuente» como dice la clave D), y el producto además calificaría para sellos «ALTO EN». Pregunta ambigua; sin un criterio decisivo se mantiene D. |
| 2022-03 | La clave C (sellado) no calza del todo con lo que describe el enunciado. | Se mantiene, sin evidencia decisiva. |
| 2024-04 | Las alternativas B y C también describen riesgos reales. | Se mantiene, sin evidencia decisiva. |
| 2024-08 | No se pudo contrastar con el texto oficial del perfil de egreso. | Pendiente del perfil de egreso oficial. |
| 2024-32 | El aspartamo también es edulcorante y debe destacarse; la clave combina tartrazina y acesulfamo potásico. | Se mantiene, sin evidencia decisiva. |
| 2024-37 | No se pudo verificar el estándar de esterilización/traslape para conservas de pH ácido. | Revisado con la figura (114 °C/80 min, traslape 0,8 mm); sin la tabla de parámetros normativos de referencia no se puede confirmar con certeza. Se mantiene B, pendiente de la norma específica. |
| 2024-39, 2024-44 | No se pudieron verificar los valores de referencia con una fuente abierta. | Pendientes. |

## Explicaciones

Las 388 preguntas tienen explicación (las repetidas comparten el texto de la primera aparición; 75 se reutilizaron de preguntas idénticas de otras pruebas). En las dudas anteriores se agregó la «Nota marcada para revisión» sin alterar la clave.

## Observaciones sobre la interfaz

Ninguna: no se tocó la interfaz.
