# Informe de carga — Contabilidad TP

## Resumen

| Año  | Preguntas | Transcritas                           | Corregidas vs. clave oficial | Dudas de clave | Explicaciones |
| ---- | --------- | ------------------------------------- | ---------------------------- | -------------- | ------------- |
| 2017 | 60        | 60                                    | 0                            | 0              | 60            |
| 2018 | 60        | 60                                    | 0                            | 0              | 60            |
| 2019 | 60        | 60                                    | 0                            | 0              | 60            |
| 2020 | 60        | 60                                    | 0                            | 0              | 60            |
| 2021 | —         | no cargada (duplicado exacto de 2020) | —                            | —              | —             |
| 2022 | 48        | 48                                    | 0                            | 1 (ver abajo)  | 48            |
| 2023 | 42        | 42                                    | 0                            | 0              | 42            |
| 2024 | 60        | 60                                    | 0                            | 0              | 60            |

**Total cargado: 390 preguntas, años 2017–2020 y 2022–2024.** El año 2021 no se cargó porque su
cuadernillo y clave son exactamente los mismos que los de 2020 (se verificó comparando ambos PDF
pregunta por pregunta); esto se documenta en `avisoPruebas` de `registro.ts` en vez de duplicar
contenido en el banco.

## Qué se hizo en esta sesión (2022, 2023 y 2024)

- **2022** (48 preguntas): transcripción pregunta por pregunta desde las páginas rasterizadas del
  PDF oficial (sin cajas de color para las alternativas, a diferencia de años anteriores), con
  recorte de imágenes mediante un script de detección de franjas en blanco (`crop_2022.py`, en vez
  de la detección de cajas de color usada en 2017–2020). Se detectó y documentó con `obs` una
  anomalía real de la fuente: las preguntas 36 y 37 tienen texto y alternativas verbatim idénticos
  pero la clave oficial les asigna letras distintas; se dejó cada clave oficial intacta y se marcó
  la anomalía en ambas en vez de "corregir" silenciosamente.
- **2023** (42 preguntas): mismo método, generalizando el script de recorte para páginas con hasta
  3 preguntas (`crop_2023.py`). Varias preguntas repiten textualmente ejercicios numéricos de 2022
  (cierre contable, nota de crédito, IVA/derechos de aduana, F-30), lo que se documenta aquí como
  un patrón reconocido de la fuente (reutilización de ejercicios genéricos entre años) y no como
  error de transcripción, dado que las claves son consistentes en cada caso.
- **2024** (60 preguntas): clave extraída directamente del archivo `EMTP-CONT(24).xlsx` (no existe
  PDF de claves separado para este año). El PDF de prueba usa un layout nuevo —páginas con marco
  de tarjeta de esquinas redondeadas y numeración en recuadro cuadrado— con entre 1 y 3 preguntas
  por página de forma irregular. El recorte automático requirió dos ajustes específicos a este
  layout, verificados visualmente pregunta por pregunta:
  1. Las líneas verticales del marco de la tarjeta (en x≈72 y x≈1260) impedían detectar franjas en
     blanco en todo el ancho de la página; se recorta la franja central de columnas antes de medir
     blancos.
  2. El margen superior (fila 72) y el límite de contenido antes del pie de página (franja
     decorativa fija en filas 1573–1590) son constantes en las 39 páginas con preguntas; se usan
     como anclas fijas para evitar que el espacio en blanco sobrante al final de una tarjeta se
     confunda con un separador real entre preguntas.

## Auditoría de la clave oficial

Cada pregunta se resolvió de forma independiente antes de comparar contra la clave oficial
(PDF de claves para 2017–2020/2022/2023, Excel `EMTP-CONT(24).xlsx` para 2024):

- No se encontraron discrepancias entre el razonamiento propio y la clave oficial en ninguna de
  las 150 preguntas cargadas en esta sesión (48 de 2022, 42 de 2023, 60 de 2024).
- Única anomalía real de la fuente: preguntas 36/37 de 2022 (texto y alternativas idénticos, clave
  oficial distinta); documentada con `obs` en ambas, sin alterar la clave oficial de ninguna.

## Registro de la especialidad (completado en esta sesión)

- `src/data/ecep/ebs/registro.ts`: `avisoPruebas` simplificado a solo la nota sobre el año 2021
  (duplicado de 2020), ya que todos los demás años (2017–2020, 2022–2024) están cargados.
- `src/data/ecep/ebs/areas.ts`: sin cambios adicionales a los cinco ejes ya existentes
  (`proceso-contable`, `proyectos-empresa`, `atencion-clientes`, `sustentabilidad-tic`,
  `ensenanza`), construidos siguiendo los dominios del Temario ECEP 2026 de Contabilidad; las
  preguntas de 2022–2024 se clasificaron dentro de estos mismos ejes.
- `src/data/specialties.ts`: `resumen` actualizado a `{ preguntas: 390, desde: 2017, hasta: 2024,
ejes: 5 }`, `active: true`.
- `src/data/niveles.ts`: "Contabilidad" ya no figura en `PROXIMAMENTE.tp` (se había quitado en una
  sesión anterior; verificado nuevamente en esta sesión).
- `src/data/catalog.test.ts`: se quitó el caso especial de Contabilidad (`prefijo === "tcn" ?
2023`), ya que el último año cargado (2024) coincide ahora con el valor por defecto del test.

## Verificación técnica

- `npx tsc --noEmit`: sin errores.
- `npx vitest run`: 516 pruebas, todas en verde (18 archivos de test).
- Script de consistencia Python (compara letra marcada como correcta en cada explicación HTML
  contra `c` del banco, y verifica presencia de las secciones obligatorias): 0 problemas en los
  150 pares pregunta/explicación de 2022, 2023 y 2024.

## Pendientes

- Revisión humana del contenido numérico y legal de las explicaciones de 2022–2024, como pide
  `docs/explicaciones.md`.
- El año 2021 permanece sin cargar intencionalmente (duplicado exacto de 2020).

## Hallazgos de interfaz

Ninguno detectado durante esta carga.
