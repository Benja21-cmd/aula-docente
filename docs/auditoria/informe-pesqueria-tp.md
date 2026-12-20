# Informe de carga — Pesquería TP

## Resumen

| Año  | Preguntas | Transcritas | Corregidas vs. clave oficial | Dudas de clave | Explicaciones |
| ---- | --------- | ----------- | ---------------------------- | -------------- | ------------- |
| 2024 | 60        | 60          | 0                            | 2 (ver abajo)  | 60            |

**Total cargado: 60 preguntas, único año disponible para esta especialidad (2024).** No existe
cuadernillo ni clave oficial publicada para años anteriores, por lo que no se intentó cargar nada
previo a 2024; esto queda documentado en `avisoPruebas` de `registro.ts`.

## Qué se hizo en esta sesión (especialidad nueva, desde cero)

- Se rasterizó el PDF del cuadernillo 2024 (`pdftoppm -png -r 150`) y se inspeccionaron
  visualmente las 36 páginas resultantes.
- Se detectaron los límites de cada pregunta mediante un escaneo de la franja de columna donde
  aparece el recuadro con el número de pregunta (más confiable en este layout que buscar huecos en
  blanco, porque el espacio en blanco dentro de una misma pregunta podía ser mayor que el espacio
  entre preguntas). Se recortaron las 60 preguntas completas a `public/ecep/eb-pesqueria-tp/q/` y,
  para las 8 preguntas con figura (12, 15, 21, 28, 32, 38, 42 y 51), además la figura/diagrama
  aislado a `public/ecep/eb-pesqueria-tp/f/`.
- Se transcribieron enunciado, alternativas y clave de las 60 preguntas. La clave oficial se
  extrajo directamente de la planilla `EMTP-PESQ(24).xlsx` (hoja `EMTP-PESQU`), ya que no existe un
  PDF de clave separado para este año.
- Se definieron 5 ejes temáticos (`navegacion`, `extraccion`, `gestion`, `genericas`,
  `ensenanza`) a partir del Temario ECEP 2026 oficial de Pesquería (extraído con
  `pdftotext -layout` del PDF del temario CPEIP), siguiendo el mismo patrón usado en otras
  especialidades TP (dominios de contenido + genéricos + enseñanza/práctica pedagógica).
- Se escribieron explicaciones genuinas y específicas para las 60 preguntas en
  `src/data/ecep/ebs/pesqueria-tp/explicaciones/2024.json`, con razonamiento propio por pregunta
  (cálculos de profundidad por ecosonda, cálculo de hielo para conservación, corrección de rumbo
  magnético, señales diurnas RIPA/COLREG, Reglamento Sanitario de los Alimentos, Ley N.º 16.744,
  NCh 3322/2013, programa Sello Azul de Sernapesca, cinco fuerzas de Porter, orientaciones
  curriculares EMTP, etc.), nunca generadas por plantilla genérica.

## Auditoría de la clave oficial

Cada pregunta se resolvió de forma independiente antes de comparar contra la clave extraída del
Excel oficial:

- En los casos objetivamente verificables por cálculo (por ejemplo, profundidad medida por
  ecosonda a partir de velocidad del sonido y tiempo de eco, y distancia en millas náuticas a
  partir de la escala de una carta náutica), el razonamiento propio coincidió exactamente con la
  clave oficial, lo que reforzó la decisión de no alterar ninguna clave sin evidencia contundente.
- **No se aplicó ninguna corrección** a la clave oficial (0 de 60 preguntas).
- **Dudas de clave documentadas (sin cambiar `c`)**, por no alcanzar el nivel de certeza exigido
  para justificar una corrección:
  1. **Pregunta 3** (cálculo de masa de hielo necesaria para enfriar una captura a una temperatura
     objetivo): la alternativa oficial (200 kg) sólo se obtiene con una temperatura objetivo no
     entera (~5,33 °C), mientras que las otras tres alternativas corresponden a temperaturas
     objetivo enteras y "limpias" (7 °C → 150 kg, 6 °C → 180 kg, 3 °C → 270 kg). No fue posible
     determinar con certeza cuál es la temperatura objetivo reglamentaria exacta usada por la
     fuente, por lo que se dejó la clave oficial sin modificar.
  2. **Pregunta 26** (cálculo de rumbo de aguja a partir de rumbo verdadero, declinación magnética
     y desvío): el resultado depende de un valor de variación magnética cuyo año de referencia no
     queda explícito en el enunciado, lo que introduce una ambigüedad menor. No se encontró
     evidencia que contradijera la clave oficial, por lo que se mantuvo sin cambios.
  3. Se revisó también la pregunta 1 (especie con prohibición de descarte, "Atún lanzón") sin
     encontrar ninguna base para cuestionar la clave oficial; se menciona aquí sólo como parte de
     la verificación exhaustiva, no como una duda real.

## Registro de la especialidad (nueva en esta sesión)

- `src/data/ecep/ebs/registro.ts`: nueva entrada `pesqueria-tp` (prefijo `tpq`, `explicaciones:
true`, `avisoPruebas` indicando que sólo 2024 está disponible).
- `src/data/ecep/ebs/areas.ts`: nueva entrada `AREAS_EBS["pesqueria-tp"]` con 5 ejes
  (`navegacion`, `extraccion`, `gestion`, `genericas`, `ensenanza`), construidos a partir del
  Temario ECEP 2026 oficial de Pesquería. Los íconos usados (`compass`, `wrench`, `radio`,
  `shield`, `graduation`) ya existían en `src/components/ecep/iconosEje.ts`, por lo que no fue
  necesario agregar ninguno nuevo.
- `src/data/specialties.ts`: nueva entrada con `resumen: { preguntas: 60, desde: 2024, hasta:
2024, ejes: 5 }`, `active: true`.
- `src/data/niveles.ts`: se quitó "Pesquería" de `PROXIMAMENTE.tp`.
- `src/data/ecep/explicaciones.test.ts`: se agregó la importación del banco y de las
  explicaciones de `pesqueria-tp`, su llamada a `revisar(...)`, y un bloque
  `describe("Cobertura Pesquería TP", ...)`.
- `src/data/catalog.test.ts`: se agregó el prefijo `"tpq"` a la lista de prefijos cuyo primer año
  cargado es 2024 (en vez de 2017, el valor por defecto del test).

## Verificación técnica

- `npx tsc --noEmit`: sin errores.
- `npx vitest run`: 567 pruebas, todas en verde (18 archivos de test), tras rebasar sobre
  `origin/main`.
- Script de consistencia Python (compara la letra marcada como correcta en cada explicación HTML
  contra `c` del banco): 60 de 60 preguntas coinciden exactamente con la clave oficial extraída
  del Excel.

## Pendientes

- Revisión humana del contenido numérico y legal de las explicaciones, como pide
  `docs/explicaciones.md`.
- No hay años adicionales pendientes de carga: 2024 es el único cuadernillo disponible para esta
  especialidad.

## Hallazgos de interfaz

Ninguno detectado durante esta carga (no se tocó código de interfaz).

## Explicaciones en formato completo (dic. 2026)

Las 60 preguntas de Pesquería (2024) fueron reescritas al formato completo (análisis del problema, conceptos, razonamiento
paso a paso, análisis de cada alternativa, error frecuente, ejemplo y regla). Las preguntas repetidas entre años comparten el mismo razonamiento.

Quedan **marcadas para revisión** (la explicación sigue la clave del banco, pero el contenido es discutible, normativo o numérico y requiere revisión de un especialista): 2024-01, 2024-12, 2024-15, 2024-32, 2024-45.

Con matiz (concordantes, pero con una salvedad explicada): 2024-03, 2024-04, 2024-06, 2024-09, 2024-13, 2024-14, 2024-19, 2024-20, 2024-21, 2024-26, 2024-29, 2024-30, 2024-35, 2024-37, 2024-38, 2024-43, 2024-47, 2024-49, 2024-51, 2024-57, 2024-58.

Casos que conviene confirmar con un especialista: 2024-01 (especie con prohibición de descarte), 2024-12 y 2024-15 (lectura de figuras de redes), 2024-32 (identificación de nudos en la figura) y 2024-45 (el elemento que evita cocas suele ser el destorcedor; el banco responde grillete).
