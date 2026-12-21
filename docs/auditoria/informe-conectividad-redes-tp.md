# Informe: carga inicial de Conectividad y Redes TP

Carga inicial del banco de la especialidad **Conectividad y Redes TP** (slug `conectividad-redes-tp`,
prefijo `tcr`), a partir de los PDF oficiales en `conectividad-redes-tp/` (pruebas 2017-2022 y 2024,
y sus claves; no existe prueba 2023 para esta especialidad). No existía banco previo.

## Resumen

| Años cargados                | Preguntas | Ejes | Explicaciones | Pendientes          |
| ----------------------------- | --------- | ---- | -------------- | -------------------- |
| 2017, 2018, 2019, 2020, 2024   | 300       | 6    | no (pendiente) | 2021 y 2022 (ver abajo) |

## Método

Mismo método que en la carga de Atención de Párvulos TP (ver `informe-atencion-parvulos-tp.md`):
texto vectorial extraído con `pdfminer`, tarjetas detectadas por sus curvas vectoriales y recortadas
a 150 dpi, figuras recortadas aparte, claves tomadas literalmente de los PDF/planilla `_claves`, y
ejes definidos desde `Temario ECEP 2026.pdf` de la especialidad (Instalación de redes, Manejo de
información y datos informáticos, Mantenimiento de redes, Respaldo de informaciones, Competencias
genéricas, Enseñanza-aprendizaje y currículum EMTP), con clasificación automática por palabras clave.

**Caso especial 2018.** En las preguntas 29/30 y 36/37, el PDF no trae el número de la segunda
pregunta de cada par como texto (aunque sí se ve impreso en la imagen): quedaron fusionadas por el
extractor automático en una sola pregunta. Se separaron a mano, incluida la imagen de cada una
(`public/ecep/eb-conectividad-redes-tp/q/2018-30.webp` y `2018-37.webp`, con sus figuras en `.../f/`).

## Dudas de clave

- **tcr-2018-27 / tcr-2019-27** (pregunta sobre la configuración correcta de Outlook para un correo
  corporativo): la planilla oficial de 2018 y 2019 marca la alternativa B ("configurar puertos IMAP
  y probar la configuración"), pero la de 2017 marca la D ("configurar puertos IMAP y SMTP y cifrar
  datos, probar la configuración"). La opción B solo configura el protocolo de entrada (IMAP) y
  omite el de salida (SMTP), indispensable para enviar correo; la D es la única alternativa completa.
  Se corrigió la clave de 2018 y 2019 a D y se agregó la nota correspondiente en `obs` de esas dos
  preguntas, dejando además este razonamiento documentado aquí.

## Pendientes

- **Nota posterior:** 2021 (47 preguntas) y 2022 (42) ya están cargadas en el banco. Texto original de la carga inicial: **2021 y 2022 no se cargaron**, por el mismo motivo que 2022/2023 de Atención de Párvulos: cada
  pregunta está incrustada como una imagen completa en vez de dibujarse con texto + vector, y el
  conteo automático no cuadra de forma confiable con las 60 de la clave. Quedan con sus PDF, claves y
  rasters preparados en `/home/claude/work/educacion_tp/por_especialidad/conectividad-redes-tp/`.
- **No existe prueba 2023** de esta especialidad (no había PDF en la carpeta de origen).
- **Ejes (`a`)** son una primera pasada automática por palabras clave contra el temario oficial:
  recomendable auditarlos, en particular el eje "Instalación" que concentró casi la mitad de las
  preguntas (142 de 300).
- **Explicaciones**: no se escribieron en la carga inicial; hoy cubren todas las pruebas cargadas, en formato completo (ver «Explicaciones en formato completo (dic. 2026)»).
- Igual que en Atención de Párvulos, no se hizo una auditoría de clave pregunta por pregunta más allá
  de la revisada arriba; queda pendiente.

## Hallazgos de interfaz

Ninguno: no se tocó código de interfaz.

## Archivos

- Banco: `src/data/ecep/ebs/conectividad-redes-tp/banco.json` (300 preguntas)
- Imágenes: `public/ecep/eb-conectividad-redes-tp/q/` (300) y `.../f/` (52)
- Registro: `src/data/ecep/ebs/registro.ts`, `src/data/ecep/ebs/areas.ts`,
  `src/data/specialties.ts`, `src/data/niveles.ts`

## Explicaciones en formato completo (dic. 2026)

Se escribieron en formato paso a paso las explicaciones de las pruebas 2017 a 2022 y 2024 (389 preguntas). Se siguió la clave oficial; cuando no se pudo verificar un dato, la explicación lo indica como «concordante con matiz» o «marcada para revisión». Las preguntas repetidas entre años (idénticas o casi idénticas) y las transversales (generales de enseñanza y respaldo) comparten explicación. Las preguntas con clave cambiada por DeProfe respecto de la planilla oficial quedan señaladas en su explicación.

| Año | Preguntas | Marcadas para revisión | Clave cambiada por DeProfe | Concordantes con matiz |
|---|---|---|---|---|
| 2017 | 60 | 5 | 1 | 45 |
| 2018 | 60 | 2 | 5 | 45 |
| 2019 | 60 | 2 | 5 | 48 |
| 2020 | 60 | 2 | 0 | 55 |
| 2021 | 47 | 1 | 0 | 40 |
| 2022 | 42 | 1 | 0 | 41 |
| 2024 | 60 | 0 | 0 | 60 |

Las preguntas «marcadas para revisión» y las de «clave cambiada por DeProfe» conviene confirmarlas con la fuente oficial antes de darlas por definitivas. En la pregunta de las cinco LAN con red 172.16.0.0/22 (2020-22, 2021-19 y 2022-26) la alternativa A también cubre las cinco subredes necesarias, y la clave elige B por ser el rango completo; está marcada para revisión.
