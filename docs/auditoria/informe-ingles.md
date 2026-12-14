# Auditoría — Inglés Educación Básica

Banco: `src/data/ecep/ebs/ingles/banco.json` · 354 preguntas · años 2017, 2018, 2019, 2020, 2021, 2024.

## Resumen

| Ítem | Resultado |
|---|---|
| Preguntas totales | 354 |
| Modo `t` (antes de auditar) | 213 |
| Modo `h` (antes de auditar) | 97 |
| Modo `i` (antes de auditar) | 44 |
| Modo `i` después de auditar | 0 |
| Imágenes/audios faltantes | 0 |
| Correcciones de modo (`i`→`t`) | 44 |
| Preguntas enlazadas como duplicado (`g`) | 42 |
| Dudas de clave (`c`) | 1 |
| Cobertura de verificación visual (texto vs. imagen) | 2017 y 2018 completos (116/116); 44/44 preguntas modo `i` de todo el banco; ~35 preguntas modo `h` de 2019–2020. El resto (2019–2020 modo `t`, y la mayor parte de 2021/2024) se verificó por detección automática de duplicados exactos y aproximados sobre el texto almacenado, no por inspección visual pregunta a pregunta |

## Correcciones aplicadas

### 1. Modo `i` → `t` (44 preguntas)

Todas las preguntas del banco marcadas con `m:"i"` (solo imagen, sin `s`/`o`) correspondían en realidad a contenido puramente textual (oraciones para completar, verbos frasales, funciones gramaticales, escenarios docentes), sin ninguna figura, tabla o gráfico que justificara el modo imagen, según el criterio de `prompt-auditoria.md`. Se transcribió el enunciado y las opciones desde la imagen y se cambió el modo a `t`, que es el que corresponde a este tipo de contenido.

IDs corregidos: `ebi-2017-05, 35, 37, 38, 40, 41, 42, 43, 44`; `ebi-2018-36, 37, 38, 39, 40, 41, 42, 44, 58`; `ebi-2019-34, 35, 36, 37, 38, 39, 58`; `ebi-2020-11, 35, 36, 38, 39, 40, 42, 60`; `ebi-2021-35, 36, 38, 39, 40, 42`; `ebi-2024-11, 36, 39, 42, 57`.

### 2. Duplicados sin agrupar, enlazados vía `g` (42 preguntas → 20 grupos)

Se detectaron preguntas con texto y alternativas idénticas o casi idénticas entre años distintos que no compartían el campo `g`, por lo que aparecían como ítems distintos en vez de reconocerse como la misma pregunta reutilizada. Se las enlazó bajo un `g` común (en todos los casos, con clave `c` consistente entre sí):

| Grupo (`g`) | IDs enlazados |
|---|---|
| `ebi-r2017-25` | ebi-2017-25, ebi-2018-28 |
| `ebi-r2018-21` | ebi-2018-21, ebi-2019-20 |
| `ebi-r2020-09` | ebi-2019-05, ebi-2020-09, ebi-2021-09 |
| `ebi-r2019-22` | ebi-2019-22, ebi-2020-25 |
| `ebi-r2019-24` | ebi-2019-24, ebi-2020-24 |
| `ebi-r2019-27` | ebi-2019-27, ebi-2020-31 |
| `ebi-r2017-47` | ebi-2017-47, ebi-2018-56, ebi-2019-46 |
| `ebi-r2017-56` | ebi-2017-56, ebi-2018-57, ebi-2019-48 |
| `ebi-r2018-51` | ebi-2018-51, ebi-2019-41 |
| `ebi-r2019-16` | ebi-2019-16, ebi-2020-06 |
| `ebi-r2019-26` | ebi-2019-26, ebi-2020-32 |
| `ebi-r2020-02` | ebi-2020-02, ebi-2021-02 |
| `ebi-r2020-59` | ebi-2020-59, ebi-2021-59 |
| `ebi-r2018-53` | ebi-2018-53, ebi-2019-43 |
| `ebi-r2017-44` | ebi-2017-44, ebi-2018-44, ebi-2019-36 |
| `ebi-r2017-42` | ebi-2017-42, ebi-2020-42 |
| `ebi-r2017-05` | ebi-2017-05, ebi-2020-11 |
| `ebi-r2018-41` | ebi-2018-41, ebi-2019-35 |
| `ebi-r2017-37` | ebi-2017-37, ebi-2018-36 |
| `ebi-r2017-41` | ebi-2017-41, ebi-2018-37 |

Método: comparación exacta de `s`+`o` entre todas las preguntas no agrupadas, más comparación aproximada (`difflib`, umbral 0.8 tanto en enunciado como en opciones) para detectar reformulaciones menores entre años, además de una revisión visual manual de las preguntas en modo `i` (que no tenían `s` para comparar automáticamente).

## Dudas de clave

| ID 1 | ID 2 | Texto | Clave 1 | Clave 2 |
|---|---|---|---|---|
| `ebi-2018-58` | `ebi-2019-58` | "Mrs. Varela is preparing her lesson of the unit 'Countries, Cultures and Customs'... which option represents an activity consistent with the lesson goal?" | `c=3` ("Students answer a written survey...") | `c=2` ("Students role-play a situation created by them...") |

Ambas preguntas tienen enunciado y alternativas idénticos (transcripción verificada visualmente en ambas imágenes), pero la clave oficial almacenada difiere entre el banco de 2018 y el de 2019. No se enlazaron bajo un `g` común ni se modificó ninguna de las dos claves, según la regla de no tocar `c` sin instrucción expresa. Se requiere que Benjamin confirme cuál de las dos claves es la correcta (o si ambas lo son, por un cambio de criterio de corrección entre años) antes de unificarlas.

## Pendientes

- Verificación visual pregunta a pregunta de los años 2021 y 2024 en modo `t`/`h` (actualmente solo cubiertos por la detección automática de duplicados y, en el caso de los `i`, por revisión visual completa ya realizada).
- Verificación visual del resto de preguntas modo `t` de 2019 y 2020 (la detección automática de duplicados sí cubre el 100% del banco, pero no reemplaza una revisión visual de cada ítem contra su imagen original).
- Resolver la duda de clave de `ebi-2018-58` / `ebi-2019-58` indicada arriba.
- Redacción de explicaciones para las 354 preguntas (247 primarias tras agrupar duplicados), en curso como siguiente etapa de este mismo encargo.

## Hallazgos de interfaz

Ninguno detectado durante esta auditoría.
