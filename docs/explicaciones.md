# Cómo se escriben las explicaciones

Cada pregunta tiene una explicación en HTML dentro de un JSON por año:

- Logística: `src/data/ecep/explicaciones/AAAA.json` (ids `AAAA-NN`).
- RRHH: `src/data/ecep/rh/explicaciones/AAAA.json` (ids `rh-AAAA-NN`).
- Lengua y Literatura: `src/data/ecep/lyl/explicaciones/AAAA.json` (ids `ll-AAAA-NN`; las preguntas repetidas entre años comparten el mismo texto).
- Otra especialidad: la misma carpeta `explicaciones/` junto a su `banco.json`, con un prefijo de id propio.

Se cargan con `cargarExplicaciones(anio, especialidad)` en `src/data/bank.ts` y se muestran dentro de `.prose-ecep`.

## Estructura (la misma que Logística)

1. **Alternativa correcta: X) texto** (primera línea, en negrita).
2. **1. Análisis del problema**: qué se pide y qué datos entrega el enunciado.
3. **2. ¿Por qué corresponde la alternativa X?**: el razonamiento, con listas, tablas o cálculo paso a paso.
4. **3. Análisis de las alternativas**: tabla `Alternativa | Análisis` con por qué cada una es correcta o incorrecta.
5. **4. Ejemplo práctico** (opcional, cuando ayuda).
6. **Respuesta final: X) texto**.
7. **Regla para recordar**: una frase que sirva para la próxima pregunta parecida.

Los títulos van como `<p><strong>…</strong></p>` y las tablas dentro de `<div class="tabla-scroll">`.

## Criterios de contenido

- La letra correcta es la de la planilla oficial (`c` en el banco). Si el contenido no calza con la clave oficial, se mantiene la clave y se agrega una nota «marcada para revisión».
- Se usan solo datos del enunciado, de la clave y de normativa conocida. No se inventan cifras.
- En preguntas de cálculo se muestran los pasos y el resultado, y se explica de dónde sale el error de las alternativas incorrectas.
- Las preguntas que se repiten entre años reutilizan el texto, ajustando el género y los datos del enunciado.
- Las figuras e imágenes de Logística no se replican en otras especialidades: se usan tablas y listas.
- Todo contenido legal o numérico necesita revisión humana antes de usarse como material de estudio.

## Verificación

`src/data/ecep/explicaciones.test.ts` revisa en cada especialidad que:

- cada explicación exista en el banco;
- la letra de «Alternativa correcta» coincida con `c`;
- estén las secciones obligatorias.

Para sumar una especialidad nueva, agregar su banco y sus archivos de explicaciones a ese test y correr `npx vitest run`.
