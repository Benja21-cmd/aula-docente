# Auditoría forense de las especialidades TP (16-12-2026)

Revisión de los 36 bancos TP (`src/data/ecep/ebs/*-tp/banco.json`, 13.870 preguntas) contra el material oficial: lectura de todas las imágenes de pregunta con OCR, comparación del texto con los PDF originales de 2017 a 2020 y 2024 (los PDF de 2021 a 2023 son imágenes sin texto), y comparación de cada clave con las planillas oficiales (PDF 2017 a 2023 y planillas de Excel de 2024).

## Resultado de los chequeos

- Integridad: todas las preguntas con imagen tienen su archivo; ninguna imagen está ilegible; todas las claves son válidas; no hay identificadores repetidos.
- Texto contra imagen: de 13.870 preguntas, solo un grupo reducido tenía texto distinto de su imagen (el resto de las diferencias detectadas son descripciones de figuras escritas a mano o ruido del OCR).
- Texto contra PDF original: el texto coincide con el PDF salvo las preguntas corregidas más abajo.
- Claves contra la planilla oficial: coinciden, salvo las correcciones que se indican y los cambios ya registrados con la nota «DeProfe cambió esta respuesta».

## Correcciones hechas

1. **Gráfica 2020 y 2021, preguntas genéricas 46 a 60.** El texto y las alternativas se habían copiado de la prueba de 2019 y no correspondían a la imagen ni a la clave (por ejemplo, la 46 mostraba una pregunta sobre energía hidráulica y la imagen y la clave eran de energía geotérmica). Se rehizo el texto desde el PDF oficial de 2020 en 21 preguntas (la 51 pasó a imagen porque depende de una señalética). Las claves ya eran las oficiales. Se reemplazaron sus explicaciones, que correspondían a las preguntas equivocadas, por las de las mismas preguntas ya explicadas en otras especialidades. Se corrigieron los grupos de «Esta pregunta también apareció en…».
2. **Gastronomía 2017-04 y 2018-59.** Alternativas desplazadas por la extracción (la 04 mostraba cuatro líneas de otra pregunta como alternativas; la 59 tenía la alternativa A pegada al enunciado). Se corrigieron desde el PDF y se rehízo la explicación de 2017-04.
3. **Montaje Industrial y Química Industrial 2018, y Montaje 2020 y 2021 (genéricas 59 y 60).** Doce claves no coincidían con la planilla oficial y no tenían nota. Se llevaron a la clave oficial (tmo-2018-40, 52, 55 y 58; tmo-2020-59 y 60; tmo-2021-59 y 60; tqi-2018-39, 48 y 52) y se actualizaron sus explicaciones.
4. **Símbolo de riesgo biológico, 2018-47 (Atención de Enfermería, Montaje Industrial y Química Industrial).** La planilla oficial indica «radiactivos», pero el símbolo mostrado es el de riesgo biológico. Se mantuvo «Residuos biológicos infecciosos» y se dejó la nota «DeProfe cambió esta respuesta».

## Pendientes y observaciones

- **Pecuaria (agpe).** Unas 11 preguntas (2021-22, 2021-33, 2022-14, 2022-33, 2022-37, 2022-38, 2023-27, 28, 31, 34 y 40) tienen texto de temas vitivinícolas que no coincide con su imagen. Faltan 52 explicaciones. Falta la clave de 2024.
- **Imágenes recortadas.** Las imágenes de 2021 de Pecuaria y Vitivinícola son en gran parte fragmentos. Las imágenes de gráfica-2020-52 y 2020-58, de telecomunicaciones-2019-44, y las de agpe-2021-25, 28, 34, 37 y 45, agpe-2023-40, acui-2021-21, tcm-2017-02 y tsh-2022-06 y 2023-06 son muy bajas o cortan la alternativa D. En las preguntas de texto la imagen no se muestra; en las preguntas que dependen de la imagen conviene recortarla de nuevo desde el PDF original.
- **Metalurgia Extractiva 2019.** El material trae dos PDF de 2019 con contenido distinto en las preguntas 54 a 60; el banco coincide con uno de ellos. Conviene confirmar cuál es el oficial.
- **Alternativas idénticas en la prueba oficial:** tel-2024-56 y mei-2019-23 (se mantiene la clave oficial).
- **Grupos de preguntas repetidas.** Se revisaron las 3.397 preguntas agrupadas; solo Gráfica tenía agrupaciones erróneas (corregidas).
- Los PDF de 2021 a 2023 son imágenes sin texto, por lo que su texto solo pudo verificarse contra la imagen (OCR), no contra un texto fuente.
