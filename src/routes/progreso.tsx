import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, Trash2, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { AREAS, areaAccent } from "@/data/ecep/areas";
import { PUNTUABLES } from "@/data/bank";
import {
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

function ultimosDias(n: number) {
  const out: { clave: string; letra: string }[] = [];
  const base = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(base.getDate() - i);
    out.push({ clave: hoy(d), letra: ["D", "L", "M", "M", "J", "V", "S"][d.getDay()]! });
  }
  return out;
}

function ProgresoPage() {
  const p = useProgreso();
  const [listo, setListo] = useState(false);
  const [borrar, setBorrar] = useState(false);
  useEffect(() => setListo(true), []);

  const nivel = nivelDe(p.xp);
  const racha = rachaDias(p.dias);
  const ids = PUNTUABLES.map((q) => q.id);
  const global = dominio(p, ids);
  const precision = global.respondidas
    ? Math.round((global.acertadas / global.respondidas) * 100)
    : 0;
  const esTope = nivel.hasta === nivel.desde;
  const avance = esTope ? 100 : ((p.xp - nivel.desde) / (nivel.hasta - nivel.desde)) * 100;
  const dias = ultimosDias(14);

  if (!listo) return <div className="min-h-[60vh]" aria-busy="true" />;

  const vacio = global.respondidas === 0 && p.ensayos.length === 0;

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl sm:text-5xl">Mi progreso</h1>
        <p className="text-muted-foreground">
          Se guarda en este dispositivo: no necesitas crear una cuenta.
        </p>
      </header>

      <section className="space-y-4">
        <p className="flex items-baseline gap-3">
          <span className="text-7xl font-extrabold leading-none tabular-nums tracking-tighter">
            {nivel.nivel}
          </span>
          <span className="text-xl font-bold">Nivel, {nivel.nombre}</span>
        </p>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(avance)}
          aria-label="Avance al siguiente nivel"
          className="h-1.5 overflow-hidden rounded-full bg-border"
        >
          <div
            className="h-full rounded-full bg-highlight transition-[width] duration-700"
            style={{ width: `${avance}%` }}
          />
        </div>
        <p className="text-sm text-muted-foreground">
          {esTope
            ? "Alcanzaste el nivel máximo."
            : `${p.xp} de ${nivel.hasta} XP para el siguiente nivel`}
        </p>
      </section>

      <dl className="grid grid-cols-2 gap-x-6 sm:grid-cols-4">
        <Dato valor={`${racha}`} etiqueta={racha === 1 ? "día de racha" : "días de racha"} />
        <Dato valor={`${p.xp}`} etiqueta="XP total" />
        <Dato valor={`${precision}%`} etiqueta="de aciertos" />
        <Dato valor={`${global.dominadas}`} etiqueta="preguntas dominadas" />
      </dl>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold">Últimas dos semanas</h2>
        <ul
          className="grid grid-cols-14 gap-1.5"
          style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}
        >
          {dias.map(({ clave, letra }) => {
            const activo = p.dias.includes(clave);
            return (
              <li key={clave} className="flex flex-col items-center gap-1">
                <span
                  className={`block aspect-square w-full rounded-full ${activo ? "bg-foreground" : "border border-border"}`}
                  role="img"
                  aria-label={`${clave}: ${activo ? "estudiaste" : "sin actividad"}`}
                />
                <span className="text-[10px] font-semibold text-muted-foreground">{letra}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold">Dominio por eje</h2>
        {vacio && (
          <p className="text-sm text-muted-foreground">
            Aún no hay datos. Responde una ronda de práctica y aquí aparecerá tu avance.
          </p>
        )}
        <ul className="grid gap-x-12 sm:grid-cols-2">
          {AREAS.map((a) => {
            const d = dominio(
              p,
              PUNTUABLES.filter((q) => q.a === a.id).map((q) => q.id),
            );
            const pctDom = d.total ? (d.dominadas / d.total) * 100 : 0;
            const pctVistas = d.total ? (d.respondidas / d.total) * 100 : 0;
            return (
              <li key={a.id} className="space-y-2.5 border-b border-border py-4">
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-bold leading-snug">{a.nombre}</span>
                  <span className="shrink-0 tabular-nums text-muted-foreground">
                    {d.dominadas}/{d.total}
                  </span>
                </div>
                <div className="relative h-[3px] overflow-hidden rounded-full bg-border">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full opacity-35"
                    style={{ width: `${pctVistas}%`, background: areaAccent(a.hue) }}
                  />
                  <div
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{ width: `${pctDom}%`, background: areaAccent(a.hue) }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
        <p className="text-xs text-muted-foreground">
          Trazo suave: preguntas ya vistas. Trazo fuerte: dominadas, acertadas dos veces seguidas.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold">Ensayos rendidos</h2>
        {p.ensayos.length === 0 ? (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Todavía no rindes ningún ensayo cronometrado.
            </p>
            <Button asChild variant="outline">
              <Link to="/ensayo">Rendir un ensayo</Link>
            </Button>
          </div>
        ) : (
          <ul className="divide-y divide-border border-y border-border">
            {p.ensayos.map((e) => {
              const pct = Math.round((e.correctas / e.total) * 100);
              return (
                <li key={e.id} className="flex items-center gap-4 py-3.5">
                  <span className="w-16 shrink-0 text-2xl font-extrabold tabular-nums">{pct}%</span>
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

      <Respaldo vacio={vacio} />

      {!vacio && (
        <section className="border-t border-border pt-6">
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
        </section>
      )}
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
    <section className="space-y-3 border-t border-border pt-8">
      <h2 className="text-xl font-extrabold">Respaldo de tu progreso</h2>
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

function Dato({ valor, etiqueta }: { valor: string; etiqueta: string }) {
  return (
    <div className="border-t border-border py-4">
      <dd className="text-4xl font-extrabold leading-none tabular-nums tracking-tight">{valor}</dd>
      <dt className="mt-2 text-sm text-muted-foreground">{etiqueta}</dt>
    </div>
  );
}
