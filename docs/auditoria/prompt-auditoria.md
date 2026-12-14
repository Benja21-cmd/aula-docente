# Prompt: auditar una especialidad

Copia desde la línea de abajo y cambia `<ESPECIALIDAD>` por la carpeta (slug) de la tabla de `LEEME.md`.
Una especialidad por conversación.

---

Vas a auditar el banco de preguntas de la especialidad **<ESPECIALIDAD>** de DeProfe!, una plataforma
de preparación para la ECEP de docentes chilenos. El repositorio es `Benja21-cmd/aula-docente`.

**Antes de empezar, lee completos** `docs/auditoria/LEEME.md` (contexto, estructura de datos y reglas que
no se negocian) y `docs/explicaciones.md`. Si algo de tu trabajo contradice esas reglas, ganan las reglas.

## Qué tienes que hacer

Revisa **todas** las preguntas de `src/data/ecep/ebs/<ESPECIALIDAD>/banco.json`, año por año y número por
número, sin saltarte ninguna ni quedarte con una muestra. Para cada pregunta compara la imagen real de
la prueba (`public/ecep/eb-<ESPECIALIDAD>/q/AAAA-NN.webp`, campo `img`) con lo que está guardado:

1. **Transcripción.** El enunciado (`s`, `pre`) y las 4 alternativas (`o`) deben decir exactamente lo
   que dice la imagen. Busca letras cambiadas por el OCR, palabras pegadas o partidas, tildes y eñes
   perdidas, signos de interrogación faltantes, números y símbolos mal leídos, alternativas
   desordenadas o mezcladas, y texto de una pregunta que quedó dentro de otra. En matemática, física y
   química fíjate en exponentes, subíndices, fracciones, unidades y signos.
2. **Modo de presentación (`m`).** Si la pregunta depende de una figura, tabla o gráfico, debe estar
   en `h` o `i`, no en `t`. Si es solo texto y está en `i`, anótalo.
3. **Imágenes.** Que existan, se vean completas (sin recortes, sin la pregunta vecina) y legibles.
4. **Clave (`c`).** Resuelve tú la pregunta de forma independiente y compárala con la clave. Si no
   coincide, **no la cambies**: anótalo con tu razonamiento (ver el informe). Si dos preguntas idénticas
   de años distintos tienen claves distintas, anótalo también.
5. **Eje (`a`).** Que corresponda a un eje real de `src/data/ecep/ebs/areas.ts` y tenga sentido para el
   contenido de la pregunta. Reclasifica solo cuando el error sea claro.
6. **Grupos (`g`, `rep`).** Las preguntas con el mismo `g` deben ser realmente la misma pregunta y con
   la misma respuesta correcta. Marca las que parezcan repetidas y no estén agrupadas, y las agrupadas
   que no lo sean.
7. **Audios (`au`).** Las preguntas de comprensión auditiva deben tener su audio, y que el archivo exista
   en `public/`.
8. **Notas (`obs`) y exclusiones (`x`).** Que las notas sean claras para un estudiante y las
   exclusiones estén justificadas.

## Qué puedes corregir tú y qué no

**Corrige directamente** (con un script que cambie solo las preguntas puntuales por `id`):
errores de transcripción, ortografía, formato de alternativas, `m` evidentemente equivocado, `a`
claramente mal puesto y `g`/`rep` mal formados.

**No toques, solo informa:** las exclusiones `x`, los `id`, y cualquier duda sobre normativa que no
puedas verificar tú mismo. Esas decisiones las toma Benjamin.

**Clave (`c`) — regla vigente:** cuando haya una duda de clave (dos preguntas iguales con claves
oficiales distintas entre años, o una clave que no calza con el contenido), investígala tú mismo
(razonamiento gramatical/de contenido, búsqueda si corresponde) y determina cuál crees que es la
alternativa correcta. Corrige `c` directamente a esa alternativa. Si tu conclusión coincide con la
clave oficial, no hace falta nota. Si tu conclusión difiere de lo que indica la planilla o el PDF
oficial, dejas igual la corrección pero agregas una nota en `obs` con este formato: "DeProfe cambió
esta respuesta: la evidencia revisada coincide en que la alternativa correcta es X, no la Y de la
planilla oficial." Documenta igualmente el caso en «Dudas de clave» del informe, con tu razonamiento.

Si una pregunta tiene un problema que no puedes resolver sin la planilla oficial o el PDF original (por
ejemplo una imagen cortada), anótala como pendiente y sigue. No esperes.

## Cómo entregar

1. Haz las correcciones y verifica con `npx tsc --noEmit` y `npx vitest run`.
2. Formatea solo el banco que editaste: `npx prettier --write src/data/ecep/ebs/<ESPECIALIDAD>/banco.json`.
3. Escribe el informe `docs/auditoria/informe-<ESPECIALIDAD>.md` con esta estructura:

   - **Resumen:** preguntas revisadas, corregidas, pendientes y dudas de clave. Una tabla corta.
   - **Correcciones aplicadas:** una fila por pregunta, con `id`, qué estaba mal y cómo quedó.
   - **Dudas de clave:** `id`, la clave oficial, la que obtuviste tú y tu razonamiento en pocas líneas.
     Aquí van también las que parezcan errores del Ministerio.
   - **Pendientes:** lo que necesita el PDF o la planilla original, o una decisión de Benjamin.
   - **Hallazgos de interfaz:** cualquier cosa rara que viste en cómo se muestran las preguntas.

4. Commit y subida siguiendo `LEEME.md` (autor Benjamin Jara, sin atribución a IA, `git pull --rebase`
   antes de subir). Dos commits: uno con las correcciones del banco y otro con el informe.
5. Cuando termines, dime en tres líneas: cuántas corregiste, cuántas dudas de clave quedaron y qué
   necesitas de Benjamin.

Si en algún punto la tarea es más grande de lo que cabe en una conversación, avanza por años (2017,
2018, …), sube cada año terminado y deja en el informe hasta dónde llegaste.
