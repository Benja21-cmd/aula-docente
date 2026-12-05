import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Boxes,
  Briefcase,
  Check,
  ChevronDown,
  ClipboardList,
  GraduationCap,
  Lightbulb,
  QrCode,
  ShieldAlert,
  Truck,
  Warehouse,
} from "lucide-react";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { z } from "zod";
import { ContentEmpty } from "@/components/ContentEmpty";
import { Button } from "@/components/ui/button";
import { especialidadValida, getStudyContent, specialtySearch } from "@/data/catalog";
import { AREAS, areaAccent, areaSoft, type Area, type AreaId } from "@/data/ecep/areas";
import { conteoPorArea } from "@/data/bank";
import { marcarFicha, useProgreso } from "@/lib/progress";

const ejeIds = AREAS.map((a) => a.id) as [AreaId, ...AreaId[]];

export const Route = createFileRoute("/biblioteca")({
  validateSearch: specialtySearch.extend({
    eje: z.enum(ejeIds).optional().catch(undefined),
    ficha: z.string().optional().catch(undefined),
  }),
  head: () => ({
    meta: [
      { title: "Estudiar — KRENTIA · Logística TP" },
      {
        name: "description",
        content:
          "Fichas de estudio por eje temático con lo esencial de cada contenido que evalúa la ECEP.",
      },
      { property: "og:title", content: "Estudiar — KRENTIA" },
      {
        property: "og:description",
        content: "Resúmenes claros por eje, con las reglas y fórmulas que más se preguntan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BibliotecaPage,
});

const ICONOS: Record<Area["icono"], ComponentType<{ className?: string }>> = {
  warehouse: Warehouse,
  boxes: Boxes,
  clipboard: ClipboardList,
  truck: Truck,
  barcode: QrCode,
  shield: ShieldAlert,
  briefcase: Briefcase,
  graduation: GraduationCap,
};

function BibliotecaPage() {
  const { especialidad, eje, ficha } = Route.useSearch();
  const id = especialidadValida(especialidad);
  const { specialty, areas } = getStudyContent(id);
  if (!areas.length) return <ContentEmpty name={specialty?.name ?? "esta especialidad"} />;
  const actual = areas.find((a) => a.id === eje);
  return actual ? <Eje area={actual} fichaAbierta={ficha} /> : <Indice />;
}

function Indice() {
  const { areas } = getStudyContent(especialidadValida(Route.useSearch().especialidad));
  const progreso = useProgreso();
  const preguntas = conteoPorArea();
  const total = areas.reduce((s, a) => s + a.fichas.length, 0);
  const vistas = areas.reduce(
    (s, a) => s + a.fichas.filter((f) => progreso.fichasVistas.includes(`${a.id}/${f.id}`)).length,
    0,
  );

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Estudiar</h1>
        <p className="text-muted-foreground">
          Ocho ejes, con lo esencial de cada uno. Lee una ficha, y después compruébalo practicando
          con preguntas reales.
        </p>
        <p className="text-sm font-semibold text-primary">
          {vistas} de {total} fichas leídas
        </p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map((a) => {
          const Icono = ICONOS[a.icono];
          const leidas = a.fichas.filter((f) =>
            progreso.fichasVistas.includes(`${a.id}/${f.id}`),
          ).length;
          return (
            <li key={a.id}>
              <Link
                to="/biblioteca"
                search={(prev) => ({ ...prev, eje: a.id, ficha: undefined })}
                className="group flex h-full flex-col gap-4 rounded-2xl border-2 border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
                style={{ borderTopColor: areaAccent(a.hue), borderTopWidth: 4 }}
              >
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ background: areaSoft(a.hue), color: areaAccent(a.hue) }}
                >
                  <Icono className="h-6 w-6" />
                </span>
                <span className="flex-1 space-y-1">
                  <span className="block text-lg font-bold leading-snug">{a.nombre}</span>
                  <span className="block text-sm leading-6 text-muted-foreground">
                    {a.descripcion}
                  </span>
                </span>
                <span className="space-y-2">
                  <span className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                    <span>
                      {leidas}/{a.fichas.length} fichas
                    </span>
                    <span>{preguntas[a.id]} preguntas</span>
                  </span>
                  <span className="block h-2 overflow-hidden rounded-full bg-muted">
                    <span
                      className="block h-full rounded-full transition-all"
                      style={{
                        width: `${(leidas / a.fichas.length) * 100}%`,
                        background: areaAccent(a.hue),
                      }}
                    />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Eje({
  area,
  fichaAbierta,
}: {
  area: ReturnType<typeof getStudyContent>["areas"][number];
  fichaAbierta: string | undefined;
}) {
  const progreso = useProgreso();
  const navigate = Route.useNavigate();
  const [abierta, setAbierta] = useState<string | null>(fichaAbierta ?? area.fichas[0]?.id ?? null);
  const refs = useRef<Record<string, HTMLElement | null>>({});
  const Icono = ICONOS[area.icono];

  useEffect(() => {
    setAbierta(fichaAbierta ?? area.fichas[0]?.id ?? null);
  }, [area.id, fichaAbierta, area.fichas]);

  useEffect(() => {
    if (fichaAbierta)
      refs.current[fichaAbierta]?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [fichaAbierta]);

  const alternar = (id: string) => {
    const nueva = abierta === id ? null : id;
    setAbierta(nueva);
    navigate({ search: (prev) => ({ ...prev, ficha: nueva ?? undefined }), replace: true });
  };

  const leidas = area.fichas.filter((f) =>
    progreso.fichasVistas.includes(`${area.id}/${f.id}`),
  ).length;

  return (
    <div className="space-y-6">
      <Link
        to="/biblioteca"
        search={(prev) => ({ ...prev, eje: undefined, ficha: undefined })}
        className="text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        ← Todos los ejes
      </Link>

      <header className="flex items-start gap-4">
        <span
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
          style={{ background: areaSoft(area.hue), color: areaAccent(area.hue) }}
        >
          <Icono className="h-7 w-7" />
        </span>
        <div className="space-y-1">
          <h1 className="text-2xl font-bold leading-tight sm:text-3xl">{area.nombre}</h1>
          <p className="text-muted-foreground">{area.descripcion}</p>
          <p className="text-sm font-semibold" style={{ color: areaAccent(area.hue) }}>
            {leidas} de {area.fichas.length} fichas leídas
          </p>
        </div>
      </header>

      <ul className="space-y-3">
        {area.fichas.map((f, idx) => {
          const clave = `${area.id}/${f.id}`;
          const leida = progreso.fichasVistas.includes(clave);
          const on = abierta === f.id;
          return (
            <li
              key={f.id}
              ref={(el) => {
                refs.current[f.id] = el;
              }}
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-card"
            >
              <button
                type="button"
                aria-expanded={on}
                onClick={() => alternar(f.id)}
                className="flex w-full items-center gap-3 p-4 text-left"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    leida ? "bg-success text-success-foreground" : "bg-muted"
                  }`}
                >
                  {leida ? <Check className="h-4 w-4" aria-label="Leída" /> : idx + 1}
                </span>
                <span className="min-w-0 flex-1 font-bold leading-snug">{f.titulo}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform ${on ? "rotate-180" : ""}`}
                />
              </button>
              {on && (
                <div className="space-y-4 border-t border-border p-4 sm:p-5">
                  <p className="leading-7">{f.resumen}</p>
                  <ul className="space-y-2.5">
                    {f.puntos.map((p) => (
                      <li key={p} className="flex gap-3 leading-7">
                        <span
                          aria-hidden="true"
                          className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: areaAccent(area.hue) }}
                        />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  {f.recuerda && (
                    <p
                      className="flex gap-3 rounded-xl p-4 text-sm font-semibold leading-6"
                      style={{ background: areaSoft(area.hue) }}
                    >
                      <Lightbulb
                        className="mt-0.5 h-5 w-5 shrink-0"
                        style={{ color: areaAccent(area.hue) }}
                        aria-hidden="true"
                      />
                      <span>
                        <span
                          className="block text-[11px] uppercase tracking-wider"
                          style={{ color: areaAccent(area.hue) }}
                        >
                          Para recordar
                        </span>
                        {f.recuerda}
                      </span>
                    </p>
                  )}
                  <Button
                    variant={leida ? "outline" : "default"}
                    className="h-11"
                    disabled={leida}
                    onClick={() => marcarFicha(clave)}
                  >
                    {leida ? (
                      <>
                        <Check /> Ficha leída
                      </>
                    ) : (
                      "Entendido (+5 XP)"
                    )}
                  </Button>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center">
        <div>
          <p className="font-bold">¿Listo para comprobarlo?</p>
          <p className="text-sm text-muted-foreground">
            Practica este eje con preguntas reales de la ECEP.
          </p>
        </div>
        <Button asChild variant="highlight" className="h-12 w-full sm:w-auto">
          <Link
            to="/practicar"
            search={(prev) => ({ especialidad: prev.especialidad, eje: area.id })}
          >
            Practicar este eje <ArrowRight />
          </Link>
        </Button>
      </section>
    </div>
  );
}
