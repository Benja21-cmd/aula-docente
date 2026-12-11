# Aula Docente (DeProfe!)

Plataforma web, pensada también para móvil, para preparar la evaluación de conocimientos que el Ministerio aplica cada año a los docentes (liceos científico-humanistas, liceos técnico-profesionales, escuelas, etc.).

Funciona con una lógica similar a las plataformas para sacar la licencia de conducir: estudio por áreas, biblioteca de recursos, práctica por preguntas y ensayos, de forma didáctica, lúdica e intuitiva. Se parte con un piloto para docentes de liceo técnico-profesional, mención Logística, y la idea es extenderlo a todas las asignaturas.

## Tecnología

- [TanStack Start](https://tanstack.com/start) + TanStack Router y Query
- React 19, TypeScript, Vite
- Tailwind CSS 4 y componentes Radix UI
- Nitro para empaquetar el servidor

## Desarrollo

Requiere Node.js 22 o superior y [Bun](https://bun.sh) (o npm).

```sh
bun install
bun run dev      # servidor local en http://localhost:8080
```

## Scripts

| Comando             | Qué hace                           |
| ------------------- | ---------------------------------- |
| `bun run dev`       | Servidor de desarrollo             |
| `bun run build`     | Compilación de producción          |
| `bun run preview`   | Previsualiza la compilación        |
| `bun run test`      | Pruebas con Vitest                 |
| `bun run lint`      | Revisión con ESLint                |
| `bun run format`    | Formatea con Prettier              |

## Publicación

Por defecto se compila para Netlify. Para otro destino, define `NITRO_PRESET` al compilar:

```sh
NITRO_PRESET=vercel bun run build
NITRO_PRESET=node-server bun run build
```

Las variables que empiezan con `VITE_` se leen desde `.env` (ver `.gitignore`: los archivos `*.local` no se suben).

## Contenido

El contenido se consulta siempre a través de `src/data/catalog.ts`, por especialidad. Hoy solo **Logística (Liceo TP)** tiene material; las demás devuelven colecciones vacías.

| Qué | Dónde |
| --- | --- |
| Banco de preguntas (402, años 2017 a 2024, sin 2022) | `src/data/ecep/banco.json`, tipado en `src/data/bank.ts` |
| Explicaciones paso a paso (HTML, un archivo por año, carga diferida) | `src/data/ecep/explicaciones/{año}.json` |
| Imágenes de enunciados y explicaciones | `public/ecep/q/` y `public/ecep/e/` |
| Ejes temáticos | `src/data/ecep/areas.ts` |
| Fichas de estudio por eje | `src/data/ecep/study.ts` |
| Progreso, XP, racha (en el dispositivo, `localStorage`) | `src/lib/progress.ts` |
| Armado de rondas de práctica | `src/lib/seleccion.ts` |

### Cosas que conviene saber

- **Los ejes son de DeProfe!**, no oficiales: los archivos del Ministerio no traen un temario por eje, así que las preguntas se agruparon por contenido.
- Cada pregunta trae `v` (verificación contra la planilla oficial de respuestas), `x` (excluida del puntaje) y `obs` (observación para el estudiante). Las preguntas idénticas entre años comparten un grupo `g`.
- Las preguntas con figuras, tablas o símbolos se muestran como imagen (`m: "i"`); el resto, como texto con opción de ver la imagen original.
- El progreso no usa cuentas: vive en el navegador de cada persona.

Para cambiar el catálogo: edita `banco.json` o las fichas y corre `bun run test`, que valida claves, ejes y consistencia del banco.
