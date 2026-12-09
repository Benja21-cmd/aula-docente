import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Download, Flame, ListChecks, Target, Trash2, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Dato } from "@/components/Dato";
import { Button } from "@/components/ui/button";
import { areaAccent } from "@/data/ecep/areas";
import { useContenido } from "@/lib/especialidad";
import { calcularPreparacion, ETIQUETAS } from "@/lib/preparacion";
import {
  delEspecialidad,
  dominio,
  exportarProgreso,
  hoy,
  importarProgreso,
  nivelDe,
  rachaDias,
  reiniciarProgreso,
  useProgreso,
} from "@/lib/progress";

export const Route = createFileRoute("/progreso")({
  head: () => ({
    meta: [
      { title: "Mi progreso — KRENTIA" },
      {
        name: "description",
        content: "Tu nivel, tu racha de estudio y tu dominio por eje temático de la ECEP.",
      },
      { property: "og:title", content: "Mi progreso — KRENTIA" },
      { property: "og:description", content: "Mira cuánto has avanzado y qué te falta reforzar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgresoPage,
});

function ProgresoPage() {
  const c = useContenido();
  const p = delEspecialidad(useProgreso(), c.id);
  const [listo, setListo] = useState(false);
  const [borrar, setBorrar] = useState(false);
  useEffect(() => setListo(true), []);

  if (!listo || c.cargando) return <div className="min-h-[60vh]" aria-busy="true" />;

  const nivel = nivelDe(p.xp);
  const racha = rachaDias(p.dias);
  const global = dominio(
    p,
    c.puntuables.map((q) => q.id),
  );
  const precision = global.respondidas
    ? Math.round((global.acertadas / global.respondidas) * 100)
    : 0;
  const prep = calcularPreparacion(p, c);
  const vacio = global.respondidas === 0 && p.ensayos.length === 0;

  // Del eje más flojo al más fuerte: arriba queda lo que conviene trabajar primero.
  const ejes = c.areas
    .map((a) => {
      const d = dominio(
        p,
        c.puntuables.filter((q) => q.a === a.id).map((q) => q.id),
      );
      return {
        area: a,
        d,
        avance: d.total ? d.dominadas / d.total : 0,
        vistas: d.total ? d.respondidas / d.total : 0,
      };
    })
    .sort((x, y) => x.avance - y.avance || x.vistas - y.vistas);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl sm:text-5xl">Mi progreso</h1>
        <p className="text-muted-foreground">
          Se guarda en este dispositivo: no necesitas crear una cuenta.
        </p>
      </header>

      {vacio ? (
        <section className="space-y-5 rounded-2xl bg-sky p-6 sm:p-8">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl">Todavía no hay nada que mostrar</h2>
            <p className="text-muted-foreground">
              Rinde un ensayo o responde una ronda de práctica, y aquí verás cómo vas y qué te
              conviene reforzar.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button asChild variant="highlight" className="h-12 px-6 text-base">
              <Link to="/ensayo">Rendir mi primer ensayo</Link>
            </Button>
            <Link
              to="/practicar"
              className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-highlight"
            >
              Practicar 10 preguntas
            </Link>
          </div>
        </section>
      ) : (
        <>
          <section aria-label="Resumen" className="space-y-3">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <Dato
                oscuro
                icono={<ListChecks className="h-4 w-4" />}
                tono=""
                etiqueta="Respondidas"
                valor={global.respondidas}
                nota={`de ${global.total} preguntas`}
              />
              <Dato
                icono={<Target className="h-4 w-4" />}
                tono="bg-sky text-sky-ink"
                etiqueta="Aciertos"
                valor={`${precision}%`}
                nota={`${global.acertadas} de ${global.respondidas} respondidas`}
              />
              <Dato
                icono={<Check className="h-4 w-4" />}
                tono="bg-mint text-mint-ink"
                etiqueta="Dominadas"
                valor={global.dominadas}
                nota="acertadas dos veces seguidas"
              />
              <Dato
                icono={<Flame className="h-4 w-4" />}
                tono="bg-sun text-sun-ink"
                etiqueta="Racha"
                valor={racha}
                nota={`Nivel ${nivel.nivel}, ${nivel.nombre}`}
              />
            </div>
            {prep.pct !== null && (
              <p className="text-sm text-muted-foreground">
                Preparación: {ETIQUETAS[prep.nivel]} ({prep.pct} %). Es un indicador de esta
                plataforma, no una predicción oficial.
              </p>
            )}
          </section>

          <section className="space-y-4">
            <div>
              <h2 className="text-2xl sm:text-3xl">Qué reforzar</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Del eje más flojo al más fuerte. Empieza por el primero.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {ejes.map(({ area: a, d, vistas }, i) => (
                <li
                  key={a.id}
                  className={`flex flex-col gap-3 rounded-2xl p-4 ${
                    i === 0 ? "bg-highlight-soft sm:col-span-2" : "bg-card"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-bold leading-snug">{a.nombre}</span>
                    <span className="shrink-0 text-sm tabular-nums text-muted-foreground">
                      {d.respondidas}/{d.total}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${vistas * 100}%`, background: areaAccent(a.hue) }}
                    />
                  </div>
                  {i === 0 && (
                    <p className="flex gap-5 pt-1 text-sm font-semibold">
                      {c.hayFichas && (
                        <Link
                          to="/biblioteca"
                          search={{ eje: a.id }}
                          className="underline decoration-2 underline-offset-4 hover:decoration-highlight"
                        >
                          Estudiar
                        </Link>
                      )}
                      <Link
                        to="/practicar"
                        search={{ eje: a.id }}
                        className="underline decoration-2 underline-offset-4 hover:decoration-highlight"
                      >
                        Practicar
                      </Link>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl">Mis ensayos</h2>
            {p.ensayos.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Aún no rindes ninguno.{" "}
                <Link
                  to="/ensayo"
                  className="font-semibold text-foreground underline underline-offset-4"
                >
                  Rendir un ensayo
                </Link>
              </p>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2">
                {p.ensayos.map((e) => {
                  const pct = Math.round((e.correctas / e.total) * 100);
                  return (
                    <li key={e.id} className="flex items-center gap-4 rounded-2xl bg-card p-4">
                      <span className="w-16 shrink-0 font-serif text-3xl font-medium tabular-nums">
                        {pct}%
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">
                          {e.tipo === "diagnostico"
                            ? "Primer ensayo de 60"
                            : e.anio === "mixto"
                              ? "Ensayo de 60"
                              : `Prueba ${e.anio}`}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {e.correctas} de {e.total} correctas, el{" "}
                          {new Date(e.fecha).toLocaleDateString("es-CL")}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </>
      )}

      <details className="group rounded-2xl bg-card p-5">
        <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
          Guardar o restaurar mi avance
          <span
            aria-hidden="true"
            className="text-xl leading-none text-muted-foreground transition-transform group-open:rotate-45"
          >
            +
          </span>
        </summary>
        <div className="mt-5 space-y-8">
          <Respaldo vacio={vacio} />
          {!vacio && (
            <div>
              {borrar ? (
                <div className="space-y-3 border-l-[3px] border-destructive pl-4">
                  <p className="text-sm">
                    Se borrarán tu nivel, racha, errores y ensayos de este dispositivo. No se puede
                    deshacer.
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setBorrar(false)}>
                      Cancelar
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => {
                        reiniciarProgreso();
                        setBorrar(false);
                      }}
                    >
                      Sí, borrar todo
                    </Button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setBorrar(true)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" /> Reiniciar mi progreso
                </button>
              )}
            </div>
          )}
        </div>
      </details>
    </div>
  );
}

function Respaldo({ vacio }: { vacio: boolean }) {
  const entrada = useRef<HTMLInputElement>(null);
  const [mensaje, setMensaje] = useState<{ ok: boolean; texto: string } | null>(null);

  const descargar = () => {
    const blob = new Blob([exportarProgreso()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `krentia-respaldo-${hoy()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMensaje({ ok: true, texto: "Respaldo descargado. Guárdalo en un lugar seguro." });
  };

  const restaurar = async (archivo: File | undefined) => {
    if (!archivo) return;
    const r = importarProgreso(await archivo.text());
    setMensaje(
      r.ok
        ? { ok: true, texto: "Listo: recuperamos tu progreso." }
        : { ok: false, texto: r.motivo },
    );
    if (entrada.current) entrada.current.value = "";
  };

  return (
    <section className="space-y-3">
      <p className="text-sm leading-6 text-muted-foreground">
        Tu avance se guarda solo en este dispositivo. Descarga un respaldo para no perderlo si
        cambias de celular o borras los datos del navegador, y restáuralo aquí cuando lo necesites.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={descargar} disabled={vacio}>
          <Download /> Descargar respaldo
        </Button>
        <Button variant="outline" onClick={() => entrada.current?.click()}>
          <Upload /> Restaurar desde un archivo
        </Button>
        <input
          ref={entrada}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          aria-label="Archivo de respaldo"
          onChange={(ev) => void restaurar(ev.target.files?.[0])}
        />
      </div>
      {mensaje && (
        <p
          role="status"
          className={`text-sm font-semibold ${mensaje.ok ? "text-success" : "text-destructive"}`}
        >
          {mensaje.texto}
        </p>
      )}
    </section>
  );
}
