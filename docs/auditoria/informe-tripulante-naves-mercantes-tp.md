# Informe de carga y auditoría — Tripulante de Naves Mercantes TP

## Resumen

| Año  | Preguntas | Transcritas | Corregidas vs. clave oficial  | Explicaciones | Fuente                           |
| ---- | --------- | ----------- | ----------------------------- | ------------- | -------------------------------- |
| 2017 | 60        | 60          | 1                             | 60            | PDF de texto                     |
| 2018 | 60        | 60          | 9                             | 60            | PDF de texto                     |
| 2019 | 60        | 60          | 1                             | 60            | PDF de texto                     |
| 2020 | 60        | 60          | 1 (misma de 2019, arrastrada) | 60            | PDF de texto                     |
| 2021 | 18        | 18          | 0                             | 18            | PDF escaneado, sin capa de texto |

**Total cargado: 258 preguntas, años 2017–2021.** No existen pruebas oficiales de esta
especialidad posteriores a 2021 en el material fuente disponible (solo se encontraron los PDF
`EMTP-TRIP_NAV(17)` a `(21)` y sus respectivas claves).

Modos: 242 `t` (texto), 16 `h` (con figura). No se registraron ítems `m:"i"` (opciones solo imagen).

Ejes definidos (7, según el Temario ECEP 2026 de la especialidad): `comunicaciones` (30),
`puente` (22), `maniobra` (26), `mantenimiento` (60), `seguridad` (46), `genericas` (33),
`ensenanza` (41).

## El examen 2021 tiene solo 18 preguntas, no 60

El cuadernillo oficial `EMTP-TRIP_NAV(21).pdf` (9 páginas) y su tabla de claves
`EMTP-TRIP_ NAV(21)_claves.pdf` terminan ambos en el ítem 18: se verificó visualmente que la
última página del cuadernillo contiene la pregunta 18 seguida de espacio en blanco (no hay
pregunta 19 en ninguna parte del archivo), y que la tabla de claves oficial tiene exactamente 18
filas. Este mismo patrón —examen 2021 reducido a 18 ítems— ya había sido detectado y documentado
de forma independiente en la auditoría de Mecánica de Aeronaves TP (ver
`informe-mecanica-de-aeronaves-tp.md`), lo que confirma que no se trata de un problema de
extracción sino de cómo fue publicado el instrumento oficial ese año. Seguiendo la regla de nunca
inventar datos, se cargaron únicamente los 18 ítems que existen en la fuente.

A diferencia de 2017–2020 (PDF con capa de texto, extraíble con `pdftotext`), el PDF de 2021 no
tiene capa de texto (`pdftotext` solo devuelve los 18 números de pregunta, sin contenido); se
transcribieron las 18 preguntas de forma visual, leyendo directamente las páginas rasterizadas a
200 dpi.

### Las 18 preguntas de 2021 son una reutilización exacta de preguntas ya auditadas

Al comparar el contenido transcrito visualmente de las 18 preguntas de 2021 contra el banco ya
cargado, se encontró que las 18 son duplicados textuales exactos (enunciado y las 4 alternativas,
palabra por palabra) de preguntas ya presentes en el banco de 2020 (algunas de las cuales a su vez
ya eran duplicados de 2019 o 2017). Las 18 respuestas de la clave oficial 2021 coinciden, letra por
letra, con las respuestas ya auditadas de sus contrapartes:

| Pregunta 2021  | Clave oficial 2021 | Duplicado de | `c` ya auditado |
| -------------- | ------------------ | ------------ | --------------- |
| 1              | C                  | ttn-2020-17  | C               |
| 2              | A                  | ttn-2020-18  | A               |
| 3              | C                  | ttn-2020-43  | C               |
| 4              | D                  | ttn-2020-46  | D               |
| 5              | A                  | ttn-2020-47  | A               |
| 6              | D                  | ttn-2020-48  | D               |
| 7              | A                  | ttn-2020-49  | A               |
| 8              | C                  | ttn-2020-50  | C               |
| 9 (con figura) | B                  | ttn-2020-51  | B               |
| 10             | C                  | ttn-2020-52  | C               |
| 11             | D                  | ttn-2020-53  | D               |
| 12             | A                  | ttn-2020-54  | A               |
| 13             | D                  | ttn-2020-55  | D               |
| 14             | A                  | ttn-2020-56  | A               |
| 15             | B                  | ttn-2020-57  | B               |
| 16             | B                  | ttn-2020-58  | B               |
| 17             | B                  | ttn-2020-59  | B               |
| 18             | D                  | ttn-2020-60  | D               |

Dado que el contenido es idéntico y las claves ya habían sido auditadas en años anteriores (ninguna
de estas 18 preguntas de origen tenía corrección vigente), se reutilizaron sus explicaciones ya
redactadas en vez de escribir 18 explicaciones nuevas desde cero, actualizando únicamente el `id`,
el año y las rutas de imagen. Las imágenes sí son nuevas: se recortaron directamente desde las
páginas del cuadernillo de 2021 (incluida la figura de la pregunta 9, una señalética de "vía sin
salida"/prohibido salir por esa puerta, igual en contenido a la de `ttn-2020-51` pero recortada de
su propia página). No se encontró ninguna discrepancia entre el razonamiento técnico ya validado en
años anteriores y la clave oficial de 2021: **0 correcciones nuevas en 2021**.

## Auditoría de la clave oficial (2017–2020)

Cada pregunta se revisó de forma independiente contra conocimiento técnico/normativo marítimo
(RIPEAM/COLREG, Código STCW, Código IMDG, primeros auxilios, soldadura) antes de comparar con la
clave oficial. Se corrigieron 11 preguntas en total (10 hallazgos distintos, ya que la corrección
de 2019 se arrastra sin cambios a su duplicado de 2020):

- **2017-24**: corregida de D a A (evidencia revisada).
- **2018-05**: corregida a B — el canal internacionalmente reservado para Llamada Selectiva Digital
  (DSC) de socorro, urgencia y seguridad en VHF es el canal 70.
- **2018-09**: corregida — el Código STCW establece expresamente que el oficial de guardia debe
  llamar al capitán ante visibilidad reducida, canales angostos o zonas de tránsito intenso.
- **2018-11**: corregida — según la Regla 14 del RIPEAM/COLREG (situación de vuelta encontrada),
  ambas naves deben caer a estribor para pasarse por sus bandas de babor.
- **2018-12**: corregida a B — SWL significa Safe Working Load (carga de trabajo seguro).
- **2018-19**: corregida — 32 psi equivalen a aproximadamente 220 kPa; el Newton no es una unidad
  de presión sino de fuerza.
- **2018-26**: corregida — solo la llave dinamométrica permite medir y aplicar el torque de apriete
  especificado por el fabricante.
- **2018-35**: corregida — según el Código IMDG, la Clase 6 corresponde a sustancias tóxicas e
  infecciosas (venenos), mientras que la Clase 7 corresponde a materiales radiactivos.
- **2018-44**: corregida — un lesionado con posible compromiso de columna nunca debe trasladarse
  por una sola persona.
- **2018-47**: corregida — el símbolo mostrado es el trébol de riesgo biológico (biohazard).
- **2019-04 / 2020-04** (mismo hallazgo, pregunta repetida entre años): corregida de C a A — el
  hidrógeno no se emplea como gas de protección en soldadura TIG de níquel, pues este metal es
  altamente susceptible a la fragilización por hidrógeno; los gases de protección TIG son gases
  nobles (argón y helio), siendo el helio el de mejor desempeño para aleaciones de alta
  conductividad térmica como el níquel. Verificado contra fuentes técnicas (Fronius, literatura
  de fragilización por hidrógeno en níquel) antes de corregir.

Todas las correcciones quedaron documentadas en el campo `obs` de la pregunta (visible para el
estudiante, con el formato "DeProfe cambió esta respuesta: ...") y reflejadas en la explicación
correspondiente. En los casos dudosos donde la evidencia no fue suficientemente sólida para
corregir (por ejemplo, preguntas sobre mantenimiento preventivo de acoplamientos por fricción
versus bitas, o sobre a quién corresponde administrativamente el salvataje a bordo), se dejó la
clave oficial sin cambios y se redactó la explicación justificando esa alternativa como la más
plausible, en vez de corregir sin evidencia sólida.

## Explicaciones

Se redactaron o reutilizaron 258 explicaciones pedagógicas (una por pregunta, cobertura completa):
60 para 2017, 60 para 2018, 60 para 2019, 60 para 2020 (de las cuales 47 son reutilización
verbatim de contenido idéntico de 2019, con solo 13 preguntas nuevas de la sección genérica/
pedagógica) y 18 para 2021 (las 18 reutilizadas de sus duplicados de 2020, sin preguntas nuevas).
Todas pasan la validación automática del formato (`revisar()` en `explicaciones.test.ts`): letra
marcada como correcta coincide con `c` del banco, presencia de las secciones obligatorias, y
presencia del párrafo "DeProfe cambió esta respuesta" en las 2 preguntas corregidas que quedaron
vigentes en el banco actual (`ttn-2017-24` y `ttn-2018-05/09/11/12/19/26/35/44/47`, más
`ttn-2019-04`/`ttn-2020-04`).

## Verificación técnica

- `npx tsc --noEmit`: sin errores.
- `npx vitest run`: 568 pruebas, todas en verde (18 archivos de test), incluida la cobertura
  completa de explicaciones (0 preguntas sin explicación) y la existencia de las 274 rutas de
  imagen (`img`/`ie`) referenciadas en el banco bajo
  `public/ecep/eb-tripulante-naves-mercantes-tp/`.
- Scripts de Python usados para construir y validar cada año (`build_ttn_2019.py`,
  `build_ttn_2020.py`, `build_ttn_2021.py`) incluyen un cruce automático contra la clave oficial
  transcrita de cada PDF de claves; no quedó ningún `mismatch` pendiente en ninguno de los tres.

## Registro de la especialidad

- `src/data/ecep/ebs/registro.ts`: `avisoPruebas` actualizado para indicar que están cargadas y
  auditadas todas las pruebas disponibles (2017 a 2021), que la de 2021 tiene solo 18 preguntas
  por cómo fue publicada oficialmente, y que no hay pruebas de años posteriores.
- `src/data/specialties.ts`: `resumen` actualizado a `{ preguntas: 258, desde: 2017, hasta: 2021,
ejes: 7 }`.
- `src/data/catalog.test.ts`: el caso especial de `"ttn"` se movió de la rama de "carga
  progresiva" (que apuntaba a 2020) a la misma rama que Mecánica de Aeronaves TP (`"mae"`), que
  fija el último año en 2021 porque ambas especialidades no tienen pruebas oficiales posteriores.

## Hallazgos de interfaz

Ninguno detectado durante esta carga.
