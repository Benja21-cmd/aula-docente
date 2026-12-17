import { createFileRoute, Link } from "@tanstack/react-router";
import { MisReportes } from "@/components/ecep/MisReportes";
import { PerfilForm } from "@/components/PerfilForm";
import { OfertaDescuento } from "@/components/Registro";
import { Respaldo } from "@/components/Respaldo";
import { SPECIALTIES } from "@/data/specialties";
import { useEspecialidadActiva } from "@/lib/especialidad";
import { diasHasta, REGISTRO_URL, useRegistro } from "@/lib/registro";
import { nivelDe, rachaDias, useProgreso } from "@/lib/progress";
import { useHidratado } from "@/hooks/use-hidratado";

export const Route = createFileRoute("/datos")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, follow" },
      { title: "Mis datos — DeProfe!" },
      {
        name: "description",
        content: "Qué datos guarda la plataforma sobre ti, para qué se usan y cómo borrarlos.",
      },
      { property: "og:title", content: "Mis datos — DeProfe!" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DatosPage,
});

function DatosPage() {
  const hidratado = useHidratado();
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
          Tu colegio, tu contacto y lo que guardamos de tu avance. Todo lo puedes cambiar o borrar
          desde aquí.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
        <section
          aria-labelledby="perfil-titulo"
          className="space-y-5 rounded-2xl bg-card p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 id="perfil-titulo" className="text-2xl">
                Colegio y contacto
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Para escribirte antes y después de tu prueba.
              </p>
            </div>
            {registro && dias !== null && (
              <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold text-sun-ink">
                {dias === 0 ? "Tu prueba es hoy" : `Faltan ${dias} ${dias === 1 ? "día" : "días"}`}
              </span>
            )}
          </div>

          {!registro && <OfertaDescuento />}
          {REGISTRO_URL && registro && (
            <p
              className={`rounded-xl px-4 py-3 text-sm leading-6 ${
                registro.enviado ? "bg-mint text-mint-ink" : "bg-sun text-sun-ink"
              }`}
            >
              {registro.enviado
                ? "Tus datos ya llegaron a la hoja de registro."
                : "Tus datos están guardados aquí y falta enviarlos. Se reintenta al abrir el sitio."}
            </p>
          )}

          <PerfilForm registro={registro} />
        </section>

        <div className="space-y-6">
          <section
            aria-labelledby="disp-titulo"
            className="space-y-4 rounded-2xl bg-card p-5 sm:p-6"
          >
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
                Preparando: <strong className="text-foreground">{esp.name}</strong>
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

          <MisReportes />

          <section aria-labelledby="que-titulo" className="rounded-2xl bg-card p-5 sm:p-6">
            <h2 id="que-titulo" className="text-2xl">
              Qué guardamos y para qué
            </h2>
            <dl className="mt-4 divide-y divide-border text-sm leading-6">
              {(
                [
                  [
                    "Tu avance",
                    "Preguntas, ensayos, racha y puntos. Solo en este dispositivo; no se envían a ningún lado. Sirven para armar tus ensayos y mostrarte cuánto avanzaste.",
                  ],
                  ["Tu especialidad", "La que elegiste. También solo en este dispositivo."],
                  [
                    "Colegio y contacto",
                    "Solo si los dejas. Los usamos únicamente para escribirte antes y después de tu prueba, y para saber desde qué colegios nos usan.",
                  ],
                  [
                    "Reportes de preguntas",
                    "Lo que escribes sobre una pregunta, con tu nombre y tu correo o WhatsApp, solo para avisarte cuando la corrijamos.",
                  ],
                ] as const
              ).map(([titulo, texto]) => (
                <div key={titulo} className="py-3 first:pt-0 last:pb-0">
                  <dt className="font-semibold">{titulo}</dt>
                  <dd className="mt-0.5 text-muted-foreground">{texto}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}
