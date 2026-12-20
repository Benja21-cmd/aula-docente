# Informe de auditoría: Mecánica Industrial (TP)

## Resumen

| Año  | Preguntas | Fuente       | Observaciones                                                                              |
| ---- | --------- | ------------ | ------------------------------------------------------------------------------------------- |
| 2017 | 60        | PDF de texto | Carga directa; se detectaron y corrigieron dos ítems con garble de OCR (ver "Correcciones"). |
| 2018 | 60        | PDF de texto | Archivo de claves con nombre inconsistente; corregido en la configuración de carga.          |
| 2019 | 60        | PDF de texto | Carga directa.                                                                               |
| 2020 | 60        | PDF de texto | Carga directa.                                                                               |
| 2024 | 60        | PDF de texto | Claves en planilla `.xlsx`; carga directa.                                                   |

Total: 300 preguntas (2017, 2018, 2019, 2020 y 2024). No existen exámenes 2021-2023 en el material fuente de esta especialidad.

Modos: mayoritariamente `t` (texto) y `h` (con figura); 2 ítems `m:"i"` (opciones solo imagen): 2020-37 y 2024-35/2024-60.

## Estructura

Se definieron 9 ejes, correspondientes a los 9 dominios del Temario ECEP 2026 de Mecánica Industrial (más dominios de lo habitual en otras especialidades técnico-profesionales):

- Medición y Control de Calidad
- Corte y Soldadura
- Mecánica de Banco
- Estado de Componentes Electromecánicos
- Mantenimiento de Sistemas
- Fabricación de Piezas Mecánicas
- Fabricación de Matrices y Moldes
- Competencias Genéricas
- Enseñanza-Aprendizaje y Currículum EMTP

## Correcciones de carga

- El examen 2018 no fue emparejado automáticamente con su tabla de claves por `mkcfg.py`, debido a una inconsistencia en el nombre del archivo; se corrigió manualmente la entrada `"k"` en la configuración de carga.
- Se detectó, en los exámenes 2017 y 2018, el problema recurrente de reconocimiento óptico en que el enunciado de la pregunta se filtra dentro del texto de la alternativa A, desplazando su contenido real: ítems 2017-13 (pregunta de temperatura), 2017-18 (diagnóstico de cilindro neumático), 2018-42 (definición de electrodo E-7018) y 2018-43 (causas de agrietamiento en soldadura). En todos los casos se reconstruyó el enunciado y la alternativa afectada leyendo directamente la imagen de la pregunta recortada del PDF original.
- Se detectaron además varios ítems con el campo de enunciado vacío pese a que el texto de la pregunta era visible en la imagen de origen (2018-25, 2018-28, 2018-31, 2019-28); se completó el enunciado leyendo la imagen correspondiente.
- Dos ítems de 2018 (2018-45 y 2018-60) presentaron texto residual de diagramación (pie de página del PDF de origen) adherido al final de la última alternativa; se limpió el texto sobrante.
- Se realizó, adicionalmente al chequeo automático de claves, una verificación sistemática y completa del contenido real (enunciado, alternativas y clave) de cada uno de los 60 ítems del año 2017 contra el banco de datos cargado, lo que permitió detectar y corregir errores de redacción que no son visibles para `chk_r.py` (que solo valida que la alternativa marcada "Correcta" corresponda al índice de la clave oficial, no que su texto describa con precisión el contenido real de esa alternativa): el ítem 2017-38 estaba redactado sobre un contenido técnico distinto al real (ley de Boyle-Mariotte en vez de la ley de continuidad de un actuador), y los ítems 2017-15, 2017-16, 2017-19 y 2017-30 describían de forma imprecisa el contenido de alguna de las alternativas no correctas. Todos fueron reescritos a partir de una lectura directa del banco de datos real.
- Se verificaron, contra la tabla de claves oficial de cada año (extraída con `pdftotext` o planilla `.xlsx`, según el año), todas las claves de los ítems redactados, confirmando que los índices de respuesta correcta cargados coinciden exactamente con los publicados oficialmente.

## Verificaciones

- Se revisaron las imágenes de todas las preguntas con figura (`m:"h"`) o de alternativas solo-imagen (`m:"i"`) relevantes para la redacción de su explicación, confirmando que corresponden a planos técnicos, esquemas P&ID, símbolos de soldadura, circuitos eléctricos/neumáticos y fotografías de defectos de proceso genuinos, sin recortes corruptos.
- Se ejecutó `chk_r.py` y `build2.py` para cada uno de los 5 años tras cada corrección: "faltan 0" en todos, sin preguntas pendientes de explicación ni discrepancias entre la clave oficial y el razonamiento de la explicación.
- Se realizó un volcado completo del banco de datos (`id`, `c`, `m`, `s`, `o`) para los años 2017 y 2024 y se contrastó manualmente cada ítem redactado contra su contenido real, confirmando correspondencia índice-a-índice entre cada alternativa del banco y su descripción en la explicación.
- Se recalculó manualmente, cuando fue posible, el contenido técnico de ítems numéricos para verificar la clave oficial (por ejemplo, 2020-37: velocidad de giro de husillo mediante n=1000·Vc/(π·D)≈726 rpm, coincidente con la combinación de palancas de la clave oficial; 2024-46: avance en mm/min a partir de avance por revolución y rpm del husillo).

## Dudas de clave

| Pregunta(s) | Detalle                                                                                                                                                                                             |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2018-22     | Revisado de nuevo el 2026-12-14: la tabla da, para cada diámetro, un rango de presión mínima y máxima admisible. Para la bomba del enunciado (14 Bar / 13 Bar), tanto 40 mm (1½", rango 9–18 Bar) como 50 mm (2", rango 9–15 Bar) cubren ese valor, sin un criterio explícito en el enunciado para preferir uno sobre otro (por ejemplo, "elegir el diámetro mínimo suficiente"). No se pudo determinar con la confianza necesaria cuál de los dos pretendía la pauta oficial, así que se mantiene la clave oficial (2"), pendiente de la pauta o planilla original de Benjamin. |
| 2018-47     | Ya corregida en una sesión anterior: la imagen muestra el símbolo universal de riesgo biológico, no el de radiactividad; la clave quedó en C ("Residuos biológicos infecciosos"), con nota en `obs`. Se confirmó el 2026-12-14 que sigue así y no se volvió a tocar.                                                                              |

## Explicaciones

Se redactaron 237 explicaciones propias (45 en 2017, 41 en 2018, 31 en 2019, 30 en 2020 y 60 en 2024, el último año sin reutilización por tratarse de casos pedagógicos y técnicos específicos de ese examen) y se reutilizaron 63 explicaciones ya existentes en otros bancos de esta y otras especialidades TP, para preguntas genéricas, pedagógicas y repetidas entre años (normativa de seguridad, principios curriculares, instrumentos de evaluación, elementos de protección personal, etc.).

## Observaciones sobre la interfaz

Ninguna funcional detectada durante esta auditoría.

## Explicaciones en formato completo (dic. 2026)

Se reescribieron las 300 explicaciones (2017, 2018, 2019, 2020 y 2024) al formato completo (análisis, conceptos,
razonamiento paso a paso, análisis de cada alternativa, error frecuente, ejemplo y regla). Las preguntas repetidas
entre años comparten el mismo razonamiento. La prueba 2024 es de tipo docente (enseñanza, evaluación y
especialidad), y sus preguntas pedagógicas se explicaron según los criterios del enunciado.

Quedan **marcadas para revisión** (la explicación sigue la clave del banco, pero el contenido es discutible,
normativo, numérico o la imagen no permite confirmarlo): 2017-12, 2017-18, 2017-23, 2017-44, 2017-45, 2017-49, 2017-51, 2017-52, 2017-56, 2017-59, 2017-60, 2018-06, 2018-17, 2018-22, 2018-26, 2018-48, 2018-49, 2018-51, 2018-56, 2019-13, 2019-22, 2019-26, 2019-48, 2019-49, 2019-50, 2019-51, 2019-55, 2020-25, 2024-20, 2024-30, 2024-32, 2024-44, 2024-49, 2024-50, 2024-56, 2024-57, 2024-59.

Con matiz (concordantes, pero con una salvedad explicada): 77 preguntas, entre ellas 2017-04, 2017-09, 2017-13, 2018-16, 2019-17, 2020-15, 2020-32, 2024-01, 2024-47 y 2024-53.

Casos en que la clave parece no coincidir con la práctica y conviene que un especialista la confirme:
2017-12 (gas de protección TIG en aluminio), 2017-23 (válvula de 4 conexiones con solo 3 líneas visibles),
2017-44 (polea 200 vs 450 rpm), 2017-45 (símbolo 1 vs clave 3), 2018-06 (amperímetro "sin desconectar"),
2018-17 (megóhmetro), 2018-22 (manguera: dos diámetros cumplen), 2018-26 (variador y potencia),
2024-44 (corriente de fuga con la tierra incluida en la pinza), 2024-56 (envase de aluminio: la práctica es
embutido) y 2024-57 (extrusión para una pieza con perforación ciega).
