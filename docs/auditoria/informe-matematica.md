# Informe de auditoría: Matemática segundo ciclo (EBM)

Banco: `src/data/ecep/ebs/matematica/banco.json` (392 preguntas, 2017 a 2024). Se auditaron los años 2017 a 2022. El año 2024 ya estaba revisado por Victoria; solo se corrigieron los puntos que ella reportó.

## Resumen

| Año         | Preguntas | Estado                                          |
| ----------- | --------- | ----------------------------------------------- |
| 2017        | 58        | Auditado                                        |
| 2018        | 58        | Auditado; 2018-08 con imagen dañada (pendiente) |
| 2019 a 2022 | 214       | Auditado                                        |
| 2024        | 60        | Correcciones de Victoria aplicadas              |

Todas las claves se resolvieron de forma independiente. No se cambió ninguna clave (`c`) ni ningún `id`, ni se tocaron exclusiones.

## Correcciones aplicadas

- **2024 (reporte de Victoria):** 01 (subrayado de «principalmente» y enunciado), 06 (fórmula como imagen recortada `f/2024-06.webp`, pregunta pasa a figura), 11 y 15 (listas una por línea), 26 y 27 (potencias), 34 (ecuación incorporada al enunciado), 41 (cm² y imagen recortada, sin restos de la pregunta siguiente), 45 (cm²) y 49 (arcos y cuerdas en las alternativas).
- **Superíndices, raíces y fracciones perdidos en la transcripción:** 2017-16, 17, 18, 31, 36, 37; 2018-22, 26, 33, 35, 36; 2019-13, 18, 24, 39, entre otros.
- **Subrayados del original (`<u>…</u>`):** 2017-01, 26, 45, 46, 51, 52; 2018-01, 26, 30, 36, 50; 2019-58.
- **Imágenes dañadas reparadas:** 2018-06 y 2018-07 estaban cortadas de forma incorrecta (la 06 solo tenía el enunciado y la alternativa A; la 07 tenía las alternativas B a D de la 06 y el enunciado de la 07). Se unieron los recortes y se verificó que las claves son coherentes (06 = B, 07 = C).
- **Preguntas repetidas agrupadas** (`g`/`rep`): 74 preguntas con grupo nuevo o ampliado, entre ellas 2017-01/2018-01/2019-01, 2017-03/2018-03, 2017-05/2018-05, 2017-11/2018-12, 2017-15/2020-15, 2017-19/2020-19, 2017-34/2018-32, 2017-36/2018-34, 2017-42/2018-42, 2017-52/2020-60, 2017-56/2018-58, 2018-15/2019-15, 2018-29/2019-28, 2019-14/2020-14, 2019-26/2020-26/2021-39, 2019-33/2021-24, 2019-47/2021-01/2022-01, 2019-54/2020-54, 2021-10/2022-08, 2021-12/2022-10, 2021-32/2022-31 y 2021-33/2022-32, además de la mayoría de los pares 2019 ↔ 2020.

## Dudas de clave — revisión posterior

Se resolvieron las 11 dudas de clave con cálculo y análisis de contenido directo:

| Pregunta          | Clave oficial | Clave final | Resultado                                                                                                                                                                                    |
| ------------------ | -------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2017-07            | A (33 %)       | A (sin cambio) | Con 600 ampolletas (no 6000) el cálculo da exactamente 33 %. La imagen muestra «6000»; probable error de recorte/escaneo de la figura. Queda pendiente del PDF original.                      |
| 2017-13            | C              | C (sin cambio) | Confirmado: A+B<0 siempre es verdadera (A y B negativos). Nota agregada: D (A−D<0) también es siempre verdadera (A negativo, D positivo); el ítem tiene dos alternativas correctas, ambas defendibles. |
| 2017-38            | B («2»)        | B (sin cambio) | Resuelto con la desigualdad 3n+21 ≤ n+35 (la única lectura que da un conjunto finito): n≤7, y con n>5 quedan n=6 y n=7, es decir 2 números. Coincide con la clave oficial.                     |
| 2017-56 / 2018-58 / 2019-58 | A      | **C**        | El objetivo no restringe a ecuaciones con coeficiente 1; «ecuaciones de primer grado» es ax+b=c en general. Se corrigió la clave a C en las tres (mismo ítem repetido) y se agruparon con `g`. |
| 2019-54 / 2020-54  | A              | **C**        | Los tres ejercicios del estudiante muestran el mismo patrón: multiplica solo primeros y últimos términos (patrón a²−b², «suma por diferencia») y omite los cruzados, incluso en binomios no conjugados. Coincide exactamente con C, no con A. |
| 2024-06            | A              | A (sin cambio) | A (pictórico) y D (material concreto) son ambas estrategias concreto/pictóricas válidas según el enfoque CPA; no hay razón decisiva para preferir una sobre otra. Se mantiene A.               |
| 2024-11            | C (ya corregida de D) | C (sin cambio) | El orden pedagógico correcto es 3–2–4–1–5 (ecuación con solución única → sin solución → problemas con ecuaciones → inecuaciones → problemas con inecuaciones); el banco ya tenía la clave C de una revisión anterior. |
| 2024-23            | A              | A (sin cambio) | x·y=24 constante en la tabla y el gráfico: es inversamente proporcional. Confirmado.                                                                                                           |
| 2024-50            | D              | D (sin cambio) | Una rotación de 180° (sentido horario o antihorario, da lo mismo) y una simetría central respecto del mismo punto son la misma transformación isométrica; D es la forma más precisa de describirla. |
| 2024-52            | C              | C (sin cambio; se corrigió la alternativa) | La alternativa C decía «entre 20 y 50 puntos» (fuera del rango del gráfico, que llega a 40); se corrigió la transcripción a «entre 20 y 25 puntos», que es el intervalo real con 20 % de frecuencia. |

## Pendientes

- **2018-08 (clave B):** el enunciado y las alternativas de esta pregunta no están en ninguna imagen del banco (la imagen `q/2018-08.webp` solo muestra las alternativas de la pregunta 07). Se necesita el instrumento original (PDF SC-MA 2018) para recortarla. Mientras tanto no tiene explicación; el test de cobertura la deja como excepción explícita.
- **2018-06 y 2018-07:** se repararon uniendo recortes sin acceso al PDF; conviene compararlas con el original.
- Se solicita el PDF original de Matemática de cada año (2017 a 2022) para una verificación final de las preguntas con imagen.

## Hallazgos de interfaz (no se tocó la UI)

- 2024-26 y 2024-27: los recuadros con el número de pregunta se superponen al enunciado.
- 2024-11: el estilo en negrita de «Si para favorecer…» no corresponde al original.

## Explicaciones

Se redactaron las explicaciones de todas las preguntas de Matemática segundo ciclo (391 de 392; falta solo 2018-08), con la estructura habitual: análisis del problema, por qué corresponde la alternativa, análisis de cada alternativa, respuesta final y regla para recordar. Las preguntas con dudas de clave llevan una «Nota marcada para revisión». Las preguntas repetidas comparten explicación dentro de su grupo. Se activó `explicaciones: true` para `matematica-basica` en `registro.ts` y se agregó la cobertura al test `explicaciones.test.ts`.
