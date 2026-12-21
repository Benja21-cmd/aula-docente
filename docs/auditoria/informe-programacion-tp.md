# Informe: completar carga de Programación TP (2018-2024)

## Resumen

Esta especialidad ya tenía cargada y auditada la prueba 2017 (60 preguntas, con explicaciones). Se
agregaron los años 2018 a 2024, usando los mismos PDF oficiales (prueba y planilla de claves)
entregados por el cliente. **La prueba 2017 y sus explicaciones no se modificaron**: solo se
agregaron preguntas nuevas al banco.

| Año  | Preguntas cargadas | Observación                                                          |
| ---- | ------------------ | -------------------------------------------------------------------- |
| 2017 | 60                 | Ya estaba cargada y auditada (sin cambios).                          |
| 2018 | 57 (de 60)         | 3 preguntas sin texto ni imagen utilizable, excluidas.               |
| 2019 | 60                 |                                                                      |
| 2020 | 60                 |                                                                      |
| 2021 | 28 (de 60)         | **Muy incompleta**: 32 preguntas no se pudieron extraer (ver abajo). |
| 2022 | 42                 | 42 preguntas oficiales, no 60.                                       |
| 2023 | 42                 | 42 preguntas oficiales, no 60.                                       |
| 2024 | 60                 |                                                                      |

Total: 409 preguntas. Las claves oficiales se mantienen tal cual figuran en la planilla/PDF del
Ministerio; no se cambió ninguna.

## Cómo se cargó

- Las pruebas de 2017 a 2020 vienen con planilla de claves sin texto extraíble (PDF escaneado sin
  capa de texto); se transcribieron a mano, página por página, leyendo la tabla renderizada como
  imagen. Las de 2021 a 2023 sí traen capa de texto. La de 2024 viene en Excel.
- El nombre de archivo de la planilla de claves 2020 no coincide con el de su prueba (`50.EMTP-PROGR(20)_claves.pdf`
  con el prefijo "50." pero la prueba sin él); se usó igual, verificando que su contenido corresponda
  a la prueba de ese año.
- La prueba 2023 tenía el mismo desfase de indentación en la numeración visto en otras especialidades
  de esta tanda; se confirmó contra la planilla de claves que tiene 42 preguntas oficiales, no 60.
- **Año 2021 muy incompleto**: la herramienta de extracción no logró ubicar el límite de 32 de las 60
  preguntas (de la 3 a la 33, y la 42), ni como texto ni como recorte de imagen utilizable. Se intentó
  ajustar los parámetros de extracción sin éxito. Esas 32 preguntas no se cargaron (no hay nada que
  mostrar: ni enunciado ni imagen). Quedan **pendientes de cargar manualmente** si se requiere
  completar ese año.
- 3 preguntas de 2018 (`tpr-2018-16`, `tpr-2018-17`, `tpr-2018-18`) tampoco se pudieron cargar por la
  misma razón y se excluyeron.
- Se corrigió además un error de la herramienta que hacía fallar toda la extracción de un año cuando
  una sola pregunta generaba un recorte de imagen fuera de rango (altura mayor al límite del formato
  WebP); ahora esa pregunta puntual queda marcada como pendiente en vez de detener todo el año.

## Ítems pendientes de transcripción manual

53 preguntas (de las 444 originalmente extraídas, antes de excluir las sin imagen) quedaron en modo
imagen completa (`m: "i"`), sin `s`/`o` en texto, por el mismo problema de alternativas en dos columnas
visto en otras especialidades. Además, 37 preguntas que sí quedaron en modo texto tienen alternativas
que probablemente se mezclaron con una tabla o figura del enunciado; quedan marcadas en `obs` para
revisión manual. Se detectaron y corrigieron 4 preguntas con el enunciado vacío (pasadas a modo
imagen completa).

## Clasificación de ejes (`a`)

Las preguntas de 2017 mantienen el eje que ya tenían asignado (no se tocaron). Las preguntas nuevas
(2018-2024) se clasificaron con un clasificador automático por palabras clave, usando los mismos 6
ejes ya definidos para la especialidad (algoritmos y POO, bases de datos y aplicaciones web, equipos
informáticos y sistema operativo, asistencia técnica computacional, competencias genéricas,
enseñanza-aprendizaje). Es una primera pasada: una parte importante de las preguntas nuevas (sobre
todo las de modo imagen o con enunciados muy breves que hacen referencia a "la imagen anterior" o "el
código anterior" sin texto propio) quedaron con el eje por defecto, marcadas en `obs`. Falta una
auditoría pregunta por pregunta de esta clasificación.

## Limitaciones y pendientes

- **Año 2021 incompleto** (28 de 60 preguntas): es la limitación más importante de esta carga.
- **3 preguntas de 2018 excluidas** por falta de texto e imagen utilizable.
- **Explicaciones**: solo cubren la prueba 2017. Las de 2018-2024 se agregarán en una próxima carga.

## Explicaciones en formato completo (dic. 2026)

Se reescribieron las explicaciones de 2017 a 2024 (2021: 28 preguntas; 2022 y 2023: 42) al formato completo: análisis del problema, conceptos, razonamiento paso a paso, análisis de cada alternativa, error frecuente, ejemplo, pregunta de práctica, dictamen y regla para recordar. Se siguió siempre la clave del banco. Las preguntas repetidas entre años (2018 a 2021 repiten muchas de 2017 a 2020; 2023 repite 2022) comparten el mismo razonamiento, siempre que la clave sea la misma. Donde la clave del banco fue cambiada por DeProfe respecto de la planilla oficial, la explicación lo indica y la marca "para revisión". En las preguntas de imagen se explicó solo lo visible en la imagen y las alternativas se rotularon con su contenido visible.

| Año | Preguntas | Marcadas para revisión | De ellas, clave cambiada por DeProfe | Con matiz |
| --- | --- | --- | --- | --- |
| 2017 | 60 | 5 | 1 | 15 |
| 2018 | 60 | 4 | 3 | 11 |
| 2019 | 60 | 5 | 4 | 15 |
| 2020 | 60 | 1 | 0 | 31 |
| 2021 | 28 | 1 | 0 | 19 |
| 2022 | 42 | 4 | 0 | 10 |
| 2023 | 42 | 4 | 0 | 10 |
| 2024 | 60 | 3 | 1 | 20 |

Las alternativas con matiz señalan que la clave oficial se siguió sin poder confirmarla con la fuente; conviene revisarlas antes de usarlas como referencia técnica. Las marcadas para revisión en 2022 y 2024 incluyen, entre otras, 2022-19 (depurador), 2022-40 (reporte Lansweeper), 2024-17 (lista enlazada) y 2024-60 (software de atención remota).
