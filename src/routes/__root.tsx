import { SCRIPT_TEMA } from "@/lib/tema";
import { conBase } from "@/lib/base";
import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { SCRIPT_REINICIO } from "../lib/reinicioDatos";

import appCss from "../styles.css?url";
import archivo400 from "@fontsource/archivo/files/archivo-latin-400-normal.woff2?url";
import archivo700 from "@fontsource/archivo/files/archivo-latin-700-normal.woff2?url";
import { AppShell } from "../components/AppShell";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página no encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          La página que buscas no existe o fue movida.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Esta página no cargó
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo salió mal de nuestro lado. Puedes reintentar o volver al inicio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Reintentar
          </button>
          <a
            href={conBase("/")}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Volver al inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "DeProfe! — Entrenamiento para la Prueba de Conocimientos Docentes" },
      {
        name: "description",
        content:
          "DeProfe!: estudio por especialidad, ejercicios y ensayos para preparar la evaluación de conocimientos docentes.",
      },
      { property: "og:title", content: "DeProfe! — Hoy la clase es para ti." },
      {
        property: "og:description",
        content:
          "Estudia por temario, practica con retroalimentación inmediata y rinde ensayos cronometrados.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      // Las dos tipografías del texto corrido y los títulos: se piden junto con la página
      // en vez de esperar a que el navegador lea el CSS y las descubra.
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: archivo400,
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: archivo700,
        crossOrigin: "anonymous",
      },
      { rel: "icon", href: conBase("/deprofe-isotipo.svg"), type: "image/svg+xml", sizes: "any" },
      { rel: "icon", href: conBase("/deprofe-icon-256.png"), type: "image/png", sizes: "256x256" },
      { rel: "apple-touch-icon", href: conBase("/apple-touch-icon.png") },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        {/* (También recuerda si el menú lateral quedó contraído.) Si la última especialidad elegida no es Logística, el HTML estático (que parte con
            Logística) se oculta hasta que la página se hidrata, para no mostrar la equivocada. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              SCRIPT_REINICIO +
              SCRIPT_TEMA +
              'try{var e=new URLSearchParams(location.search).get("especialidad")||localStorage.getItem("deprofe.especialidad.v1");if(e)document.documentElement.dataset.esp=e;if(location.search||e)document.documentElement.dataset.ocultar="1";if(localStorage.getItem("deprofe.lateral.v1")==="min")document.documentElement.dataset.lat="min"}catch(_){}',
          }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  // El HTML estático no sabe qué enlace o especialidad trae la persona; el contenido se mantiene
  // oculto hasta que la página hidrata y pinta lo correcto, para que al recargar no se vea un
  // salto por una pantalla genérica. Dos cuadros de espera dejan terminar el cambio posterior.
  useEffect(() => {
    let b = 0;
    const a = requestAnimationFrame(() => {
      b = requestAnimationFrame(() => {
        document.documentElement.dataset["listo"] = "1";
      });
    });
    return () => {
      cancelAnimationFrame(a);
      cancelAnimationFrame(b);
    };
  }, []);
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}
