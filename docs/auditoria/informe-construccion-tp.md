# Informe de auditoría — Construcción TP

## Resumen

- **Especialidad:** Construcción (Educación Media Técnico Profesional)
- **Slug:** `construccion-tp` · **Prefijo:** `tco`
- **Preguntas cargadas:** 360 (60 por año)
- **Años:** 2017, 2018, 2019, 2020, 2021, 2024 — los seis años con PDF disponible en la fuente. No existen archivos de 2022 ni 2023 en la carpeta fuente (no es un caso de "prueba repetida" como en otras especialidades: simplemente no hay PDF de esos años).
- **Ejes:** 13 dominios, siguiendo el temario oficial completo del CPEIP: Toma de muestras, Instalación de faenas y seguridad en obra, Planos, Albañilería, Hormigón, Carpintería para la edificación, Impermeabilización y aislamiento, Revestimientos, Muebles/puertas/ventanas, Conformación de calzadas, Mantenimiento de calzadas, Competencias genéricas, Enseñanza-aprendizaje y currículum EMTP.
- **Explicaciones pedagógicas:** escritas en formato completo paso a paso en dic. 2026 (ver sección «Explicaciones en formato completo»).

## Método

1. Rasterización de los 6 PDF a 150dpi.
2. Para 2017, 2018, 2019, 2020 y 2024 (años con texto vectorial extraíble): extracción automática con `extract_exam.py`.
3. Para 2021 (PDF sin texto extraíble, 37 bytes vía `pdftotext`, pero con tarjetas vectoriales por pregunta): extracción vía OCR sobre cada tarjeta recortada (`extract_ocr.py`).
4. Claves oficiales: las 6 planillas de claves se parsearon limpiamente a 60/60 cada una, sin ambigüedades.
5. Clasificación de área por palabras clave (`classify_area.py`, perfil `construccion-tp`, 13 dominios).
6. Agrupación de preguntas repetidas entre años (58 grupos detectados, misma clave en todos los casos — sin discrepancias).
7. Control de calidad: verificación automática de IDs duplicados, imágenes faltantes, campos `s`/`o`/`c` válidos por modo, y consistencia de clave dentro de cada grupo de repetidas. Todo limpio.

## Caso especial: año 2021 (OCR)

El PDF de 2021 no tiene texto extraíble (es un documento escaneado/rasterizado), pero conserva tarjetas vectoriales por pregunta, lo que permitió usar el flujo de OCR por tarjeta en vez de excluir el año completo. El OCR extrajo las 60 preguntas, pero en bastantes casos el reconocimiento de texto falló al separar correctamente el enunciado de las alternativas (especialmente cuando había tablas de datos, listas con viñetas o varios párrafos de contexto), produciendo texto corrupto o alternativas fusionadas entre sí.

Se detectaron y corrigieron manualmente, comparando cada tarjeta contra la imagen original de la página fuente, las siguientes preguntas de 2021:

- **Convertidas a modo imagen completa (`m:"i"`)** porque las alternativas son puramente pictóricas (diagramas, no texto): `tco-2021-06`, `tco-2021-18`, `tco-2021-21`, `tco-2021-38`.
- **Re-transcritas manualmente** (enunciado y/o alternativas reconstruidos a partir de la imagen de la tarjeta, sin inventar contenido, solo corrigiendo el OCR): `tco-2021-07`, `tco-2021-09`, `tco-2021-11` (solo un espacio faltante), `tco-2021-24`, `tco-2021-25`, `tco-2021-28`, `tco-2021-31`, `tco-2021-32`, `tco-2021-34`, `tco-2021-39`, `tco-2021-43`.
- **Convertida a modo imagen completa por contener una tabla de datos esencial** que no se puede representar fielmente en el campo de texto plano: `tco-2021-26` (se mantiene únicamente la imagen de la tarjeta completa y la clave).

Todas estas correcciones fueron verificadas visualmente contra la tarjeta recortada de la página original antes de escribirse. Ninguna involucró inventar datos: donde el contenido no podía representarse en texto (tablas, diagramas como alternativas) se usó el modo `i` (imagen completa) en vez de aproximar o resumir.

Adicionalmente, el test automático `catalog.test.ts` detectó `tco-2021-22` con un enunciado de 1 carácter (falla de OCR); se corrigió de la misma forma tras inspección visual (pregunta de patología de hormigón armado con imagen, modo `h`).

## Clasificación por área

Distribución final de las 360 preguntas por dominio:

```
hormigon: 67, genericas: 66, muestras: 63, faenas_seguridad: 25, carpinteria: 25,
albanileria: 22, ensenanza: 21, planos: 20, muebles: 19, impermeabilizacion: 17,
revestimientos: 14, calzadas: 1, mantenimiento_calzadas: 0
```

**Limitación conocida:** el dominio "Mantenimiento de calzadas e infraestructura de protección" no tuvo ninguna pregunta clasificada, y "Conformación de calzadas" solo una. Esto es consistente con el contenido real de las pruebas disponibles, que están fuertemente orientadas a edificación (hormigón, albañilería, carpintería) más que a obras viales. La clasificación por palabras clave es automática y aproximada; no se realizó una revisión manual pregunta por pregunta de la asignación de área, por lo que algunos casos límite podrían estar en un dominio distinto al ideal. Se recomienda una auditoría de área en una pasada futura.

## Claves oficiales

No se encontraron discrepancias entre las claves oficiales y la evidencia revisada en este especialidad. No se realizó ningún cambio de clave (`obs` de corrección) en esta carga.

## Pendientes

- Confirmar con la fuente oficial las explicaciones marcadas para revisión y las de clave cambiada por DeProfe (ver tabla de explicaciones).
- Revisión manual más fina de la clasificación por área (dominios de calzadas prácticamente vacíos).
- Si en el futuro aparecen los PDF de 2022 y/o 2023, incorporarlos siguiendo el mismo método.

## Explicaciones en formato completo (dic. 2026)

Se escribieron en formato paso a paso las explicaciones de las pruebas 2017, 2018, 2019, 2020, 2021 y 2024 (360 preguntas). Se siguió la clave oficial; cuando no se pudo verificar un dato, la explicación lo indica como «concordante con matiz» o «marcada para revisión». Las preguntas repetidas entre años (idénticas o casi idénticas) y las transversales (generales de enseñanza y respaldo) comparten explicación. Las preguntas con clave cambiada por DeProfe respecto de la planilla oficial quedan señaladas en su explicación.

| Año | Preguntas | Marcadas para revisión | Clave cambiada por DeProfe | Concordantes con matiz |
|---|---|---|---|---|
| 2017 | 60 | 5 | 1 | 45 |
| 2018 | 60 | 5 | 3 | 44 |
| 2019 | 60 | 3 | 4 | 48 |
| 2020 | 60 | 7 | 0 | 51 |
| 2021 | 60 | 7 | 0 | 51 |
| 2024 | 60 | 7 | 0 | 53 |

Las preguntas «marcadas para revisión» y las de «clave cambiada por DeProfe» conviene confirmarlas con la fuente oficial antes de darlas por definitivas. Entre las marcadas, varias dependen de datos que solo se leen en planos o figuras (por ejemplo, 2018-45, 2020-24, 2020-28, 2020-42, 2024-55) y una (2024-48) tiene una clave que no se corresponde con el valor R pedido en el enunciado.
