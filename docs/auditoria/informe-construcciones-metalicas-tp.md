# Informe: carga inicial de Construcciones Metálicas TP

Carga inicial del banco de la especialidad **Construcciones Metálicas TP** (slug
`construcciones-metalicas-tp`, prefijo `tcm`), a partir de los PDF oficiales en
`construcciones-metalicas-tp/` (pruebas 2017-2024 y sus claves). No existía banco previo.

## Resumen

| Años cargados                | Preguntas | Ejes | Explicaciones | Pendientes      |
| ----------------------------- | --------- | ---- | -------------- | ---------------- |
| 2017, 2018, 2019, 2020, 2024   | 300       | 5    | no (pendiente) | 2021, 2022, 2023 (ver abajo) |

## Método

Mismo método general que en las cargas anteriores (ver `informe-atencion-parvulos-tp.md` y
`informe-conectividad-redes-tp.md`): texto vectorial extraído con `pdfminer`, claves tomadas
literalmente de los PDF/planilla oficial, y ejes definidos desde `Temario ECEP 2026.pdf` de la
especialidad (Diseño y construcción con piezas metálicas, Procedimientos, aplicación y ensayos de
soldadura, Cubicación de materiales y cotizaciones, Competencias genéricas, Enseñanza-aprendizaje
y currículum EMTP), con clasificación automática por palabras clave.

**Particularidad de esta especialidad.** A diferencia de las pruebas ya cargadas, los PDF de 2017,
2018 y 2019 no dibujan una tarjeta vectorial individual por pregunta: todo el contenido de la
página va dentro de un único marco que bordea toda la hoja, con 1 a 3 preguntas por página. El
recorte automático inicial tomaba por error la página completa como "tarjeta" de cada pregunta
(mostrando varias preguntas juntas en una sola imagen). Se corrigió el script de extracción para
que, cuando no existe una tarjeta vectorial más chica que la del borde de la página, calcule el
recorte a partir de la posición del texto de esa pregunta y de la siguiente en la misma página.

**Letras A-D como imagen.** En varias preguntas de 2017 y 2018, las letras A/B/C/D de las
alternativas (y, en dos casos de 2018, hasta el número de la pregunta) vienen dibujadas como un
ícono/imagen en vez de texto seleccionable, por lo que el extractor automático no las detectaba y
el contenido de esa alternativa quedaba pegado a la anterior. Se revisaron y completaron a mano,
comparando siempre con la imagen original de la pregunta:

- 2017: preguntas 2, 9, 11, 15, 18, 39, 49, 56.
- 2018: preguntas 1, 6, 7, 11, 12.

En 2018, las preguntas **7** y **12** tenían además su número de pregunta como imagen (no como
texto), por lo que el extractor las fusionaba enteras dentro de la pregunta anterior (6 y 11
respectivamente). Se reconstruyeron ambas preguntas completas (enunciado, alternativas, figura e
imagen propia) a partir de la imagen original, y se separó la alternativa de la pregunta 6/11 que
había quedado mezclada con el contenido de 7/12.

## Dudas de clave

No se encontró ninguna discrepancia entre las claves oficiales y las 29 agrupaciones de preguntas
repetidas entre años detectadas (todas comparten la misma clave).

## Pendientes

- **2021 no se cargó**: el PDF no trae texto extraíble (mismo problema de otras especialidades),
  pero si trae tarjetas vectoriales por pregunta; quedó sin transcribir por falta de tiempo, no
  porque sea inviable (a diferencia de los años "whole-raster" de otras especialidades).
- **2022 y 2023 no se cargaron**: ambos PDF oficiales (`EMTP-CONST_MET(22).pdf` y
  `EMTP-CONST_MET(23).pdf`) son, byte a byte, el mismo archivo (mismo hash MD5), y sus planillas de
  clave también coinciden pregunta por pregunta en lo verificado. Es decir, la prueba de 2022 se
  reutilizó tal cual en 2023. Se dejaron ambos años pendientes de una carga manual (se podría cargar
  una sola transcripción y repetirla para los dos años, con los `id` correspondientes a cada año).
- **Ejes (`a`)** son una primera pasada automática por palabras clave: el eje "Diseño y
  construcción con piezas metálicas" concentró 150 de las 300 preguntas (incluyendo algunas de
  competencias genéricas mal clasificadas que deberían ir en "Competencias genéricas" o
  "Enseñanza-aprendizaje"); recomendable auditarlo.
- **Explicaciones** no se escribieron en esta carga (`explicaciones: false`).
- No se hizo una auditoría de clave pregunta por pregunta más allá de la verificación de
  duplicados entre años.

## Hallazgos de interfaz

Ninguno: no se tocó código de interfaz. Sí se corrigió un error en el script de extracción
compartido (`extract_exam.py`, ver más arriba) que afecta cómo se recortan las imágenes cuando el
PDF no tiene tarjetas vectoriales por pregunta.

## Archivos

- Banco: `src/data/ecep/ebs/construcciones-metalicas-tp/banco.json` (300 preguntas)
- Imágenes: `public/ecep/eb-construcciones-metalicas-tp/q/` (300) y `.../f/` (55)
- Registro: `src/data/ecep/ebs/registro.ts`, `src/data/ecep/ebs/areas.ts`,
  `src/data/specialties.ts`, `src/data/niveles.ts`
