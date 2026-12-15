# Auditoría de DeProfe!: contexto y reglas

Este documento lo lee primero quien audite el banco o escriba explicaciones. Los dos prompts de trabajo
están en `prompt-auditoria.md` y `prompt-explicaciones.md`.

## Qué es DeProfe!

Plataforma para preparar la ECEP (Evaluación de Conocimientos Específicos y Pedagógicos) de docentes
chilenos. Cada especialidad tiene un banco de preguntas reales de pruebas anteriores (2017 a 2024), con
la clave oficial del Ministerio. El cliente es Víctor y el responsable técnico es Benjamin Jara. El sitio
se publica solo en GitHub Pages cada vez que se sube un cambio a `main`.

Stack: TanStack Start, React 19, TypeScript estricto, Vite, Tailwind 4, Vitest.

## Dónde está cada cosa

- Banco de una especialidad de `ebs`: `src/data/ecep/ebs/<slug>/banco.json`
- Imágenes de cada pregunta: `public/ecep/eb-<slug>/q/AAAA-NN.webp`. Figuras recortadas: `.../f/`.
- Explicaciones de una especialidad de `ebs`: `src/data/ecep/ebs/<slug>/explicaciones/AAAA.json`
- Registro de especialidades (id, slug, prefijo, si tiene explicaciones): `src/data/ecep/ebs/registro.ts`
- Ejes (áreas) de cada especialidad: `src/data/ecep/ebs/areas.ts`
- Formato de explicaciones: `docs/explicaciones.md` (léelo completo antes de escribir una)
- Especialidades anteriores, con carpetas propias: Logística `src/data/ecep/banco.json`, RR.HH. `rh/`,
  Lengua y Literatura Media `lyl/`, Matemática Media `mat/`, Generalista Básica `eb/`

## Cómo es una pregunta en `banco.json`

| Campo       | Qué es                                                                                    |
| ----------- | ----------------------------------------------------------------------------------------- |
| `id`        | `<prefijo>-<año>-<nn>`, por ejemplo `epp-2023-11`. No se cambia nunca.                    |
| `y`, `n`    | Año de la prueba y número de pregunta en esa prueba.                                      |
| `a`         | Eje temático (uno de los de `areas.ts`).                                                  |
| `m`         | `t` = enunciado y alternativas en texto. `h` = texto más figura. `i` = todo en imagen.    |
| `c`         | Índice de la alternativa correcta, de 0 (A) a 3 (D), según la planilla oficial.           |
| `img`       | Imagen completa de la pregunta, tal como salió en la prueba. Es la fuente de verdad.      |
| `s`, `o`    | Enunciado y las 4 alternativas transcritas (solo modos `t` y `h`).                        |
| `pre`, `ie` | Texto previo y figura del enunciado (modo `h`).                                           |
| `v`         | Estado de verificación: `ok`, `libro`, `corregida`, `discrepa`, `sin_libro`, `sin_letra`. |
| `obs`       | Nota que ve el estudiante cuando hay algo especial en la pregunta.                        |
| `x`         | `1` = excluida del puntaje (nunca cuenta en ensayos, práctica ni resultados).             |
| `g`, `rep`  | Grupo de preguntas idénticas repetidas entre años y lista de esos años.                   |
| `au`        | Audios de comprensión auditiva.                                                           |

Las transcripciones (`s`, `o`, `pre`) salieron de OCR y reparaciones automáticas, así que pueden tener
errores. La imagen `img` es lo que de verdad salió en la prueba.

**Formato dentro de `s`, `o` y `pre`:** un salto de línea (`\n`) se muestra como salto de línea. Las viñetas
se escriben con `•`. Las palabras que la prueba original subraya (por ejemplo «más adecuada», «directamente»,
«principalmente») se escriben entre `<u>` y `</u>`: `¿Qué estrategia sería <u>más adecuada</u>?`. La pantalla
las dibuja subrayadas; no uses ninguna otra marca (ni `_`, ni `*`, ni HTML distinto de `<u>`).

## Reglas que no se negocian

1. **Nunca inventar.** No se agregan datos, cifras, normas ni citas que no estén en la pregunta o en una
   fuente que se pueda nombrar. Lo dudoso se anota y se pregunta, no se completa.
2. **La clave oficial manda.** No se cambia `c` por opinión propia. Si crees que la clave oficial está
   mal, déjala, anótalo en el informe con tu razonamiento y la evidencia, y decide Benjamin. La única
   excepción es corregir un error de transcripción de la clave frente a la planilla oficial, que
   Benjamin debe entregarte.
3. **No se cambian los `id`.** El progreso de los usuarios está guardado con ellos.
4. **Sin atribución a IA.** Los commits van con autor `Benjamin Jara` (usa
   `git -c user.name="Benjamin Jara" -c user.email="<el del último commit>"`). Sin líneas
   `Co-Authored-By`, sin enlaces a Claude y sin menciones a IA en mensajes de commit ni en el repositorio.
5. **Español de Chile**, sin voseo, tono claro y sobrio. Nada de frases de relleno.
6. **No formatear en masa.** Prohibido `npx prettier --write src/data`. Formatea solo el archivo que
   editaste: `npx prettier --write <ruta del archivo>`.
7. **Sin comodines peligrosos.** Nada de `rm -rf` con comodines.
8. **No tocar la interfaz.** El trabajo es solo de datos (`src/data/**`, `public/ecep/**`) y de informes
   (`docs/auditoria/**`). Si ves un fallo de interfaz, anótalo en el informe.

## Cómo se trabaja sin pisarse con otros

Hay otro Claude trabajando en paralelo en la interfaz y en la carga de pruebas nuevas.

- Trabaja **una especialidad a la vez** y termínala antes de pasar a otra.
- Antes de cada `git push`: `git pull --rebase origin main`. Si hay conflicto en un `banco.json`, rehaz
  tus cambios sobre la versión nueva en vez de resolver a mano.
- Edita los bancos con un script que cambie solo las preguntas puntuales (por `id`), no reescribiendo
  el archivo entero a mano.
- Un commit por especialidad y por tipo de trabajo (por ejemplo «Párvulos: correcciones de
  transcripción» y por separado «Párvulos: explicaciones 2017»).
- Antes de subir: `npx tsc --noEmit` y `npx vitest run` deben pasar. Subir a `main` publica el sitio.
- Después de subir, comprueba que el despliegue termine bien: `gh run list --limit 1`. Si falla con
  «deployment_queued», es un error de GitHub, no tuyo: `gh run rerun <id>`.

## Especialidades (id de datos, banco y estado)

| Carpeta (slug)                 | Banco                                                       | Preguntas | Años                               | ¿Tiene explicaciones? |
| ------------------------------ | ----------------------------------------------------------- | --------- | ---------------------------------- | --------------------- |
| logistica-tp                   | src/data/ecep/banco.json                                    | 402       | 2017–2024                          | sí                    |
| rrhh-tp                        | src/data/ecep/rh/banco.json                                 | 338       | 2018–2024                          | sí                    |
| lengua-literatura-media        | src/data/ecep/lyl/banco.json                                | 389       | 2017–2024                          | sí                    |
| matematica-media               | src/data/ecep/mat/banco.json                                | 392       | 2017–2024                          | sí                    |
| generalista-basica             | src/data/ecep/eb/banco.json                                 | 336       | 2017–2024                          | sí                    |
| electricidad-tp                | src/data/ecep/ebs/electricidad-tp/banco.json                | 402       | 2017–2024                          | sí                    |
| refrigeracion-climatizacion-tp | src/data/ecep/ebs/refrigeracion-climatizacion-tp/banco.json | 359       | 2017–2024                          | sí                    |
| metalurgia-extractiva-tp       | src/data/ecep/ebs/metalurgia-extractiva-tp/banco.json       | 398       | 2017–2024                          | sí                    |
| atencion-enfermeria-tp         | src/data/ecep/ebs/atencion-enfermeria-tp/banco.json         | 443       | 2017–2024                          | no                    |
| asistencia-geologia-tp         | src/data/ecep/ebs/asistencia-geologia-tp/banco.json         | 441       | 2017–2024                          | no                    |
| agropecuaria-pecuaria-tp       | src/data/ecep/ebs/agropecuaria-pecuaria-tp/banco.json       | 384       | 2017–2023                          | no                    |
| agropecuaria-vitivinicola-tp   | src/data/ecep/ebs/agropecuaria-vitivinicola-tp/banco.json   | 444       | 2017–2024                          | no                    |
| acuicultura-tp                 | src/data/ecep/ebs/acuicultura-tp/banco.json                 | 444       | 2017–2024                          | no                    |
| agropecuaria-agricultura-tp    | src/data/ecep/ebs/agropecuaria-agricultura-tp/banco.json    | 444       | 2017–2024                          | no                    |
| mecanica-industrial-tp         | src/data/ecep/ebs/mecanica-industrial-tp/banco.json         | 300       | 2017–2024                          | sí                    |
| mecanica-de-aeronaves-tp       | src/data/ecep/ebs/mecanica-de-aeronaves-tp/banco.json       | 258       | 2017–2021                          | sí                    |
| mecanica-automotiz-tp          | src/data/ecep/ebs/mecanica-automotiz-tp/banco.json          | 444       | 2017–2024                          | sí                    |
| instalaciones-sanitarias-tp    | src/data/ecep/ebs/instalaciones-sanitarias-tp/banco.json    | 388       | 2017–2024                          | sí                    |
| grafica-tp                     | src/data/ecep/ebs/grafica-tp/banco.json                     | 444       | 2017–2024                          | sí                    |
| gastronomia-tp                 | src/data/ecep/ebs/gastronomia-tp/banco.json                 | 444       | 2017–2024                          | sí                    |
| forestal-tp                    | src/data/ecep/ebs/forestal-tp/banco.json                    | 444       | 2017–2024                          | sí                    |
| explotacion-minera-tp          | src/data/ecep/ebs/explotacion-minera-tp/banco.json          | 402       | 2017–2024                          | sí                    |
| alimentos-tp                   | src/data/ecep/ebs/alimentos-tp/banco.json                   | 388       | 2017–2024                          | sí                    |
| electronica-tp                 | src/data/ecep/ebs/electronica-tp/banco.json                 | 402       | 2017–2024                          | sí                    |
| parvularia                     | src/data/ecep/ebs/parvularia/banco.json                     | 452       | 2017–2024                          | no                    |
| lenguaje                       | src/data/ecep/ebs/lenguaje/banco.json                       | 389       | 2017–2024                          | no                    |
| matematica                     | src/data/ecep/ebs/matematica/banco.json                     | 392       | 2017–2024                          | no                    |
| ciencias                       | src/data/ecep/ebs/ciencias/banco.json                       | 389       | 2017–2024                          | no                    |
| historia                       | src/data/ecep/ebs/historia/banco.json                       | 394       | 2017–2024                          | sí                    |
| edfisica                       | src/data/ecep/ebs/edfisica/banco.json                       | 395       | 2017–2024                          | sí                    |
| artes                          | src/data/ecep/ebs/artes/banco.json                          | 414       | 2017–2024                          | sí                    |
| ingles                         | src/data/ecep/ebs/ingles/banco.json                         | 354       | 2017–2024                          | sí                    |
| musica                         | src/data/ecep/ebs/musica/banco.json                         | 414       | 2017–2024                          | sí                    |
| tecnologia                     | src/data/ecep/ebs/tecnologia/banco.json                     | 294       | 2017–2024                          | sí                    |
| religion-catolica              | src/data/ecep/ebs/religion-catolica/banco.json              | 414       | 2017–2024                          | sí                    |
| religion-evangelica            | src/data/ecep/ebs/religion-evangelica/banco.json            | 414       | 2017–2024                          | sí                    |
| frances                        | src/data/ecep/ebs/frances/banco.json                        | 60        | 2024                               | no                    |
| artes-visuales-media           | src/data/ecep/ebs/artes-visuales-media/banco.json           | 414       | 2017–2024                          | no                    |
| biologia-media                 | src/data/ecep/ebs/biologia-media/banco.json                 | 388       | 2017–2024                          | no                    |
| fisica-media                   | src/data/ecep/ebs/fisica-media/banco.json                   | 414       | 2017–2024                          | no                    |
| quimica-media                  | src/data/ecep/ebs/quimica-media/banco.json                  | 414       | 2017–2024                          | no                    |
| filosofia-media                | src/data/ecep/ebs/filosofia-media/banco.json                | 414       | 2017–2024                          | no                    |
| historia-media                 | src/data/ecep/ebs/historia-media/banco.json                 | 390       | 2017–2024                          | no                    |
| ingles-media                   | src/data/ecep/ebs/ingles-media/banco.json                   | 354       | 2017–2024                          | no                    |
| musica-media                   | src/data/ecep/ebs/musica-media/banco.json                   | 414       | 2017–2024                          | no                    |
| edfisica-media                 | src/data/ecep/ebs/edfisica-media/banco.json                 | 386       | 2017–2024                          | no                    |
| tecnologia-media               | src/data/ecep/ebs/tecnologia-media/banco.json               | 354       | 2017–2022                          | no                    |
| religion-catolica-media        | src/data/ecep/ebs/religion-catolica-media/banco.json        | 414       | 2017–2024                          | no                    |
| religion-evangelica-media      | src/data/ecep/ebs/religion-evangelica-media/banco.json      | 414       | 2017–2024                          | no                    |
| ciencia-ciudadania-media       | src/data/ecep/ebs/ciencia-ciudadania-media/banco.json       | 60        | 2024                               | no                    |
| educacion-ciudadana-media      | src/data/ecep/ebs/educacion-ciudadana-media/banco.json      | 60        | 2024                               | no                    |
| frances-media                  | src/data/ecep/ebs/frances-media/banco.json                  | 60        | 2024                               | no                    |
| dea-especial                   | src/data/ecep/ebs/dea-especial/banco.json                   | 401       | 2017–2024                          | no                    |
| tel-especial                   | src/data/ecep/ebs/tel-especial/banco.json                   | 398       | 2017–2024                          | no                    |
| tea-especial                   | src/data/ecep/ebs/tea-especial/banco.json                   | 294       | 2017–2024                          | no                    |
| discapacidad-intelectual       | src/data/ecep/ebs/discapacidad-intelectual/banco.json       | 392       | 2017–2024                          | no                    |
| discapacidad-auditiva          | src/data/ecep/ebs/discapacidad-auditiva/banco.json          | 294       | 2017–2024                          | no                    |
| discapacidad-visual            | src/data/ecep/ebs/discapacidad-visual/banco.json            | 294       | 2017–2024                          | no                    |
| discapacidad-multiple          | src/data/ecep/ebs/discapacidad-multiple/banco.json          | 120       | 2020–2024                          | no                    |
| programacion-tp                | src/data/ecep/ebs/programacion-tp/banco.json                | 409       | 2017–2024                          | parcial (solo 2017)   |
| vestuario-confeccion-textil-tp | src/data/ecep/ebs/vestuario-confeccion-textil-tp/banco.json | 444       | 2017–2024                          | parcial (solo 2017)   |
| servicios-turismo-tp           | src/data/ecep/ebs/servicios-turismo-tp/banco.json           | 444       | 2017–2024                          | parcial (solo 2017)   |
| metalurgia-extractiva-tp       | src/data/ecep/ebs/metalurgia-extractiva-tp/banco.json       | 398       | 2017–2024 (falta 2023)             | no                    |
| refrigeracion-climatizacion-tp | src/data/ecep/ebs/refrigeracion-climatizacion-tp/banco.json | 359       | 2017–2021, 2024 (falta 2022, 2023) | no                    |

Nota: las preguntas repetidas entre años comparten `g`, así que el número de preguntas distintas es menor
que el de la tabla. Cada pregunta cuenta una sola vez en la práctica general.
