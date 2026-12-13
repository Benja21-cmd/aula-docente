# Prompt: escribir las explicaciones de una especialidad

Copia desde la línea de abajo y cambia `<ESPECIALIDAD>` por la carpeta (slug) de la tabla de `LEEME.md`.
Una especialidad por conversación, y de preferencia **después** de que esté auditada
(`docs/auditoria/informe-<ESPECIALIDAD>.md`), para no explicar preguntas con errores.

---

Vas a escribir las explicaciones paso a paso de la especialidad **<ESPECIALIDAD>** de DeProfe!, una
plataforma de preparación para la ECEP de docentes chilenos. El repositorio es `Benja21-cmd/aula-docente`.

**Antes de empezar, lee completos** `docs/auditoria/LEEME.md` (contexto y reglas que no se negocian) y
`docs/explicaciones.md` (el formato exacto). Mira también 3 o 4 explicaciones ya hechas para copiar el
tono: `src/data/ecep/eb/explicaciones/2017.json` es un buen ejemplo.

## Qué tienes que hacer

Escribe una explicación para **cada** pregunta puntuable de
`src/data/ecep/ebs/<ESPECIALIDAD>/banco.json` (las que tienen `x: 1` no necesitan explicación).

- Una explicación por `id`. Los archivos van en
  `src/data/ecep/ebs/<ESPECIALIDAD>/explicaciones/AAAA.json`, uno por año, como objeto
  `{ "<id>": "<html>" }`.
- Las preguntas que comparten `g` son la misma pregunta: escribe la explicación una vez y reutilízala
  en cada copia, ajustando solo lo que cambie (letra de la alternativa si las alternativas están en otro
  orden, datos del enunciado).
- Para cada pregunta mira la imagen (`public/ecep/eb-<ESPECIALIDAD>/q/AAAA-NN.webp`) y el texto del banco.
  Si no coinciden, manda la imagen y anota la diferencia en `docs/auditoria/informe-<ESPECIALIDAD>.md`.

## Formato obligatorio

Es el de `docs/explicaciones.md`, sin cambios:

1. `<p><strong>Alternativa correcta: X) texto de la alternativa.</strong></p>` como primera línea. La
   letra `X` tiene que ser la de `c` en el banco (0 = A, 1 = B, 2 = C, 3 = D).
2. `1. Análisis del problema`: qué se pide y qué datos entrega el enunciado.
3. `2. ¿Por qué corresponde la alternativa X?`: el razonamiento, con listas, tablas o pasos de cálculo.
4. `3. Análisis de las alternativas`: tabla `Alternativa | Análisis` con por qué cada una es correcta o
   incorrecta, dentro de `<div class="tabla-scroll">`.
5. `4. Ejemplo práctico`, solo cuando ayuda.
6. `Respuesta final: X) texto`.
7. `Regla para recordar`: una frase útil para la próxima pregunta parecida.

Los títulos van como `<p><strong>…</strong></p>`. Fórmulas matemáticas entre `\( … \)`, bien balanceadas.

## Criterios de contenido

- **La clave del banco manda.** Si el contenido no calza con la clave oficial, mantén la clave, escribe
  la explicación que sostenga esa alternativa lo mejor posible y agrega una nota «marcada para revisión»
  al final. Anótala además en el informe, con tu razonamiento.
- **Solo hechos verificables.** Usa lo que dice el enunciado, la clave y normativa o teoría que puedas
  nombrar (por ejemplo, las Bases Curriculares de Educación Parvularia, un decreto, un autor). No
  inventes cifras, fechas, números de ley ni citas. Si no estás seguro de un dato, no lo escribas y
  anótalo para revisión humana.
- **Explica el error de cada alternativa incorrecta**, no solo di que está mal.
- **Cálculo:** muestra los pasos y el resultado.
- **Tono:** claro y sobrio, como un buen profesor que explica a un colega. Sin frases de relleno, sin
  exclamaciones, sin «¡Excelente pregunta!». Nada que suene a plantilla genérica.
- **Contenido legal o numérico** necesita revisión humana antes de usarse como material de estudio:
  márcalo en el informe.

## Activar la especialidad

Solo cuando estén **todos los años** de la especialidad con su explicación:

1. En `src/data/ecep/ebs/registro.ts`, pasa `explicaciones: true` para esa especialidad.
2. En `src/data/ecep/explicaciones.test.ts` agrega la especialidad al test (sigue el patrón de las demás:
   formato, letra correcta coherente con el banco y cobertura). Ajusta
   `src/data/catalog.test.ts` si lo necesita.
3. `npx tsc --noEmit` y `npx vitest run` deben pasar.
4. Formatea solo los archivos que creaste o editaste, nunca `src/data` completo.

## Cómo entregar

- Un commit por año de explicaciones, y otro para la activación y el test. Autor Benjamin Jara, sin
  atribución a IA, `git pull --rebase origin main` antes de cada subida.
- Si la especialidad es muy grande, entrega por años, de 2017 a 2024, y deja en
  `docs/auditoria/informe-<ESPECIALIDAD>.md` hasta dónde llegaste. Los archivos por año se pueden subir a
  medida que los terminas, pero mientras falte algún año deja `explicaciones: false`, para que el sitio no
  muestre una explicación a medias.
- Al terminar, dime en tres líneas: cuántas explicaciones escribiste, cuáles quedaron marcadas para
  revisión y qué necesitas de Benjamin.
