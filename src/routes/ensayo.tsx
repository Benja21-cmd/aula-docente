import { createFileRoute, Link } from "@tanstack/react-router";
import { useHidratado } from "@/hooks/use-hidratado";
import {
  ArrowLeft,
  ArrowRight,
  Flag,
  Grid3x3,
  Play,
  RotateCcw,
  Share2,
  Timer,
  TrendingDown,
  TrendingUp,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { entero } from "@/lib/busqueda";
import { ContentEmpty } from "@/components/ContentEmpty";
import { HojaRespuestas, type MarcaHoja } from "@/components/ecep/HojaRespuestas";
import { PreguntaCard } from "@/components/ecep/PreguntaCard";
import { usePrecargarImagenes } from "@/components/ecep/usePrecarga";
import { Button } from "@/components/ui/button";
import { especialidadValida, getStudyContent, specialtySearch } from "@/data/catalog";
import { AREAS, areaAccent, type AreaId } from "@/data/ecep/areas";
import { ANIOS, PUNTUABLES, type Pregunta } from "@/data/bank";
import { compartir } from "@/lib/compartir";
import { armarEnsayoGuiado, vistaPrevia, type PlanEnsayo } from "@/lib/ensayoGuiado";
import { calcularPreparacion } from "@/lib/preparacion";
import { guardarEnsayo, registrarRespuesta, useProgreso } from "@/lib/progress";

export const Route = createFileRoute("/ensayo")({
  validateSearch: (search: {
    especialidad?: string | undefined;
    anio?: number | undefined;
  }): { especialidad?: string | undefined; anio?: number | undefined } => ({
    ...specialtySearch(search),
    anio: entero(search.anio),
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

/** 90 minutos para 60 preguntas: 1,5 minutos por pregunta. */
const SEGUNDOS_POR_PREGUNTA = 90;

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
  const total = Math.round(seg / 60);
  if (total < 120) return `${total} min`;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return m > 0 ? `${h} h ${m} min` : `${h} h`;
}

type Origen = { tipo: "anio"; anio: number } | { tipo: "guiado"; plan: PlanEnsayo };

interface Sesion {
  origen: Origen;
  preguntas: Pregunta[];
  /** Orden de las alternativas de las preguntas que vuelven por haberse fallado. */
  ordenes: Record<string, number[]>;
}

function EnsayoPage() {
  const buscado = Route.useSearch();
  const hidratado = useHidratado();
  const search = hidratado ? buscado : ({} as typeof buscado);
  const especialidad = especialidadValida(search.especialidad);
  const { specialty, questions } = getStudyContent(especialidad);
  if (!questions.length) return <ContentEmpty name={specialty?.name ?? "esta especialidad"} />;
  return <Ensayo key={hidratado ? "enlace" : "html"} anioInicial={search.anio} />;
}

function Ensayo({ anioInicial }: { anioInicial: number | undefined }) {
  const progreso = useProgreso();
  const [rendido, setRendido] = useState<
    (Sesion & { respuestas: Record<string, number>; segundos: number }) | null
  >(null);
  const [activo, setActivo] = useState<Sesion | null>(null);

  const empezarGuiado = () => {
    const plan = armarEnsayoGuiado(progreso);
    setRendido(null);
    setActivo({
      origen: { tipo: "guiado", plan },
      preguntas: plan.preguntas,
      ordenes: plan.ordenes,
    });
  };

  if (rendido) {
    return (
      <Resultados
        {...rendido}
        alSiguiente={empezarGuiado}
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
      alEmpezarGuiado={empezarGuiado}
      alEmpezarAnio={(anio) =>
        setActivo({
          origen: { tipo: "anio", anio },
          preguntas: PUNTUABLES.filter((q) => q.y === anio).sort((a, b) => a.n - b.n),
          ordenes: {},
        })
      }
    />
  );
}

function nombreOrigen(o: Origen) {
  if (o.tipo === "anio") return `Prueba ECEP ${o.anio}`;
  return o.plan.etapa === "diagnostico" ? "Diagnóstico de 60" : "Ensayo guiado de 60";
}

function Portada({
  anioInicial,
  alEmpezarGuiado,
  alEmpezarAnio,
}: {
  anioInicial: number | undefined;
  alEmpezarGuiado: () => void;
  alEmpezarAnio: (anio: number) => void;
}) {
  const progreso = useProgreso();
  const [sel, setSel] = useState<"guiado" | number>(
    anioInicial && ANIOS.includes(anioInicial) ? anioInicial : "guiado",
  );
  const diagnostico = progreso.ensayos.length === 0;
  const previa = useMemo(() => vistaPrevia(progreso), [progreso]);
  const n = sel === "guiado" ? 60 : PUNTUABLES.filter((q) => q.y === sel).length;
  const mejores = useMemo(() => {
    const m = new Map<string, number>();
    for (const e of progreso.ensayos) {
      const k = String(e.anio);
      const pct = Math.round((e.correctas / e.total) * 100);
      m.set(k, Math.max(m.get(k) ?? 0, pct));
    }
    return m;
  }, [progreso.ensayos]);

  const opcion = (valor: "guiado" | number, titulo: string, detalle: string, clave: string) => {
    const activa = sel === valor;
    const mejor = mejores.get(clave);
    return (
      <button
        key={clave}
        type="button"
        role="radio"
        aria-checked={activa}
        onClick={() => setSel(valor)}
        className="flex w-full items-center gap-4 py-4 text-left"
      >
        <span
          aria-hidden="true"
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors ${
            activa ? "border-foreground bg-foreground" : "border-foreground/40"
          }`}
        >
          {activa && <span className="anim-llenar h-2 w-2 rounded-full bg-background" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-bold leading-snug">{titulo}</span>
          <span className="block text-sm text-muted-foreground">{detalle}</span>
        </span>
        {mejor !== undefined && (
          <span className="shrink-0 text-sm font-bold tabular-nums text-success">
            Mejor {mejor} %
          </span>
        )}
      </button>
    );
  };

  const nombreSel =
    sel === "guiado" ? (diagnostico ? "Diagnóstico" : "Ensayo guiado") : `Prueba ${sel}`;

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <header className="space-y-3">
        <h1 className="text-4xl sm:text-5xl">Ensayo de 60 preguntas</h1>
        <p className="max-w-[50ch] text-muted-foreground">
          Rinde la prueba como el día real: con reloj, sin ver las respuestas hasta el final. Al
          terminar ves tu hoja de respuestas y el resultado por eje.
        </p>
      </header>

      <div
        role="radiogroup"
        aria-label="Qué ensayo rendir"
        className="divide-y divide-border border-y border-border"
      >
        {opcion(
          "guiado",
          diagnostico ? "Diagnóstico de 60" : "Tu próximo ensayo de 60",
          diagnostico
            ? "Preguntas de todos los años, repartidas por eje como en la prueba"
            : `${previa.falladas} falladas con otro orden, ${previa.nuevas} nuevas${
                previa.repaso ? ` y ${previa.repaso} de repaso` : ""
              }`,
          "mixto",
        )}
        <details className="group" open={sel !== "guiado"}>
          <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-semibold">
            Rendir una prueba oficial completa de un año
            <span
              aria-hidden="true"
              className="text-xl leading-none text-muted-foreground transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="divide-y divide-border border-t border-border pl-2">
            {ANIOS.slice()
              .reverse()
              .map((y) =>
                opcion(
                  y,
                  `Prueba ${y}`,
                  `${PUNTUABLES.filter((q) => q.y === y).length} preguntas oficiales`,
                  String(y),
                ),
              )}
          </div>
        </details>
      </div>

      <section className="space-y-4 rounded-lg bg-surface p-5 sm:p-6">
        <p className="text-lg font-extrabold">
          {nombreSel}: {n} preguntas en {duracionLarga(n * SEGUNDOS_POR_PREGUNTA)}
        </p>
        {sel === "guiado" && !diagnostico && (
          <p className="text-sm leading-6">
            Vuelven las preguntas que fallaste, con las alternativas en otro orden, para que
            aprendas el contenido y no la letra. El resto son preguntas que aún no habías visto.
          </p>
        )}
        <p className="text-sm leading-6 text-muted-foreground">
          El tiempo de la prueba es de 90 minutos para 60 preguntas. Puedes cambiar de respuesta,
          marcar preguntas para volver y moverte libremente con el mapa.
        </p>
        <Button
          variant="highlight"
          className="h-14 w-full text-base font-bold"
          onClick={() => (sel === "guiado" ? alEmpezarGuiado() : alEmpezarAnio(sel))}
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
  ordenes,
  alTerminar,
  alCancelar,
}: Sesion & {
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
    <div className="mx-auto max-w-2xl space-y-3 lg:max-w-5xl">
      <div className="sticky top-14 z-20 -mx-4 flex items-center gap-4 border-b border-border bg-background px-4 py-2 sm:mx-0 xl:top-16">
        <span
          className={`flex items-center gap-1.5 text-xl font-extrabold tabular-nums ${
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
        <Button
          variant="outline"
          size="sm"
          className="ml-auto h-9 rounded-md"
          onClick={() => setMapa(true)}
        >
          <Grid3x3 /> Mapa
        </Button>
      </div>

      <p className="text-sm font-semibold text-muted-foreground">{nombreOrigen(origen)}</p>

      <PreguntaCard
        q={q}
        numero={i + 1}
        total={preguntas.length}
        elegida={resp[q.id] ?? null}
        onElegir={(idx) => setResp((r) => ({ ...r, [q.id]: idx }))}
        orden={ordenes[q.id]}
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
        <Button variant="outline" className="h-11" disabled={i === 0} onClick={() => setI(i - 1)}>
          <ArrowLeft /> Anterior
        </Button>
        {i < preguntas.length - 1 ? (
          <Button className="h-11" onClick={() => setI(i + 1)}>
            Siguiente <ArrowRight />
          </Button>
        ) : (
          <Button variant="highlight" className="h-11" onClick={() => setConfirmar(true)}>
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
          <HojaRespuestas
            etiqueta="Mapa de preguntas"
            marcas={preguntas.map((p): MarcaHoja => (resp[p.id] !== undefined ? "ok" : "vacia"))}
            textos={{ ok: "respondida", vacia: "sin responder" }}
            destacadas={new Set(preguntas.flatMap((p, idx) => (marcas.has(p.id) ? [idx] : [])))}
            actual={i}
            columnas={8}
            className="gap-2"
            alElegir={(idx) => {
              setI(idx);
              setMapa(false);
            }}
          />
          <p className="mt-4 text-xs leading-5 text-muted-foreground">
            Llena: respondida. Con punto naranja: marcada para revisar. Con aro: la pregunta en que
            estás.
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
      <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-lg bg-card p-5 sm:rounded-lg">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-extrabold">{titulo}</h2>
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
  ordenes,
  respuestas,
  segundos,
  alSiguiente,
  alReiniciar,
}: Sesion & {
  respuestas: Record<string, number>;
  segundos: number;
  alSiguiente: () => void;
  alReiniciar: () => void;
}) {
  const progreso = useProgreso();
  const guardado = useRef(false);
  const [listo, setListo] = useState(false);
  const [xp, setXp] = useState(0);
  const [revisando, setRevisando] = useState<number | null>(null);
  const [soloErrores, setSoloErrores] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  // El ensayo anterior se lee antes de guardar este.
  const previo = useRef(progreso.ensayos[0]);

  const correctas = preguntas.filter((q) => respuestas[q.id] === q.c).length;
  const cuenta = useCuenta(correctas);
  const enBlanco = preguntas.filter((q) => respuestas[q.id] === undefined).length;
  const incorrectas = preguntas.length - correctas - enBlanco;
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
  const errores = useMemo(
    () => preguntas.map((q, i) => ({ q, i })).filter(({ q }) => respuestas[q.id] !== q.c),
    [preguntas, respuestas],
  );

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
        tipo:
          origen.tipo === "anio"
            ? "anio"
            : origen.plan.etapa === "diagnostico"
              ? "diagnostico"
              : "guiado",
        ids: preguntas.map((q) => q.id),
        erradas: preguntas.filter((q) => respuestas[q.id] !== q.c).map((q) => q.id),
        ...(origen.tipo === "guiado"
          ? {
              plan: {
                falladas: origen.plan.falladas,
                nuevas: origen.plan.nuevas,
                repaso: origen.plan.repaso,
              },
            }
          : {}),
        total: preguntas.length,
        correctas,
        segundos,
        porArea,
      }),
    );
    setListo(true);
  }, [preguntas, respuestas, origen, correctas, segundos, porArea]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [revisando]);

  const prep = useMemo(() => (listo ? calcularPreparacion(progreso) : null), [listo, progreso]);
  const previa = useMemo(() => (listo ? vistaPrevia(progreso) : null), [listo, progreso]);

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
  const diferencia = previo.current
    ? pct - Math.round((previo.current.correctas / previo.current.total) * 100)
    : null;

  const lista = soloErrores ? errores.map((e) => e.i) : preguntas.map((_, i) => i);

  const abrirRevision = (desde: number, filtrar: boolean) => {
    setSoloErrores(filtrar);
    setRevisando(desde);
  };

  const alCompartir = async () => {
    const r = await compartir(
      `Saqué ${correctas}/${preguntas.length} (${pct} %) en un ensayo ECEP de Logística en KRENTIA. ¿Te animas a practicar?`,
    );
    setAviso(r === "whatsapp" ? "Abrimos WhatsApp para que lo envíes." : null);
  };

  if (revisando !== null) {
    const pos = lista.indexOf(revisando);
    const q = preguntas[revisando]!;
    const r = respuestas[q.id];
    return (
      <div className="mx-auto max-w-2xl space-y-3 lg:max-w-5xl">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setRevisando(null)}
            className="text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            ← Volver a resultados
          </button>
          <span className="text-xs font-semibold text-muted-foreground">
            {soloErrores ? "Error" : "Pregunta"} {pos + 1} de {lista.length}
          </span>
        </div>
        <PreguntaCard
          q={q}
          numero={revisando + 1}
          total={preguntas.length}
          elegida={r ?? -1}
          onElegir={() => {}}
          orden={ordenes[q.id]}
          revelar
        />
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="h-12"
            disabled={pos <= 0}
            onClick={() => setRevisando(lista[pos - 1]!)}
          >
            <ArrowLeft /> Anterior
          </Button>
          {pos < lista.length - 1 ? (
            <Button className="h-12" onClick={() => setRevisando(lista[pos + 1]!)}>
              {soloErrores ? "Siguiente error" : "Siguiente"} <ArrowRight />
            </Button>
          ) : (
            <Button variant="highlight" className="h-12" onClick={() => setRevisando(null)}>
              Terminar revisión
            </Button>
          )}
        </div>
      </div>
    );
  }

  const marcasHoja = preguntas.map((q): MarcaHoja =>
    respuestas[q.id] === undefined ? "blanco" : respuestas[q.id] === q.c ? "ok" : "mal",
  );

  return (
    <div className="mx-auto space-y-5 lg:space-y-6">
      <section className="grid gap-x-12 gap-y-4 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-start">
        <div className="space-y-3 lg:col-start-1 lg:row-start-1">
          <p className="text-sm font-semibold text-muted-foreground">{nombreOrigen(origen)}</p>
          <p
            className="flex items-baseline gap-2 leading-none"
            aria-label={`${correctas} de ${preguntas.length} correctas`}
          >
            <span className="text-6xl font-extrabold tabular-nums tracking-tighter sm:text-7xl">
              {cuenta}
            </span>
            <span className="text-lg font-bold text-muted-foreground">de {preguntas.length}</span>
          </p>
          <h1 className="text-xl sm:text-2xl">
            {pct} %. {veredicto}
          </h1>

          {diferencia !== null && (
            <p
              className={`flex items-center gap-1.5 text-sm font-bold ${
                diferencia >= 0 ? "text-success" : "text-destructive"
              }`}
            >
              {diferencia >= 0 ? (
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <TrendingDown className="h-4 w-4" aria-hidden="true" />
              )}
              {diferencia === 0
                ? "Igual que tu ensayo anterior"
                : `${diferencia > 0 ? "+" : ""}${diferencia} puntos respecto a tu ensayo anterior`}
            </p>
          )}

          <dl className="grid grid-cols-3 gap-4 border-y border-border py-2.5 text-sm">
            {[
              { t: "Incorrectas", v: incorrectas },
              { t: "En blanco", v: enBlanco },
              { t: "Tiempo", v: duracionLarga(segundos) },
            ].map((k) => (
              <div key={k.t}>
                <dt className="text-muted-foreground">{k.t}</dt>
                <dd className="text-lg font-extrabold tabular-nums">{k.v}</dd>
              </div>
            ))}
          </dl>

          <p className="text-sm leading-6 text-muted-foreground">
            {prep && prep.pct !== null && (
              <>
                Preparación: <strong className="text-foreground">{prep.etiqueta}</strong>.{" "}
              </>
            )}
            {peor && (
              <>
                Tu eje más débil es <strong className="text-foreground">{peor.corto}</strong>.
              </>
            )}
          </p>
        </div>

        <div className="space-y-3 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[33rem]">
          <HojaRespuestas
            marcas={marcasHoja}
            animar
            grande
            columnasMovil={8}
            etiqueta="Tu hoja de respuestas. Toca una burbuja para revisar esa pregunta."
            alElegir={(i) => abrirRevision(i, false)}
            className="gap-1.5 sm:gap-2"
          />
          <p className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted-foreground sm:text-sm">
            <span className="flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-full bg-foreground" aria-hidden="true" />{" "}
              Correcta
            </span>
            <span className="flex items-center gap-2">
              <span
                className="h-3.5 w-3.5 rounded-full border-2 border-highlight bg-highlight-soft"
                aria-hidden="true"
              />{" "}
              Incorrecta
            </span>
            <span className="flex items-center gap-2">
              <span
                className="h-3.5 w-3.5 rounded-full border-2 border-dashed border-input"
                aria-hidden="true"
              />{" "}
              En blanco
            </span>
          </p>
        </div>

        <div className="space-y-2.5 lg:col-start-1 lg:row-start-2">
          <div className="grid gap-2.5 sm:grid-cols-2">
            <Button variant="highlight" className="h-11 text-sm font-bold" onClick={alSiguiente}>
              <RotateCcw /> Rendir otro ensayo de 60
            </Button>
            <Button
              variant="outline"
              className="h-11 text-sm"
              disabled={errores.length === 0}
              onClick={() => abrirRevision(errores[0]!.i, true)}
            >
              Revisar mis errores ({errores.length})
            </Button>
          </div>
          {previa && (
            <p className="text-sm leading-6 text-muted-foreground">
              El próximo ensayo trae preguntas distintas: {previa.falladas} que fallaste (con las
              alternativas en otro orden) y {previa.nuevas} nuevas
              {previa.repaso ? `, más ${previa.repaso} de repaso` : ""}.
            </p>
          )}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
            <button
              type="button"
              onClick={alCompartir}
              className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:decoration-highlight hover:decoration-2"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" /> Compartir mi resultado
            </button>
            <button
              type="button"
              onClick={alReiniciar}
              className="text-muted-foreground hover:text-foreground"
            >
              Volver al inicio
            </button>
          </div>
          {aviso && (
            <p role="status" className="text-xs text-muted-foreground">
              {aviso}
            </p>
          )}
        </div>
      </section>

      <section className="space-y-1 border-t border-border pt-4">
        <h2 className="text-xl font-extrabold">Resultado por eje</h2>
        <ul className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {ordenadas.map((a) => {
            const [ok, n] = porArea[a.id]!;
            return (
              <li key={a.id} className="space-y-1.5 border-b border-border py-2.5">
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-bold leading-snug">{a.nombre}</span>
                  <span className="shrink-0 tabular-nums text-muted-foreground">
                    {ok} de {n}
                  </span>
                </div>
                <div className="h-[3px] overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full transition-[width] duration-700"
                    style={{ width: `${(ok / n) * 100}%`, background: areaAccent(a.hue) }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

/** Cuenta de 0 al valor final en un instante; sin movimiento si la persona lo prefiere así. */
function useCuenta(final: number, ms = 900) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (final === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(final);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const paso = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      setV(Math.round(final * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [final, ms]);
  return v;
}
