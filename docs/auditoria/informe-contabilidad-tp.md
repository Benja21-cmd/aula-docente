# Informe de carga — Contabilidad TP

## Resumen

| Año  | Preguntas | Transcritas | Corregidas vs. clave oficial | Dudas de clave | Explicaciones |
| ---- | --------- | ------------ | ----------------------------- | --------------- | -------------- |
| 2017 | 60        | 60           | 0                              | 0                | 60             |
| 2018–2024 | — | pendiente | — | — | pendiente |

Se cargó completa la prueba **2017** (60 preguntas: 45 de la especialidad, 15 genéricas de
EMTP). Las pruebas 2018 a 2024 quedan **pendientes**: no alcanzaron a transcribirse en esta
sesión por el volumen de trabajo que implica cada año (transcripción pregunta por pregunta desde
la imagen, recorte de figuras, redacción de explicaciones y verificación de cada clave). Mientras
no se carguen, el directorio muestra un aviso («Por ahora solo está cargada la prueba 2017») y
`niveles.ts` ya no lista a Contabilidad en «Próximamente».

## Qué se hizo

- Se transcribieron las 60 preguntas de `26.EMTP-CONT(17).pdf` directamente desde la imagen de
  cada pregunta (rasterizada a 150 dpi), comparando además contra `26.EMTP-CONT(17)_claves.pdf`
  para la clave oficial.
- Preguntas de solo texto: `m: "t"`. Preguntas con tabla o cuadro de apoyo (asientos, balances,
  estados de resultado): `m: "h"`, con el texto de apoyo en `pre` y una imagen de la pregunta
  completa en `ie` (no se recortó una figura aparte: la imagen completa ya contiene la tabla
  completa y es más clara para el estudiante que un recorte). Preguntas cuyas alternativas son en
  sí mismas tablas o asientos contables completos (5, 9, 10, 11, 13, 26): `m: "i"`, imagen
  completa.
- Imágenes de cada pregunta: recortadas automáticamente de las páginas del PDF (detectando la
  posición de cada número de pregunta) y guardadas en
  `public/ecep/eb-contabilidad-tp/q/2017-NN.webp`.
- Ejes (`a`): se crearon cinco ejes en `src/data/ecep/ebs/areas.ts` siguiendo los cinco dominios
  del Temario ECEP 2026 de Contabilidad: `proceso-contable` (plan de cuentas, registro, tributación
  y RR.HH. contable — dominio 1), `proyectos-empresa` (formalización de empresa y flujo de caja —
  dominio 2), `atencion-clientes` (dominio 3, sin preguntas en esta prueba), `sustentabilidad-tic`
  (dominio 4) y `ensenanza` (dominio 5, genérico EMTP).
- Explicaciones: se escribieron las 60, siguiendo `docs/explicaciones.md` (alternativa correcta,
  análisis del problema, por qué corresponde, análisis de las cuatro alternativas, respuesta final
  y regla para recordar). Un test (`explicaciones.test.ts`) verifica automáticamente que la letra
  marcada como correcta en cada explicación coincide con `c` del banco.
- Registro: se agregó `contabilidad-tp` (prefijo `tcn`) a `registro.ts`, `areas.ts`,
  `specialties.ts` (resumen 60 preguntas, 2017–2017, 5 ejes) y se quitó «Contabilidad» de
  `PROXIMAMENTE.tp` en `niveles.ts`.

## Auditoría de la clave oficial (2017)

Se resolvió cada pregunta de forma independiente antes de mirar la clave y luego se comparó:

- No se encontraron discrepancias entre el razonamiento propio y la clave oficial en ninguna de
  las 60 preguntas del año 2017.
- Dos preguntas (6 y 7) tienen alternativas donde más de una parece plausible a primera lectura;
  se verificaron con cuidado contra la clave y el razonamiento quedó documentado en la explicación
  de cada una (en la 6, solo el reembolso en efectivo de una nota de crédito afecta la cuenta Caja,
  a diferencia del pago por transferencia bancaria, que afecta Banco; en la 7, el crédito al
  impuesto específico corresponde a quien compra directamente el combustible para sus propios
  vehículos, no a quien contrata un flete a un tercero).
- Las preguntas 34 y 40 son de cálculo (horas extraordinarias e impuestos mensuales,
  respectivamente) donde no fue posible reconstruir con certeza absoluta cada paso intermedio del
  valor oficial a partir de los datos del enunciado; se dejó la clave oficial sin modificar y la
  explicación describe el procedimiento general en vez de forzar una cifra intermedia no
  verificada. Recomendación: que Benjamin revise estas dos explicaciones contra la pauta de
  corrección oficial si está disponible.

## Pendientes

- Transcribir, auditar y explicar los años **2018, 2019, 2020, 2021, 2022, 2023 y 2024** de
  Contabilidad (quedan los PDF de prueba y de claves ya disponibles en
  `/home/claude/work/educacion_tp/por_especialidad/contabilidad-tp/`).
- Una vez cargados más años, actualizar `resumen` en `specialties.ts` y quitar o ajustar el
  `avisoPruebas` en `registro.ts`.
- Revisión humana del contenido numérico y legal de las explicaciones, como pide
  `docs/explicaciones.md`.

## Hallazgos de interfaz

Ninguno detectado durante esta carga.
