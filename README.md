# Aula Docente (KRENTIA)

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

El catálogo de áreas y preguntas está en `src/data/catalog.ts`, organizado por especialidad.
