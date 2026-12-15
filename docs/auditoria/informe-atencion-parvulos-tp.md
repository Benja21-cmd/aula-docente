# Informe: carga inicial de Atención de Párvulos TP

Carga inicial del banco de la especialidad **Atención de Párvulos TP** (slug `atencion-parvulos-tp`,
prefijo `tap`), a partir de los PDF oficiales en `atencion-parvulos-tp/` (pruebas 2017-2024 y sus
claves). No existía banco previo: este informe documenta cómo se construyó, no una auditoría de datos
preexistentes.

## Resumen

| Años cargados          | Preguntas | Ejes | Explicaciones | Pendientes                      |
| ----------------------- | --------- | ---- | -------------- | -------------------------------- |
| 2017, 2018, 2019, 2020, 2021, 2024 | 360       | 5    | no (pendiente) | 2022 y 2023 (ver abajo)          |

## Método

1. **Transcripción.** Para 2017, 2018, 2019, 2020 y 2024 los PDF traen texto vectorial real (LaTeX/
   dvips), extraído con `pdfminer` palabra por palabra y agrupado en líneas por posición. Los recuadros
   de cada pregunta (número, enunciado, alternativas) se detectaron por las curvas vectoriales que
   dibujan la tarjeta redondeada de cada pregunta en el PDF, y esa misma caja se usó para recortar la
   imagen completa de la pregunta (`public/ecep/eb-atencion-parvulos-tp/q/AAAA-NN.webp`) desde un
   raster a 150 dpi (`pdftoppm`). Las figuras incrustadas (fotos, dibujos de niños, tablas de íconos)
   se detectaron como objetos de imagen dentro de la caja de la pregunta y se recortaron aparte en
   `.../f/`.
2. **2021 no tiene texto extraíble** (el PDF está generado con una fuente sin tabla Unicode), aunque sí
   conserva los mismos recuadros vectoriales. Para ese año se usó el mismo recorte de tarjeta por
   pregunta, pero el texto se obtuvo con OCR (`tesseract`, español) sobre cada recorte. Dos preguntas
   (18 y 32) quedaron con alternativas mal reconocidas por el OCR (una de ellas con alternativas
   pictóricas) y se corrigieron a mano mirando la imagen real.
3. **Claves.** Se tomaron literalmente de los PDF/planilla `_claves` de cada año (nunca inventadas).
   No se encontraron discrepancias entre años para las preguntas repetidas (mismo `c` en todos los
   casos detectados).
4. **Preguntas repetidas (`g`/`rep`).** Se agruparon por coincidencia textual normalizada del
   enunciado entre años: 69 grupos (152 preguntas) comparten `g`.
5. **Ejes (`a`).** Se definieron los 5 dominios del `Temario ECEP 2026.pdf` de la especialidad
   (Fundamentos y experiencias educativas, Salud y bienestar, Cuidado y promoción de hábitos,
   Competencias genéricas, Enseñanza-aprendizaje y currículum EMTP) en
   `src/data/ecep/ebs/areas.ts`. La asignación de cada pregunta a un eje es **automática, por
   coincidencia de palabras clave** contra el temario oficial, con una preferencia leve (no excluyente)
   a que las últimas preguntas de cada prueba sean de los dos ejes genéricos. No es una clasificación
   verificada pregunta por pregunta: conviene una pasada de auditoría de `a` antes de confiar en las
   estadísticas por eje.
6. **Modo (`m`).** `h` cuando hay figura con texto, `i` cuando las 4 alternativas son imágenes (6
   preguntas: 2017-20/2018-19, 2019-20/2020-18, 2019-18, 2021-18). El resto, `t`.

## Pendientes

- **2022 y 2023 no se cargaron.** Sus PDF no tienen texto extraíble: cada pregunta está incrustada
  como una imagen completa (incluida la tarjeta) en vez de dibujarse con texto + vector. El recorte
  por pregunta funciona igual (se detectan por el tamaño de imagen), pero el conteo automático de
  preguntas no cuadra de forma confiable con las 60 de la clave: se detectaron casos de una misma
  pregunta partida en dos fragmentos de imagen (por ejemplo, páginas con 3 "tarjetas" en vez de 2) que
  desalinean la numeración secuencial frente a la clave oficial. Como la clave se aplica por posición
  y un desalineamiento silencioso sería peor que no cargar el año, se dejaron fuera. Quedan con sus
  PDF, claves y rasters ya preparados en `/home/claude/work/educacion_tp/por_especialidad/
  atencion-parvulos-tp/`; para cargarlos hace falta una revisión página por página (son ~30 páginas por
  año) que confirme el recuadro de cada pregunta antes de recortarla.
- **Subrayados (`<u>`).** Se detectaron automáticamente a partir de los trazos vectoriales del PDF para
  2017, 2018, 2019, 2020 y 2024 (no se encontró ninguno en la práctica en estos años). Para 2021, al
  venir por OCR, no hay detección de subrayado: si el enunciado original subraya alguna palabra ese
  año, no quedó marcada. Se detectó un caso a mano (2021-18, "más adecuado"), pero esa pregunta quedó
  en modo `i` (sin texto `s`/`o`), así que no afecta al banco.
- **Ejes (`a`)** son una primera pasada automática (ver Método, punto 5): recomendable auditarlos.
- **Explicaciones** no se escribieron en esta carga (`explicaciones: false` en `registro.ts`), igual
  que la mayoría de las especialidades TP sin explicaciones. Quedan pendientes.
- **Clave oficial**: se usó tal cual viene en los documentos de Benjamin; no se hizo una verificación
  de contenido pregunta por pregunta contra la clave (sí se revisó visualmente una muestra al armar el
  banco, sin discrepancias). Una auditoría de clave completa, como la de `prompt-auditoria.md`, queda
  pendiente.

## Hallazgos de interfaz

Ninguno: no se tocó código de interfaz, solo datos (`src/data/**`, `public/ecep/**`) y registro.

## Archivos

- Banco: `src/data/ecep/ebs/atencion-parvulos-tp/banco.json` (360 preguntas)
- Imágenes: `public/ecep/eb-atencion-parvulos-tp/q/` (360) y `.../f/` (26)
- Registro: `src/data/ecep/ebs/registro.ts`, `src/data/ecep/ebs/areas.ts`,
  `src/data/specialties.ts`, `src/data/niveles.ts`
