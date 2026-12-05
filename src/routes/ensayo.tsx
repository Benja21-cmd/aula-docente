import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Flag, Grid3x3, Play, RotateCcw, Timer, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import { ContentEmpty } from "@/components/ContentEmpty";
import { ChipEje, PreguntaCard } from "@/components/ecep/PreguntaCard";
import { usePrecargarImagenes } from "@/components/ecep/usePrecarga";
import { Button } from "@/components/ui/button";
import { especialidadValida, getStudyContent, specialtySearch } from "@/data/catalog";
import { AREAS, areaAccent, type AreaId } from "@/data/ecep/areas";
import { ANIOS, PUNTUABLES, ensayoMixto, type Pregunta } from "@/data/bank";
import { guardarEnsayo, registrarRespuesta, useProgreso } from "@/lib/progress";

export const Route = createFileRoute("/ensayo")({
  validateSearch: specialtySearch.extend({
    anio: z.number().int().optional().catch(undefined),
  }),
  head: () => ({
    meta: [
      { title: "Ensayo cronometrado — KRENTIA · Logística TP" },
      {
        name: "description",
        content:
          "Rinde una prueba ECEP real o un ensayo mixto con reloj, mapa de preguntas y diagnóstico por eje.",
      },
      { property: "og:title", content: "Ensayo cronometrado — KRENTIA" },
      {
        property: "og:description",
        content: "Simula la prueba: tiempo real, sin ayudas y con resultados por eje.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EnsayoPage,
});

/** 2 h 30 min para 60 preguntas. */
const SEGUNDOS_POR_PREGUNTA = 150;

function reloj(total: number) {
  const t = Math.max(0, total);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(s).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function duracionLarga(seg: number) {
  const h = Math.floor(seg / 3600);
  const m = Math.round((seg % 3600) / 60);
  return h > 0 ? `${h} h ${m} min` : `${m} min`;
}

type Origen = { tipo: "anio"; anio: number } | { tipo: "mixto" };

function EnsayoPage() {
  const search = Route.useSearch();
  const especialidad = especialidadValida(search.especialidad);
  const { specialty, questions } = getStudyContent(especialidad);
  if (!questions.length) return <ContentEmpty name={specialty?.name ?? "esta especialidad"} />;
  return <Ensayo anioInicial={search.anio} />;
}

function Ensayo({ anioInicial }: { anioInicial: number | undefined }) {
  const [rendido, setRendido] = useState<{
    origen: Origen;
    preguntas: Pregunta[];
    respuestas: Record<string, number>;
    segundos: number;
  } | null>(null);
  const [activo, setActivo] = useState<{ origen: Origen; preguntas: Pregunta[] } | null>(null);

  if (rendido) {
    return (
      <Resultados
        {...rendido}
        alReiniciar={() => {
          setRendido(null);
          setActivo(null);
        }}
      />
    );
  }
  if (activo) {
    return (
      <Rindiendo
        {...activo}
        alTerminar={(respuestas, segundos) => setRendido({ ...activo, respuestas, segundos })}
        alCancelar={() => setActivo(null)}
      />
    );
  }
  return (
    <Portada
      anioInicial={anioInicial}
      alEmpezar={(origen) => {
        const preguntas =
          origen.tipo === "anio"
            ? PUNTUABLES.filter((q) => q.y === origen.anio).sort((a, b) => a.n - b.n)
            : ensayoMixto(60);
        setActivo({ origen, preguntas });
      }}
    />
  );
}

function nombreOrigen(o: Origen) {
  return o.tipo === "anio" ? `Prueba ECEP ${o.anio}` : "Ensayo mixto";
}

function Portada({
  anioInicial,
  alEmpezar,
}: {
  anioInicial: number | undefined;
  alEmpezar: (o: Origen) => void;
}) {
  const progreso = useProgreso();
  const [sel, setSel] = useState<Origen>(
    anioInicial && ANIOS.includes(anioInicial)
      ? { tipo: "anio", anio: anioInicial }
      : { tipo: "mixto" },
  );
  const n = sel.tipo === "anio" ? PUNTUABLES.filter((q) => q.y === sel.anio).length : 60;
  const mejores = useMemo(() => {
    const m = new Map<string, number>();
    for (const e of progreso.ensayos) {
      const k = String(e.anio);
      const pct = Math.round((e.correctas / e.total) * 100);
      m.set(k, Math.max(m.get(k) ?? 0, pct));
    }
    return m;
  }, [progreso.ensayos]);

  const opcion = (o: Origen, titulo: string, detalle: string, clave: string) => {
    const activa =
      sel.tipo === o.tipo && (o.tipo === "mixto" || (sel.tipo === "anio" && sel.anio === o.anio));
    const mejor = mejores.get(clave);
    return (
      <button
        key={clave}
        type="button"
        aria-pressed={activa}
        onClick={() => setSel(o)}
        className={`flex items-center justify-between gap-3 rounded-2xl border-2 p-4 text-left transition-colors ${
          activa
            ? "border-primary bg-primary-soft"
            : "border-border bg-card hover:border-primary/60"
        }`}
      >
        <span>
          <span className="block font-bold">{titulo}</span>
          <span className="block text-xs text-muted-foreground">{detalle}</span>
        </span>
        {mejor !== undefined && (
          <span className="rounded-full bg-success/15 px-2.5 py-1 text-xs font-bold text-success">
            Mejor {mejor} %
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Ensayo cronometrado</h1>
        <p className="text-muted-foreground">
          Rinde la prueba como el día real: con reloj, sin ver las respuestas hasta el final y con
          un diagnóstico por eje al terminar.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        {opcion(
          { tipo: "mixto" },
          "Ensayo mixto",
          "60 preguntas de todos los años, sin repetidas",
          "mixto",
        )}
        {ANIOS.slice()
          .reverse()
          .map((y) =>
            opcion(
              { tipo: "anio", anio: y },
              `Prueba ${y}`,
              `${PUNTUABLES.filter((q) => q.y === y).length} preguntas oficiales`,
              String(y),
            ),
          )}
      </div>

      <section className="space-y-3 rounded-2xl border border-border bg-surface p-5">
        <p className="flex items-center gap-2 font-bold">
          <Timer className="h-5 w-5 text-primary" aria-hidden="true" />
          {nombreOrigen(sel)} · {n} preguntas · {duracionLarga(n * SEGUNDOS_POR_PREGUNTA)}
        </p>
        <p className="text-sm text-muted-foreground">
          El tiempo de referencia es de 2,5 minutos por pregunta (2 h 30 min para 60). Puedes
          cambiar de respuesta, marcar preguntas para volver y moverte libremente con el mapa.
        </p>
        <Button
          variant="highlight"
          className="h-14 w-full text-base font-bold"
          onClick={() => alEmpezar(sel)}
        >
          <Play /> Comenzar ensayo
        </Button>
      </section>
    </div>
  );
}

function Rindiendo({
  origen,
  preguntas,
  alTerminar,
  alCancelar,
}: {
  origen: Origen;
  preguntas: Pregunta[];
  alTerminar: (r: Record<string, number>, segundos: number) => void;
  alCancelar: () => void;
}) {
  const total = preguntas.length * SEGUNDOS_POR_PREGUNTA;
  const fin = useRef(Date.now() + total * 1000);
  const [restante, setRestante] = useState(total);
  const [i, setI] = useState(0);
  usePrecargarImagenes(preguntas, i);
  const [resp, setResp] = useState<Record<string, number>>({});
  const [marcas, setMarcas] = useState<Set<string>>(new Set());
  const [mapa, setMapa] = useState(false);
  const [confirmar, setConfirmar] = useState(false);

  const terminar = (agotado = false) => {
    const usados = Math.min(total, Math.round(total - (fin.current - Date.now()) / 1000));
    alTerminar(resp, agotado ? total : usados);
  };
  const terminarRef = useRef(terminar);
  terminarRef.current = terminar;

  useEffect(() => {
    const id = window.setInterval(() => {
      const r = Math.round((fin.current - Date.now()) / 1000);
      setRestante(r);
      if (r <= 0) {
        window.clearInterval(id);
        terminarRef.current(true);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const aviso = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", aviso);
    return () => window.removeEventListener("beforeunload", aviso);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [i]);

  const q = preguntas[i]!;
  const contestadas = Object.keys(resp).length;
  const sinContestar = preguntas.length - contestadas;
  const poco = restante <= 300;

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="sticky top-16 z-20 -mx-4 flex items-center gap-3 border-b border-border bg-background/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-xl sm:border xl:top-20">
        <span
          className={`flex items-center gap-1.5 font-mono text-lg font-bold tabular-nums ${
            poco ? "text-destructive" : "text-foreground"
          }`}
          role="timer"
          aria-label={`Tiempo restante ${reloj(restante)}`}
        >
          <Timer className="h-5 w-5" aria-hidden="true" />
          {reloj(restante)}
        </span>
        <span className="text-xs font-semibold text-muted-foreground">
          {contestadas}/{preguntas.length} respondidas
        </span>
        <Button variant="outline" size="sm" className="ml-auto h-10" onClick={() => setMapa(true)}>
          <Grid3x3 /> Mapa
        </Button>
      </div>

      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {nombreOrigen(origen)}
      </p>

      <PreguntaCard
        q={q}
        numero={i + 1}
        total={preguntas.length}
        elegida={resp[q.id] ?? null}
        onElegir={(idx) => setResp((r) => ({ ...r, [q.id]: idx }))}
        revelar={false}
        marcada={marcas.has(q.id)}
        onMarcar={() =>
          setMarcas((m) => {
            const n = new Set(m);
            if (n.has(q.id)) n.delete(q.id);
            else n.add(q.id);
            return n;
          })
        }
      />

      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" className="h-12" disabled={i === 0} onClick={() => setI(i - 1)}>
          <ArrowLeft /> Anterior
        </Button>
        {i < preguntas.length - 1 ? (
          <Button className="h-12" onClick={() => setI(i + 1)}>
            Siguiente <ArrowRight />
          </Button>
        ) : (
          <Button variant="highlight" className="h-12" onClick={() => setConfirmar(true)}>
            <Flag /> Terminar
          </Button>
        )}
      </div>
      <button
        type="button"
        onClick={() => setConfirmar(true)}
        className="mx-auto block text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        Terminar ensayo ahora
      </button>

      {mapa && (
        <Modal titulo="Mapa de preguntas" onCerrar={() => setMapa(false)}>
          <div className="grid grid-cols-6 gap-2 sm:grid-cols-8">
            {preguntas.map((p, idx) => {
              const resuelta = resp[p.id] !== undefined;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-label={`Pregunta ${idx + 1}${resuelta ? ", respondida" : ""}${marcas.has(p.id) ? ", marcada" : ""}`}
                  onClick={() => {
                    setI(idx);
                    setMapa(false);
                  }}
                  className={`relative flex h-11 items-center justify-center rounded-lg border-2 text-sm font-bold ${
                    idx === i
                      ? "border-primary bg-primary text-primary-foreground"
                      : resuelta
                        ? "border-success/50 bg-success/10"
                        : "border-border bg-background"
                  }`}
                >
                  {idx + 1}
                  {marcas.has(p.id) && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0.5 top-0.5 h-2 w-2 rounded-full bg-highlight"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Verde: respondida · punto naranja: marcada para revisar.
          </p>
        </Modal>
      )}

      {confirmar && (
        <Modal titulo="¿Terminar el ensayo?" onCerrar={() => setConfirmar(false)}>
          <p className="text-sm leading-6">
            {sinContestar > 0
              ? `Te quedan ${sinContestar} sin responder y ${reloj(restante)} de tiempo. Las que dejes en blanco cuentan como incorrectas.`
              : `Respondiste todo y te quedan ${reloj(restante)}.`}
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Button variant="outline" className="h-12" onClick={() => setConfirmar(false)}>
              Seguir rindiendo
            </Button>
            <Button variant="highlight" className="h-12" onClick={() => terminar()}>
              Terminar y ver resultados
            </Button>
          </div>
          <button
            type="button"
            onClick={alCancelar}
            className="mt-4 block w-full text-center text-sm font-semibold text-destructive"
          >
            Abandonar sin guardar
          </button>
        </Modal>
      )}
    </div>
  );
}

function Modal({
  titulo,
  onCerrar,
  children,
}: {
  titulo: string;
  onCerrar: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && onCerrar();
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [onCerrar]);
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={titulo}
    >
      <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-card p-5 shadow-xl sm:rounded-3xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">{titulo}</h2>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar"
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Resultados({
  origen,
  preguntas,
  respuestas,
  segundos,
  alReiniciar,
}: {
  origen: Origen;
  preguntas: Pregunta[];
  respuestas: Record<string, number>;
  segundos: number;
  alReiniciar: () => void;
}) {
  const guardado = useRef(false);
  const [xp, setXp] = useState(0);
  const [revisar, setRevisar] = useState<Pregunta | null>(null);

  const correctas = preguntas.filter((q) => respuestas[q.id] === q.c).length;
  const pct = Math.round((correctas / preguntas.length) * 100);
  const porArea = useMemo(() => {
    const m: Partial<Record<AreaId, [number, number]>> = {};
    for (const q of preguntas) {
      const cur = m[q.a] ?? [0, 0];
      cur[1]++;
      if (respuestas[q.id] === q.c) cur[0]++;
      m[q.a] = cur;
    }
    return m;
  }, [preguntas, respuestas]);

  useEffect(() => {
    if (guardado.current) return;
    guardado.current = true;
    // Las respondidas alimentan «Mis errores» y el dominio, sin sumar XP dos veces.
    for (const q of preguntas) {
      const r = respuestas[q.id];
      if (r !== undefined) registrarRespuesta(q.id, r, q.c, false);
    }
    setXp(
      guardarEnsayo({
        anio: origen.tipo === "anio" ? origen.anio : "mixto",
        total: preguntas.length,
        correctas,
        segundos,
        porArea,
      }),
    );
  }, [preguntas, respuestas, origen, correctas, segundos, porArea]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [revisar]);

  const veredicto =
    pct >= 80
      ? "¡Resultado sobresaliente!"
      : pct >= 60
        ? "Vas por buen camino"
        : "Hay mucho por ganar";
  const ordenadas = AREAS.filter((a) => porArea[a.id]).sort(
    (a, b) => porArea[a.id]![0] / porArea[a.id]![1] - porArea[b.id]![0] / porArea[b.id]![1],
  );
  const peor = ordenadas[0];

  if (revisar) {
    const r = respuestas[revisar.id];
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <button
          type="button"
          onClick={() => setRevisar(null)}
          className="text-sm font-semibold text-muted-foreground hover:text-foreground"
        >
          ← Volver a resultados
        </button>
        <PreguntaCard q={revisar} elegida={r ?? -1} onElegir={() => {}} revelar />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="space-y-4 rounded-3xl border border-border bg-card p-6 text-center shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {nombreOrigen(origen)}
        </p>
        <div
          className="mx-auto flex h-36 w-36 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(var(--success) ${pct * 3.6}deg, var(--muted) 0)`,
          }}
        >
          <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-card">
            <span className="text-3xl font-bold tabular-nums">{pct}%</span>
            <span className="text-xs text-muted-foreground">
              {correctas}/{preguntas.length}
            </span>
          </div>
        </div>
        <h1 className="text-2xl font-bold">{veredicto}</h1>
        <p className="text-sm text-muted-foreground">
          Tiempo usado: {duracionLarga(segundos)} · +{xp} XP
        </p>
        {peor && (
          <p className="text-sm">
            Tu eje más débil: <strong>{peor.corto}</strong>. Empieza por ahí.
          </p>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          <Button variant="highlight" className="h-12" onClick={alReiniciar}>
            <RotateCcw /> Otro ensayo
          </Button>
          <Button variant="outline" className="h-12" asChild>
            <Link to="/practicar" search={{ modo: "errores" }}>
              Repasar mis errores
            </Link>
          </Button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">Resultado por eje</h2>
        <ul className="space-y-3">
          {ordenadas.map((a) => {
            const [ok, n] = porArea[a.id]!;
            return (
              <li key={a.id} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2 text-sm">
                  <span className="font-semibold">{a.nombre}</span>
                  <span className="tabular-nums text-muted-foreground">
                    {ok}/{n}
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${(ok / n) * 100}%`, background: areaAccent(a.hue) }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">Revisar pregunta por pregunta</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {preguntas.map((q, idx) => {
            const r = respuestas[q.id];
            const ok = r === q.c;
            return (
              <li key={q.id}>
                <button
                  type="button"
                  onClick={() => setRevisar(q)}
                  className={`flex w-full items-center gap-3 rounded-xl border-2 p-3 text-left ${
                    ok ? "border-success/40 bg-success/5" : "border-destructive/30 bg-destructive/5"
                  }`}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-background text-sm font-bold">
                    {idx + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <ChipEje area={q.a} />
                  </span>
                  <span className="text-xs font-bold">
                    {ok ? "Correcta" : r === undefined ? "En blanco" : "Incorrecta"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
