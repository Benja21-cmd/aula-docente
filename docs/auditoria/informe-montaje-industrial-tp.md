# Informe de carga — Montaje Industrial TP

## Resumen

| Año  | Preguntas | Transcritas                     | Corregidas vs. clave oficial | Dudas de clave | Explicaciones |
| ---- | --------- | ------------------------------- | ---------------------------- | -------------- | ------------- |
| 2017 | 60        | 60 (sesión anterior)            | —                            | —              | 60            |
| 2018 | 60        | 60 (sesión anterior)            | —                            | —              | 60            |
| 2019 | 60        | 60                              | 0                            | 0              | 60            |
| 2020 | 60        | 15 nuevas + 45 clonadas de 2019 | 0                            | 0              | 60            |
| 2021 | 60        | 0 nuevas, 60 clonadas de 2020   | 0                            | 0              | 60            |
| 2022 | 42        | 42                              | 0                            | 0              | 42            |
| 2023 | 42        | 0 nuevas, 42 clonadas de 2022   | 0                            | 0              | 42            |

**Total cargado: 384 preguntas, años 2017–2023.** No existe prueba 2024 de esta especialidad en
el material fuente (`44.EMTP-MONT_IND(17..20)` + `EMTP-MONT_IND(21..23)`, más `temario ECEP
2026.pdf`, que no es un examen).

## Hallazgo metodológico: reutilización de cuadernillos entre años

Comparando los PDF de examen año a año (`pdftotext -layout`, diff de texto normalizado, y
verificación visual pregunta por pregunta en varias páginas) se confirmó que ECEP reutilizó el
mismo contenido en dos tramos distintos:

- **2019 → 2020 → 2021**: las 45 preguntas específicas de la especialidad (planos y
  medición/cálculo, soldadura, tratamiento de superficie y residuos, montaje) son **verbatim
  idénticas** entre los tres años, incluyendo las imágenes/figuras. Solo las preguntas 46–60
  (genéricas y de enseñanza) cambian cada año, con texto y clave nuevos. El PDF de 2021 no trae
  texto extraíble (páginas renderizadas íntegramente como imagen, sin fuente embebida — confirmado
  con `pdffonts`), pero su clave oficial es idéntica a la de 2020 y la revisión visual de varias
  páginas (incluida la primera y las dos últimas) confirmó que es el mismo cuadernillo completo de 2020.
- **2022 ↔ 2023**: ambos años son **exactamente la misma prueba** (mismo cuadernillo de 42
  preguntas y misma planilla de claves, confirmado por diff de texto con ratio 1.0 y por la clave
  oficial idéntica pregunta por pregunta).

En ambos casos se documentó la reutilización en vez de volver a transcribir/recortar desde cero:
se clonaron las entradas de `banco.json`, las imágenes `q/`/`f/` y las explicaciones del año ya
verificado, cambiando únicamente `id`, `y` y las rutas de imagen al nuevo año.

## Cambio de formato del instrumento en 2022–2023

A diferencia de 2017–2021 (60 preguntas: 45 específicas + 15 genéricas/pedagógicas, con alternativas
en recuadros grises y numeración en insignia redondeada), el instrumento de 2022 y 2023 tiene un
formato distinto:

- Solo **42 preguntas**, sin una sección de genéricas separada — cada pregunta integra contenido
  específico de la especialidad con un contexto pedagógico/docente (p. ej. "un docente plantea a
  los estudiantes...").
- Numeración en texto plano ("1.-", "2.-", etc.) en vez de insignia con recuadro, lo que obligó a
  cambiar la técnica de recorte: en vez de detección de insignias por conteo de píxeles oscuros
  (usada en 2017–2020), se usó OCR (`pytesseract`) para ubicar la posición exacta de cada número
  de pregunta y así separar los bloques de texto de páginas con 1 a 3 preguntas.
- 6 preguntas con figura (modo `h`: simbología de soldadura, dado de hormigón, cinta transportadora,
  posición de soldadura, radiografía de soldadura, señalética de peligro químico) y 2 preguntas en
  modo `i` (imagen completa, donde las alternativas mismas son imágenes: símbolos de soldadura
  según foto, y patrones de apernado de brida).

## Auditoría de la clave oficial

Cada pregunta se resolvió de forma independiente antes de comparar contra la clave oficial
(PDF de claves de cada año). No se encontró ninguna duda razonable sobre una clave oficial en
2019, 2020 o 2022 (los únicos años con transcripción nueva). Sí se detectaron **12 errores
propios de autoría** en las explicaciones de 2019 (la letra argumentada en el razonamiento no
coincidía con la clave oficial transcrita) y **10 errores propios de autoría** en las explicaciones
de 2022, en ambos casos corregidos reescribiendo el razonamiento de la explicación para argumentar
correctamente a favor de la letra de la clave oficial — nunca se modificó `c` en `banco.json`, ya
que en ningún caso hubo una duda razonable y fundada sobre la clave oficial misma, solo sobre el
razonamiento inicialmente escrito.

## Registro de la especialidad

- `src/data/ecep/ebs/registro.ts`: `avisoPruebas` actualizado para indicar cobertura completa
  2017–2023 (no existe prueba 2024), con nota sobre los dos tramos de reutilización de cuadernillo
  descritos arriba.
- `src/data/ecep/ebs/areas.ts`: sin cambios; los seis ejes ya existentes (`planos-medicion-calculo`,
  `soldadura`, `tratamiento-superficie-residuos`, `montaje`, `genericas`, `ensenanza`) cubrieron
  también el contenido de 2022/2023, clasificado pregunta por pregunta según su contenido real (no
  por rango fijo de numeración, ya que el instrumento de 2022/2023 no tiene una sección de
  genéricas separada).
- `src/data/specialties.ts`: `resumen` actualizado a `{ preguntas: 384, desde: 2017, hasta: 2023,
ejes: 6 }`.
- `src/data/catalog.test.ts`: caso especial de Montaje Industrial (`prefijo === "tmo"`) actualizado
  a `2023`, con comentario indicando que es el último año con prueba oficial disponible.

## Verificación técnica

- `npx tsc --noEmit`: sin errores en cada commit.
- `npx vitest run src/data/ecep/explicaciones.test.ts -t "Montaje"`: 7 pruebas en verde (una por
  año cargado: 2017–2023), 0 fallas tras las correcciones de autoría.
- `npx vitest run` (suite completa): todas las pruebas de contenido en verde en cada commit; el
  único archivo que falla en este entorno (`src/test/app-routing.test.tsx`) lo hace por un artefacto
  del symlink de `node_modules` usado para ejecutar pruebas desde el git worktree aislado, no por
  un problema de contenido (se confirmó ejecutando ese mismo archivo directamente en
  `/home/claude/aula-docente`, donde pasa limpio).
- Deploy verificado con `gh run list` tras cada push: los commits de esta especialidad llegaron a
  main con `conclusion: success` (directamente o transitivamente, cuando el run del commit propio
  fue cancelado por un push posterior de otro agente que de todos modos requería que el commit
  propio compilara correctamente).

## Pendientes

Ninguno. La especialidad Montaje Industrial TP queda con cobertura completa de todos los años
oficiales disponibles (2017–2023).
