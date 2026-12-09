import { createFileRoute, Link } from "@tanstack/react-router";
import { Bell, CalendarDays, MapPin, Phone, User } from "lucide-react";
import type { ReactNode } from "react";
import { Respaldo } from "@/components/Respaldo";
import { SPECIALTIES } from "@/data/specialties";
import { useEspecialidadActiva } from "@/lib/especialidad";
import {
  formatoCelular,
  abrirRegistro,
  diasHasta,
  useRegistro,
  useRegistroActivo,
} from "@/lib/registro";
import { nivelDe, rachaDias, useProgreso } from "@/lib/progress";
import { useHidratado } from "@/hooks/use-hidratado";

export const Route = createFileRoute("/datos")({
  head: () => ({
    meta: [
      { title: "Mis datos — KRENTIA" },
      {
        name: "description",
        content: "Qué datos guarda la plataforma sobre ti, para qué se usan y cómo borrarlos.",
      },
      { property: "og:title", content: "Mis datos — KRENTIA" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DatosPage,
});

const fechaLarga = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("es-CL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

function Fila({
  icono,
  etiqueta,
  children,
}: {
  icono: ReactNode;
  etiqueta: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3.5 px-1 py-3.5">
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-highlight"
      >
        {icono}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-muted-foreground">{etiqueta}</p>
        <p className="mt-0.5 text-base font-medium leading-snug">{children}</p>
      </div>
    </div>
  );
}

function DatosPage() {
  const hidratado = useHidratado();
  const activo = useRegistroActivo();
  const { registro } = useRegistro();
  const p = useProgreso();
  const espId = useEspecialidadActiva();
  const esp = SPECIALTIES.find((e) => e.id === espId);

  if (!hidratado) return <div className="min-h-[60vh]" aria-busy="true" />;

  const respondidas = Object.keys(p.respuestas).length;
  const dias = registro ? diasHasta(registro.fechaPrueba) : null;
  const sinNada = respondidas === 0 && p.ensayos.length === 0;

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl sm:text-5xl">Mis datos</h1>
        <p className="max-w-[58ch] text-muted-foreground">
          Esto es todo lo que la plataforma guarda sobre ti, para qué lo usa y cómo borrarlo.
        </p>
      </header>

      <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
        {activo && (
          <section
            aria-labelledby="rec-titulo"
            className={`space-y-4 rounded-2xl p-5 sm:p-6 ${registro ? "bg-card" : "bg-lilac"}`}
          >
            <div className="flex items-start justify-between gap-3">
              <h2 id="rec-titulo" className="text-2xl">
                Tu recordatorio de la prueba
              </h2>
              {registro && (
                <span className="mt-1 shrink-0 rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-mint-ink">
                  Activo
                </span>
              )}
            </div>
            {registro ? (
              <>
                <div className="divide-y divide-border">
                  <Fila icono={<User className="h-4 w-4" />} etiqueta="Nombre">
                    {registro.nombre}
                  </Fila>
                  <Fila icono={<Phone className="h-4 w-4" />} etiqueta="WhatsApp">
                    +56 {formatoCelular(registro.whatsapp)}
                  </Fila>
                  <Fila icono={<MapPin className="h-4 w-4" />} etiqueta="Colegio">
                    {registro.colegio ? (
                      <>
                        {registro.colegio}
                        {registro.comuna && (
                          <span className="block text-sm font-normal text-muted-foreground">
                            {registro.comuna}
                            {registro.rbd ? ` · RBD ${registro.rbd}-${registro.rbdDigito}` : ""}
                          </span>
                        )}
                      </>
                    ) : (
                      "Sin indicar"
                    )}
                  </Fila>
                  <Fila icono={<CalendarDays className="h-4 w-4" />} etiqueta="Tu prueba">
                    {registro.fechaPrueba ? (
                      <>
                        {fechaLarga(registro.fechaPrueba)}
                        {dias !== null && (
                          <span className="block text-sm font-normal text-muted-foreground">
                            {dias === 0
                              ? "Es hoy"
                              : `Faltan ${dias} ${dias === 1 ? "día" : "días"}`}
                          </span>
                        )}
                      </>
                    ) : (
                      "Fecha por confirmar"
                    )}
                  </Fila>
                </div>
                <button
                  type="button"
                  onClick={() => abrirRegistro("datos")}
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-card px-4 text-sm font-semibold transition-colors hover:border-foreground/40"
                >
                  Cambiar o borrar mis datos
                </button>
              </>
            ) : (
              <>
                <p className="text-sm leading-6 text-lilac-ink">
                  Aún no nos dejas tus datos. Si quieres, te escribimos por WhatsApp el día antes de
                  tu prueba con un repaso corto, y después para saber cómo te fue.
                </p>
                <button
                  type="button"
                  onClick={() => abrirRegistro("datos")}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-highlight px-5 text-sm font-bold text-highlight-foreground transition-colors hover:bg-highlight/90"
                >
                  <Bell className="h-4 w-4" aria-hidden="true" /> Avísame de mi prueba
                </button>
              </>
            )}
          </section>
        )}

        <section aria-labelledby="disp-titulo" className="space-y-4 rounded-2xl bg-card p-5 sm:p-6">
          <h2 id="disp-titulo" className="text-2xl">
            En este dispositivo
          </h2>
          <dl className="grid grid-cols-2 gap-2">
            {(
              [
                [String(respondidas), "preguntas respondidas"],
                [String(p.ensayos.length), p.ensayos.length === 1 ? "ensayo" : "ensayos"],
                [String(rachaDias(p.dias)), "días de racha"],
                [`Nivel ${nivelDe(p.xp).nivel}`, `${p.xp} puntos`],
              ] as const
            ).map(([valor, etiqueta]) => (
              <div key={etiqueta} className="rounded-xl bg-surface px-3.5 py-3">
                <dd className="font-serif text-2xl font-medium tabular-nums leading-none">
                  {valor}
                </dd>
                <dt className="mt-1.5 text-xs text-muted-foreground">{etiqueta}</dt>
              </div>
            ))}
          </dl>
          {esp && (
            <p className="text-sm text-muted-foreground">
              Especialidad que estás preparando:{" "}
              <strong className="text-foreground">{esp.name}</strong>.
            </p>
          )}
          <div className="border-t border-border pt-4">
            <Respaldo vacio={sinNada} />
          </div>
          <Link
            to="/progreso"
            className="inline-block text-sm font-semibold underline underline-offset-4 hover:decoration-highlight hover:decoration-2"
          >
            Ver o reiniciar mi progreso
          </Link>
        </section>
      </div>

      <section aria-labelledby="que-titulo" className="space-y-4">
        <h2 id="que-titulo" className="text-2xl">
          Qué guardamos y para qué
        </h2>
        <ul className="grid gap-3 md:grid-cols-3">
          {(
            [
              [
                "Tu avance",
                "Preguntas respondidas, ensayos, racha y puntos. Se guardan solo en este dispositivo y no se envían a ningún lado. Sirven para armarte los ensayos y mostrarte cuánto has avanzado.",
              ],
              [
                "Tu especialidad",
                "La que elegiste para estudiar. También queda solo en este dispositivo.",
              ],
              ...(activo
                ? ([
                    [
                      "Tu recordatorio",
                      "Solo si lo dejas: nombre, WhatsApp, colegio y fecha de tu prueba. Los usamos únicamente para escribirte antes y después de la prueba. Puedes borrarlos desde aquí cuando quieras.",
                    ],
                  ] as const)
                : []),
            ] as const
          ).map(([titulo, texto]) => (
            <li key={titulo} className="rounded-2xl bg-card p-5">
              <h3 className="text-lg">{titulo}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{texto}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
