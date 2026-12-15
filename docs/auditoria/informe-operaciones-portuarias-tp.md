# Informe de carga — Operaciones Portuarias TP

## Resumen

| Año  | Preguntas | Transcritas | Corregidas vs. clave oficial | Dudas de clave | Explicaciones |
| ---- | --------- | ----------- | ---------------------------- | -------------- | ------------- |
| 2017 | 60        | 60          | 2 (ver abajo)                | 0              | 60            |
| 2018 | 60        | 60          | 2 (ver abajo)                | 1 (ver abajo)  | 60            |
| 2019 | 60        | 60          | 0                            | 0              | 60            |
| 2020 | 60        | 60          | 0                            | 0              | 60            |
| 2021 | —         | no existe   | —                            | —              | —             |
| 2022 | —         | no existe   | —                            | —              | —             |
| 2023 | —         | no existe   | —                            | —              | —             |
| 2024 | 60        | 60          | 0                            | 0              | 60            |

**Total cargado: 300 preguntas, años 2017, 2018, 2019, 2020 y 2024.** No existen cuadernillo ni
clave oficial para 2021, 2022 ni 2023 en el material fuente (`/home/claude/work/educacion_tp/por_especialidad/operaciones-portuarias-tp/`);
no se inventó ni se completó ese vacío. Todos los años disponibles de la especialidad están
cargados y auditados.

## Qué se hizo en esta sesión (2020 y 2024)

- **2020** (60 preguntas): el cuadernillo usa un formato de página más ancho que 2017–2019
  (1335×1710 px a 150 dpi, vs. ~1275×1650 px) y un pie de página con borde de tarjeta redondeada
  distinto, lo que exigía un recorte distinto al de años anteriores. Se extendió el script de
  recorte (`crop_questions3.py` → `crop_questions4.py`) con márgenes derecho e inferior
  configurables, calibrados visualmente contra el PDF rasterizado antes de aplicarlos a las 60
  preguntas. Se detectaron y recortaron dos figuras: el rombo NFPA 704 de la pregunta 18 y la
  señalética de salida prohibida de la pregunta 51.
- **2024** (60 preguntas): este cuadernillo es un PDF nativo de texto (no escaneado), con el mismo
  tamaño de página que 2020 y el mismo estilo de tarjeta redondeada por pregunta, por lo que se
  reutilizó el script de recorte v4 para generar las imágenes `img`/`ie` de cada pregunta aun
  siendo texto nativo (la imagen completa de cada pregunta se conserva como fuente de verdad,
  según especifica `docs/auditoria/LEEME.md`). La transcripción de enunciado y alternativas se
  hizo primero por extracción de texto (`pdftotext -layout`), y luego se verificó, pregunta por
  pregunta, contra el recorte visual, incluida la revisión del uso de contexto/pregunta (`pre`+`s`
  en modo `h`) frente a enunciado corrido (`s` en modo `t`): la separación en párrafos del PDF
  (líneas en blanco reales en `pdftotext -bbox-layout`/`-layout`) se verificó visualmente para cada
  caso, y se corrigieron 7 preguntas que se habían clasificado inicialmente como modo `h` con una
  separación de contexto que, revisada la imagen, resultó ser una sola oración corrida (preguntas
  4, 25, 30, 31, 36, 41, 43, 48 y 58 terminaron en modo `t`).
  - Pregunta 37 incluye el mismo rombo NFPA 704 (salud 3, inflamabilidad 2, reactividad 0, símbolo
    «W» tachado) ya visto en la pregunta 18 de 2020, con la misma clave oficial B (Peligro
    extremo); se recortó la figura a `f/2024-37.webp`.
  - La clave oficial se tomó del archivo `EMTP-OP_PORT(24).xlsx` (no hay PDF de clave separado
    para este año).

## Preguntas repetidas entre años

Se construyó un script de verificación por similitud difusa (`difflib.SequenceMatcher` sobre el
texto normalizado de `pre`+`s`+`o`) que compara cada pregunta de un año nuevo contra todas las de
los años ya cargados, para detectar duplicados exactos o casi exactos aunque hayan cambiado de
número dentro de la prueba. Con este método se confirmaron, además de los duplicados ya agrupados
en sesiones anteriores (mismo número en años consecutivos), estos casos:

- 14 preguntas de 2024 que repiten, con el mismo número de pregunta que en 2020 pero bajo texto
  idéntico, preguntas de 2020 (grupos `top-r2020-04`, `05`, `11`, `12`, `16`, `18`, `22`, `29`,
  `32`, `37`, `40`, `43`, creados en esta sesión).
- 2 preguntas de 2024 que repiten preguntas de 2019/2020 bajo un **número distinto** al de su
  grupo original (2024-23 repite el contenido de 2019-31/2020-31; 2024-46 repite 2019-01/2020-01),
  extendiendo los grupos ya existentes `top-r2019-31` y `top-r2019-01`.

En los 16 casos, la clave oficial de la pregunta de 2024 coincide con la del resto del grupo; no
se encontró ningún grupo con claves oficiales distintas entre sí.

## Auditoría de la clave oficial

Cada pregunta se resolvió de forma independiente antes de comparar contra la clave oficial. Las
correcciones y dudas documentadas (todas de sesiones anteriores, sin cambios en esta sesión) son:

- **2017-40** (Bulk Carrier): la clave oficial no corresponde al tipo de buque descrito en el
  enunciado (que transporta carga sólida a granel); un «Bulk Carrier» es un buque granelero, no un
  petrolero. Se corrigió la alternativa marcada como correcta, con nota `obs`.
- **2017-41** (cálculo de pallets en un contenedor dry de 20'): la clave oficial no corresponde al
  cálculo geométrico real del número de pallets que caben en el contenedor según sus dimensiones
  interiores. Se corrigió, con nota `obs`.
- **2018-03** (símbolo de paraguas abierto): el pictograma normado (ISO 7000) para un paraguas
  abierto es «mantener seco / proteger de la humedad», no una referencia a temperatura. Se
  corrigió, con nota `obs`.
- **2018-47** (símbolo de bioseguridad): el símbolo mostrado es el trébol de bioseguridad
  (residuos biológicos infecciosos), no el símbolo de material radiactivo. Se corrigió, con nota
  `obs`.
- **2018-06 / 2017-06 (duda de clave)**: la misma pregunta (idéntica en enunciado y alternativas)
  tiene clave oficial C en la planilla de 2017 y B en la de 2018. Se unificó al valor C (2017),
  razonando que el aspecto más específicamente ligado a «transitar de forma segura» fuera del
  recinto portuario son las normas de vialidad de ancho y alto; se dejó la nota `obs` en
  `top-2018-06` documentando la discrepancia entre ambas planillas y el criterio usado para
  resolverla.

No se encontraron discrepancias nuevas en las 60 preguntas de 2024 cargadas en esta sesión.

## Clasificación por eje (2024)

La prueba de 2024 no mantiene el orden fijo de secciones por eje que sí tenían 2017–2020 (donde
las preguntas 46–51 eran siempre del eje `sustentabilidad-tic` y 52–60 del eje `ensenanza`): en
2024 los contenidos de aduana, operación portuaria, seguridad y pedagogía/TIC están entremezclados
a lo largo de las 60 preguntas. Cada pregunta de 2024 se clasificó individualmente según su
contenido técnico (no según su posición), siguiendo el mismo criterio usado en años anteriores:
preguntas sobre normativa de Ley 16.744, energía/sustentabilidad y selección de herramientas TIC
genéricas van a `sustentabilidad-tic`; preguntas sobre instrumentos/evidencia de evaluación,
currículum y estrategias didácticas van a `ensenanza`; el resto se clasificó por su dominio técnico
(`operacion-portuaria`, `documentacion-aduanera`, `seguridad-prevencion`). Esta clasificación es
responsable y consistente con el criterio de años anteriores, pero al no haber un patrón posicional
fijo que la confirme de forma mecánica como en 2017–2020, queda anotada aquí como un criterio
razonado (no una certeza absoluta) para que Benjamin pueda revisarla si lo estima necesario.

## Registro de la especialidad (completado en esta sesión)

- `src/data/ecep/ebs/registro.ts`: se quitó `avisoPruebas` (ya no quedan años pendientes de carga
  entre los disponibles).
- `src/data/specialties.ts`: `resumen` actualizado a `{ preguntas: 300, desde: 2017, hasta: 2024,
ejes: 5 }`.
- `src/data/catalog.test.ts`: se quitó el caso especial de Operaciones Portuarias
  (`prefijo === "top" ? 2020`), ya que el último año cargado (2024) coincide ahora con el valor por
  defecto del test.
- `src/data/niveles.ts`: "Operaciones Portuarias" ya no figura en `PROXIMAMENTE.tp` (quitado en una
  sesión anterior; verificado nuevamente en esta sesión).
- `src/data/ecep/ebs/areas.ts`: sin cambios en los cinco ejes ya existentes (`operacion-portuaria`,
  `documentacion-aduanera`, `seguridad-prevencion`, `sustentabilidad-tic`, `ensenanza`); las
  preguntas de 2020 y 2024 se clasificaron dentro de estos mismos ejes.

## Verificación técnica

- `npx tsc --noEmit`: sin errores.
- `npx vitest run`: 552 pruebas, todas en verde (18 archivos de test), incluida la cobertura de
  explicaciones de Operaciones Portuarias y la consistencia de clave dentro de cada grupo de
  preguntas repetidas.
- Script de verificación por similitud difusa (duplicados cruzados entre años, incluso con número
  de pregunta distinto): 0 pares sin agrupar con similitud alta detectados tras la carga de 2020 y
  de 2024.
- Script de consistencia (letra marcada como correcta en cada explicación HTML contra `c` del
  banco, y presencia de las secciones obligatorias del formato): sin problemas en las 120
  preguntas de 2020 y 2024.

## Pendientes

- Revisión humana del contenido técnico y de la clasificación por eje de las 60 preguntas de 2024,
  dado que en ese año no hay un patrón posicional fijo que confirme mecánicamente la clasificación
  por eje (ver sección «Clasificación por eje (2024)»).
- No hay cuadernillo ni clave de 2021, 2022 ni 2023; si Benjamin consigue ese material más
  adelante, se puede completar la especialidad.

## Hallazgos de interfaz

Ninguno detectado durante esta carga.
