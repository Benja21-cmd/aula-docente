import { AvisoEnsayo } from "@/components/AvisoEnsayo";
import { Calificanos } from "@/components/Calificanos";
import { createFileRoute, Link, useBlocker } from "@tanstack/react-router";
import { evento } from "@/lib/analitica";
import { useMarcarExamen } from "@/lib/modoExamen";
import { useHidratado } from "@/hooks/use-hidratado";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ClipboardList,
  Flag,
  GraduationCap,
  Grid3x3,
  Minus,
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
import { Cargando, ContentEmpty } from "@/components/ContentEmpty";
import { HojaRespuestas, type MarcaHoja } from "@/components/ecep/HojaRespuestas";
import { PreguntaCard } from "@/components/ecep/PreguntaCard";
import { AvisoSinConexion, ConfirmarSalida } from "@/components/ecep/AvisosSesion";
import { usePrecargarImagenes } from "@/components/ecep/usePrecarga";
import {
  borrarSesion,
  guardarSesion,
  leerSesion,
  segundosRestantes,
  type EnsayoEnCurso,
} from "@/lib/sesionGuardada";
import { Button } from "@/components/ui/button";
import { areaDe, specialtySearch, type Contenido } from "@/data/catalog";
import { areaAccent, type AreaId } from "@/data/ecep/areas";
import { LETRAS, type Pregunta } from "@/data/bank";
import { useContenido } from "@/lib/especialidad";
import { InvitacionRegistro } from "@/components/Registro";
import { compartir } from "@/lib/compartir";
import { armarEnsayoGuiado, vistaPrevia, type PlanEnsayo } from "@/lib/ensayoGuiado";
import { estimarPuntaje, TRAMOS } from "@/lib/puntaje";
import { textoPlano } from "@/lib/matematica";
import {
  delEspecialidad,
  guardarEnsayo,
  registrarRespuesta,
  useProgreso,
  type EnsayoGuardado,
} from "@/lib/progress";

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
      { name: "robots", content: "noindex, follow" },
      { title: "Ensayo cronometrado — DeProfe!" },
      {
        name: "description",
        content:
          "Rinde una prueba ECEP real o un ensayo mixto con reloj, mapa de preguntas y resultado por eje.",
      },
      { property: "og:title", content: "Ensayo cronometrado — DeProfe!" },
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

/** La prueba real dura 2 h 30 min (150 min) para 60 preguntas: 2,5 minutos por pregunta. */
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
  const total = Math.round(seg / 60);
  if (total < 120) return `${total} min`;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return m > 0 ? `${h} h ${m} min` : `${h} h`;
}

/** «45 s» o «2 min 05 s». */
function tiempoCorto(seg: number) {
  const s = Math.max(0, Math.round(seg));
  if (s < 60) return `${s} s`;
  return `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, "0")} s`;
}

type Origen = { tipo: "anio"; anio: number } | { tipo: "guiado"; plan: PlanEnsayo };

interface Sesion {
  origen: Origen;
  preguntas: Pregunta[];
  /** Orden de las alternativas de las preguntas que vuelven por haberse fallado. */
  ordenes: Record<string, number[]>;
  /** Ensayo guardado que se retoma: conserva su reloj, sus respuestas y la pregunta abierta. */
  reanudar?: EnsayoEnCurso;
}

function EnsayoPage() {
  const buscado = Route.useSearch();
  const hidratado = useHidratado();
  const search = hidratado ? buscado : ({} as typeof buscado);
  const c = useContenido();
  const { specialty, questions } = c;
  if (c.cargando) return <Cargando tipo="ensayo" />;
  if (!questions.length) return <ContentEmpty name={specialty?.name ?? "esta especialidad"} />;
  return (
    <Ensayo
      key={`${hidratado ? "enlace" : "html"}-${c.id}`}
      c={c}
      anioInicial={search.anio}
      hidratado={hidratado}
    />
  );
}

function Ensayo({
  c,
  anioInicial,
  hidratado,
}: {
  c: Contenido;
  anioInicial: number | undefined;
  hidratado: boolean;
}) {
  const progreso = delEspecialidad(useProgreso(), c.id);
  const [rendido, setRendido] = useState<
    | (Sesion & {
        respuestas: Record<string, number>;
        segundos: number;
        tiempos: Record<string, number>;
        vista?: { fecha: number; anterior: EnsayoGuardado | undefined; aproximado?: boolean };
      })
    | null
  >(null);
  const [activo, setActivo] = useState<Sesion | null>(null);
  // Un ensayo que se cortó (pestaña cerrada, página recargada) se ofrece al volver. Solo se lee en
  // el navegador: el HTML generado de antemano no lo conoce.
  const [pendiente, setPendiente] = useState<EnsayoEnCurso | null>(() =>
    hidratado ? leerSesion("ensayo", c.id) : null,
  );
  const ultimo = ultimoVisible(progreso.ensayos, c);

  /** Rearma el ensayo guardado con las preguntas actuales del banco; si falta alguna, lo descarta. */
  const retomar = () => {
    if (!pendiente) return;
    const porId = new Map(c.questions.map((q) => [q.id, q]));
    const preguntas: Pregunta[] = [];
    for (const id of pendiente.ids) {
      const q = porId.get(id);
      if (!q) {
        borrarSesion("ensayo", c.id);
        setPendiente(null);
        return;
      }
      preguntas.push(q);
    }
    const o = pendiente.origen;
    setRendido(null);
    setActivo({
      origen:
        o.tipo === "anio"
          ? o
          : {
              tipo: "guiado",
              plan: {
                preguntas,
                ordenes: pendiente.ordenes,
                falladas: o.falladas,
                nuevas: o.nuevas,
                repaso: o.repaso,
                etapa: o.etapa,
              },
            },
      preguntas,
      ordenes: pendiente.ordenes,
      reanudar: pendiente,
    });
    setPendiente(null);
  };

  const descartar = () => {
    borrarSesion("ensayo", c.id);
    setPendiente(null);
  };

  /** Vuelve a abrir el último ensayo con lo que se respondió, sin guardarlo de nuevo. */
  const verUltimo = () => {
    const e = progreso.ensayos[0];
    if (!e || !ultimo) return;
    setActivo(null);
    setRendido({
      origen:
        e.tipo === "anio" && typeof e.anio === "number"
          ? { tipo: "anio", anio: e.anio }
          : {
              tipo: "guiado",
              plan: {
                preguntas: ultimo,
                ordenes: e.ordenes ?? {},
                falladas: e.plan?.falladas ?? 0,
                nuevas: e.plan?.nuevas ?? 0,
                repaso: e.plan?.repaso ?? 0,
                etapa: e.tipo === "diagnostico" ? "diagnostico" : "guiado",
              },
            },
      preguntas: ultimo,
      ordenes: e.ordenes ?? {},
      respuestas: e.resp ?? respuestasAproximadas(e, ultimo),
      segundos: e.segundos,
      tiempos: e.tiempos ?? {},
      vista: { fecha: e.fecha, anterior: progreso.ensayos[1], aproximado: !e.resp },
    });
  };

  const empezarGuiado = () => {
    const plan = armarEnsayoGuiado(progreso, c);
    setRendido(null);
    setActivo({
      origen: { tipo: "guiado", plan },
      preguntas: plan.preguntas,
      ordenes: plan.ordenes,
    });
  };

  const empezarAnio = (anio: number) => {
    setRendido(null);
    setActivo({
      origen: { tipo: "anio", anio },
      preguntas: c.puntuables.filter((q) => q.y === anio).sort((a, b) => a.n - b.n),
      ordenes: {},
    });
  };

  if (rendido) {
    return (
      <Resultados
        {...rendido}
        c={c}
        alSiguiente={empezarGuiado}
        alAnio={empezarAnio}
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
        esp={c.id}
        nombreEsp={c.specialty?.name ?? ""}
        nivelEsp={c.specialty?.level ?? ""}
        alTerminar={(respuestas, segundos, tiempos) =>
          setRendido({ ...activo, respuestas, segundos, tiempos })
        }
        alCancelar={() => setActivo(null)}
      />
    );
  }
  return (
    <>
      <Portada
        c={c}
        anioInicial={anioInicial}
        pendiente={pendiente}
        alRetomar={retomar}
        alDescartar={descartar}
        alEmpezarGuiado={empezarGuiado}
        ultimo={progreso.ensayos[0]}
        alVerUltimo={ultimo ? verUltimo : undefined}
        alEmpezarAnio={empezarAnio}
      />
      {hidratado && <AvisoEnsayo />}
    </>
  );
}

/** Las preguntas del último ensayo, si se guardó lo respondido y todas siguen en el banco. */
function ultimoVisible(ensayos: EnsayoGuardado[], c: Contenido): Pregunta[] | null {
  const e = ensayos[0];
  if (!e?.ids?.length) return null;
  const porId = new Map(c.questions.map((q) => [q.id, q]));
  const preguntas: Pregunta[] = [];
  for (const id of e.ids) {
    const q = porId.get(id);
    if (!q) return null;
    preguntas.push(q);
  }
  return preguntas;
}

/**
 * Ensayos guardados antes de anotar lo que se marcó: las correctas se saben (marcó la correcta);
 * de las demás solo se sabe que no acertó, así que quedan como incorrectas sin alternativa (-1).
 */
function respuestasAproximadas(e: EnsayoGuardado, preguntas: Pregunta[]): Record<string, number> {
  const malas = new Set(e.erradas ?? []);
  const r: Record<string, number> = {};
  for (const q of preguntas) r[q.id] = malas.has(q.id) ? -1 : q.c;
  return r;
}

function nombreOrigen(o: Origen) {
  if (o.tipo === "anio") return `Prueba ECEP ${o.anio}`;
  return o.plan.etapa === "diagnostico" ? "Primer ensayo de 60" : "Ensayo guiado de 60";
}

function Portada({
  c,
  anioInicial,
  pendiente,
  alRetomar,
  alDescartar,
  alEmpezarGuiado,
  alEmpezarAnio,
  ultimo,
  alVerUltimo,
}: {
  c: Contenido;
  anioInicial: number | undefined;
  pendiente: EnsayoEnCurso | null;
  alRetomar: () => void;
  alDescartar: () => void;
  alEmpezarGuiado: () => void;
  alEmpezarAnio: (anio: number) => void;
  ultimo: EnsayoGuardado | undefined;
  alVerUltimo: (() => void) | undefined;
}) {
  const progreso = delEspecialidad(useProgreso(), c.id);
  const [sel, setSel] = useState<"guiado" | number>(
    anioInicial && c.anios.includes(anioInicial) ? anioInicial : "guiado",
  );
  const [abierto, setAbierto] = useState(false);
  const diagnostico = progreso.ensayos.length === 0;
  const previa = useMemo(() => vistaPrevia(progreso, c), [progreso, c]);
  const n = sel === "guiado" ? 60 : c.puntuables.filter((q) => q.y === sel).length;
  const mejores = useMemo(() => {
    const m = new Map<string, number>();
    for (const e of progreso.ensayos) {
      const k = String(e.anio);
      const pct = Math.round((e.correctas / e.total) * 100);
      m.set(k, Math.max(m.get(k) ?? 0, pct));
    }
    return m;
  }, [progreso.ensayos]);

  const opcion = (
    valor: "guiado" | number,
    titulo: string,
    detalle: string,
    clave: string,
    tono: "azul" | "ambar" = "azul",
  ) => {
    const activa = sel === valor;
    const ambar = tono === "ambar";
    const mejor = mejores.get(clave);
    const hecha = ambar && mejor !== undefined;
    return (
      <button
        key={clave}
        type="button"
        role="radio"
        aria-checked={activa}
        onClick={() => {
          setSel(valor);
          setAbierto(false);
        }}
        className={`group/op flex w-full cursor-pointer items-center gap-4 rounded-2xl border-2 p-4 text-left transition-colors ${
          ambar
            ? activa
              ? "border-ambar bg-ambar/25 hover:bg-ambar/35 dark:bg-ambar/12 dark:hover:bg-ambar/20"
              : hecha
                ? "border-transparent bg-surface hover:border-ambar hover:bg-ambar-soft dark:bg-background dark:hover:bg-ambar/15"
                : "border-transparent bg-card hover:border-ambar hover:bg-ambar-soft dark:bg-surface dark:hover:bg-ambar/15"
            : activa
              ? "border-highlight bg-highlight-soft hover:bg-highlight/15"
              : "border-border bg-card hover:border-highlight hover:bg-highlight-soft"
        }`}
      >
        <span
          aria-hidden="true"
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors ${
            activa
              ? ambar
                ? "border-ambar bg-ambar"
                : "border-highlight bg-highlight"
              : ambar
                ? "border-foreground/40 group-hover/op:border-ambar"
                : "border-foreground/40 group-hover/op:border-highlight"
          }`}
        >
          {activa && (
            <span
              className={`anim-llenar h-2 w-2 rounded-full ${ambar ? "bg-marino" : "bg-highlight-foreground"}`}
            />
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-bold leading-snug">{titulo}</span>
          <span className="block text-sm text-muted-foreground">{detalle}</span>
        </span>
        {hecha && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-highlight-soft px-2.5 py-1 text-xs font-bold text-highlight">
            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" /> Hecha
          </span>
        )}
        {mejor !== undefined && (
          <span className="shrink-0 text-sm font-bold tabular-nums text-success">
            Mejor {mejor} %
          </span>
        )}
      </button>
    );
  };

  const nombreSel =
    sel === "guiado" ? (diagnostico ? "Primer ensayo" : "Ensayo guiado") : `Prueba ${sel}`;

  return (
    <div className="max-w-5xl space-y-8">
      <header className="space-y-3">
        <h1 className="text-4xl sm:text-5xl">Ensayo de 60 preguntas</h1>
        <p className="max-w-[50ch] text-muted-foreground">
          Rinde la prueba como el día real: con reloj, sin ver las respuestas hasta el final. Al
          terminar ves tu hoja de respuestas y el resultado por eje.
        </p>
      </header>

      {pendiente && (
        <EnsayoPendiente s={pendiente} alRetomar={alRetomar} alDescartar={alDescartar} />
      )}

      <div role="radiogroup" aria-label="Qué ensayo rendir" className="space-y-3">
        {opcion(
          "guiado",
          diagnostico
            ? "Tu primer ensayo de 60 preguntas de distintos años"
            : "Tu próximo ensayo de 60 preguntas de distintos años",
          diagnostico
            ? "Mezcla de todos los años, repartida por eje como en la prueba"
            : `${previa.falladas} falladas con otro orden, ${previa.nuevas} nuevas${
                previa.repaso ? ` y ${previa.repaso} de repaso` : ""
              }`,
          "mixto",
        )}
        <div
          className={`rounded-2xl border-2 transition-colors ${
            sel !== "guiado"
              ? "border-ambar bg-ambar-soft dark:bg-card"
              : "border-ambar/40 bg-ambar-soft/60 hover:border-ambar hover:bg-ambar-soft dark:border-ambar/50 dark:bg-card dark:hover:bg-ambar/10"
          }`}
        >
          <button
            type="button"
            aria-expanded={abierto}
            className="flex w-full cursor-pointer items-center gap-4 p-4 text-left"
            onClick={() => setAbierto((a) => !a)}
          >
            <span
              aria-hidden="true"
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors ${
                sel !== "guiado" ? "border-ambar bg-ambar" : "border-ambar"
              }`}
            >
              {sel !== "guiado" && <span className="h-2 w-2 rounded-full bg-marino" />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-bold leading-snug">
                {sel === "guiado"
                  ? "Rendir una prueba oficial completa de un año"
                  : `Prueba oficial ${sel} seleccionada`}
              </span>
              <span className="block text-sm text-muted-foreground">
                {sel === "guiado"
                  ? `Elige un año entre ${c.anios[0]} y ${c.anios[c.anios.length - 1]}, tal como salió`
                  : "Toca para elegir otro año"}
              </span>
            </span>
            <span
              aria-hidden="true"
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ambar/30 text-xl leading-none text-ambar-ink transition-transform duration-300 ${abierto ? "rotate-45" : ""}`}
            >
              +
            </span>
          </button>
          <div
            inert={!abierto}
            className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${abierto ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
          >
            <div className="overflow-hidden">
              <div className="space-y-2 border-t border-ambar/40 p-3">
                {c.anios
                  .slice()
                  .reverse()
                  .map((y) =>
                    opcion(
                      y,
                      `Prueba ${y}`,
                      `${c.puntuables.filter((q) => q.y === y).length} preguntas oficiales`,
                      String(y),
                      "ambar",
                    ),
                  )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-4 rounded-2xl bg-sky p-5 sm:p-6">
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
          La prueba real dura 2 horas y 30 minutos para 60 preguntas: unos 2,5 minutos por cada una.
          Las incorrectas no restan puntos, así que responde todas antes de que termine el tiempo.
          Puedes cambiar de respuesta, guardar preguntas para volver y moverte con el mapa.
        </p>
        <Button
          variant="highlight"
          className="h-14 w-full rounded-xl text-base font-bold"
          onClick={() => (sel === "guiado" ? alEmpezarGuiado() : alEmpezarAnio(sel))}
        >
          <Play /> Comenzar ensayo
        </Button>
      </section>

      {ultimo && alVerUltimo && (
        <button
          type="button"
          onClick={alVerUltimo}
          className="group/ult flex w-full cursor-pointer items-center gap-4 rounded-2xl border-2 border-border bg-card p-4 text-left transition-colors hover:border-highlight hover:bg-highlight-soft"
        >
          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-highlight-soft text-highlight transition-colors group-hover/ult:bg-highlight group-hover/ult:text-highlight-foreground"
          >
            <ClipboardList className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-lg font-bold leading-snug">Ver mi último ensayo</span>
            <span className="block text-sm text-muted-foreground">
              {ultimo.correctas} de {ultimo.total} correctas ·{" "}
              {new Date(ultimo.fecha).toLocaleDateString("es-CL", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              })}{" "}
              · hoja de respuestas y revisión pregunta por pregunta
            </span>
          </span>
          <ArrowRight
            className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover/ult:translate-x-0.5 group-hover/ult:text-highlight"
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
}

function EnsayoPendiente({
  s,
  alRetomar,
  alDescartar,
}: {
  s: EnsayoEnCurso;
  alRetomar: () => void;
  alDescartar: () => void;
}) {
  const restante = segundosRestantes(s);
  const contestadas = Object.keys(s.resp).length;
  const nombre = s.origen.tipo === "anio" ? `Prueba ECEP ${s.origen.anio}` : "Ensayo de 60";
  return (
    <section
      aria-label="Ensayo en curso"
      className="space-y-3 rounded-2xl border-2 border-highlight/40 bg-sky p-5"
    >
      <p className="text-lg font-extrabold">Dejaste un ensayo sin terminar</p>
      <p className="text-sm leading-6">
        {nombre}: {contestadas} de {s.ids.length} respondidas.{" "}
        {restante > 0
          ? `Te quedan ${reloj(restante)}; el reloj siguió corriendo mientras no estabas.`
          : "Se acabó el tiempo; puedes ver tus resultados con lo que alcanzaste a responder."}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <Button variant="highlight" className="h-12 font-bold" onClick={alRetomar}>
          {restante > 0 ? "Continuar el ensayo" : "Ver mis resultados"}
        </Button>
        <Button variant="outline" className="h-12" onClick={alDescartar}>
          Descartarlo
        </Button>
      </div>
    </section>
  );
}

const SIGLAS_NIVEL: Record<string, string> = {
  "Enseñanza Básica": "EB",
  "Enseñanza Media": "EM",
  "Educación Especial": "EE",
  "Liceo Técnico Profesional": "EMTP",
};

/** La sigla del nivel (EB, EM, EE, EMTP) seguida del nombre, en una sola línea: «EB | Inglés, segundo ciclo». */
function EtiquetaEsp({ nivel, nombre }: { nivel: string; nombre: string }) {
  const sigla = SIGLAS_NIVEL[nivel];
  return (
    <>
      {sigla && (
        <>
          <span className="shrink-0 font-extrabold">{sigla}</span>
          <span className="h-4 w-px shrink-0 bg-highlight/40" aria-hidden="true" />
        </>
      )}
      <span className="truncate">{nombre}</span>
    </>
  );
}

function Rindiendo({
  origen,
  preguntas,
  ordenes,
  reanudar,
  esp,
  nombreEsp,
  nivelEsp,
  alTerminar,
  alCancelar,
}: Sesion & {
  esp: string;
  nombreEsp: string;
  nivelEsp: string;
  alTerminar: (
    r: Record<string, number>,
    segundos: number,
    tiempos: Record<string, number>,
  ) => void;
  alCancelar: () => void;
}) {
  const total = preguntas.length * SEGUNDOS_POR_PREGUNTA;
  useMarcarExamen();
  useEffect(() => {
    evento("ensayo_iniciado", { esp, preguntas: preguntas.length, retomado: !!reanudar });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Un ensayo retomado conserva su hora de término: el reloj siguió corriendo mientras estuvo cerrado.
  const fin = useRef(reanudar?.fin ?? Date.now() + total * 1000);
  const [restante, setRestante] = useState(() => (reanudar ? segundosRestantes(reanudar) : total));
  const [i, setI] = useState(() => Math.min(reanudar?.i ?? 0, preguntas.length - 1));
  usePrecargarImagenes(preguntas, i, 6);
  const [resp, setResp] = useState<Record<string, number>>(reanudar?.resp ?? {});
  const [marcas, setMarcas] = useState<Set<string>>(new Set(reanudar?.marcas ?? []));
  const [mapa, setMapa] = useState(false);
  const [confirmar, setConfirmar] = useState(false);

  // Segundos en cada pregunta: el tiempo corrido se le suma a la que estaba abierta.
  const tiempos = useRef<Record<string, number>>({ ...reanudar?.tiempos });
  const abierta = useRef(preguntas[Math.min(reanudar?.i ?? 0, preguntas.length - 1)]!.id);
  const desde = useRef(Date.now());
  const acumular = () => {
    const ahora = Date.now();
    tiempos.current[abierta.current] =
      (tiempos.current[abierta.current] ?? 0) + (ahora - desde.current) / 1000;
    desde.current = ahora;
  };

  const terminar = (agotado = false) => {
    acumular();
    const usados = Math.min(total, Math.round(total - (fin.current - Date.now()) / 1000));
    const redondeados: Record<string, number> = {};
    for (const [id, s] of Object.entries(tiempos.current)) {
      if (s >= 1) redondeados[id] = Math.round(s);
    }
    borrarSesion("ensayo", esp);
    alTerminar(resp, agotado ? total : usados, redondeados);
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

  // Cada cambio se guarda en el dispositivo para poder retomar si se cierra o se recarga la página.
  useEffect(() => {
    guardarSesion({
      tipo: "ensayo",
      esp,
      origen:
        origen.tipo === "anio"
          ? origen
          : {
              tipo: "guiado",
              etapa: origen.plan.etapa,
              falladas: origen.plan.falladas,
              nuevas: origen.plan.nuevas,
              repaso: origen.plan.repaso,
            },
      ids: preguntas.map((p) => p.id),
      ordenes,
      fin: fin.current,
      total,
      i,
      resp,
      marcas: [...marcas],
      tiempos: { ...tiempos.current },
      guardada: Date.now(),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, resp, marcas]);

  // Salir por cualquier camino (Atrás, un enlace, cerrar la pestaña) pide confirmación primero.
  const bloqueo = useBlocker({
    shouldBlockFn: () => true,
    enableBeforeUnload: true,
    withResolver: true,
  });

  useEffect(() => {
    acumular(); // el tiempo hasta ahora es de la pregunta anterior
    abierta.current = preguntas[i]!.id;
    window.scrollTo({ top: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  const q = preguntas[i]!;
  const contestadas = Object.keys(resp).length;
  const sinContestar = preguntas.length - contestadas;
  const sinRespuesta = preguntas.flatMap((p, idx) => (resp[p.id] === undefined ? [idx + 1] : []));
  const poco = restante <= 300;

  return (
    <div className="mx-auto max-w-5xl space-y-3">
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
        {nombreEsp && (
          <span
            className="ml-auto hidden min-w-0 max-w-[46%] items-center gap-2.5 rounded-full bg-highlight-soft py-1.5 pr-4 pl-3.5 text-base font-bold text-highlight sm:inline-flex md:absolute md:left-1/2 md:ml-0 md:-translate-x-1/2"
            title={`${nivelEsp} · ${nombreEsp}`}
          >
            <GraduationCap className="h-5 w-5 shrink-0" aria-hidden="true" />
            <EtiquetaEsp nivel={nivelEsp} nombre={nombreEsp} />
          </span>
        )}
        <Button
          variant="outline"
          size="sm"
          className={`ml-auto h-9 rounded-md ${nombreEsp ? "sm:ml-3 md:ml-auto" : ""}`}
          onClick={() => setMapa(true)}
        >
          <Grid3x3 /> Mapa
        </Button>
      </div>

      <AvisoSinConexion />

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        {nombreEsp && (
          <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-highlight-soft py-1 pr-3 pl-2.5 text-sm font-bold text-highlight sm:hidden">
            <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
            <EtiquetaEsp nivel={nivelEsp} nombre={nombreEsp} />
          </span>
        )}
        <p className="text-sm font-semibold text-muted-foreground">{nombreOrigen(origen)}</p>
      </div>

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
        className="mx-auto flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-border bg-card px-5 text-sm font-bold text-foreground transition-colors hover:border-highlight hover:bg-highlight-soft hover:text-highlight focus-visible:border-highlight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight/40 sm:w-auto sm:min-w-64"
      >
        <Flag className="h-4 w-4" aria-hidden="true" /> Terminar ensayo ahora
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
            Llena: respondida. Con un punto: marcada para revisar. Con aro: la pregunta en que
            estás.
          </p>
        </Modal>
      )}

      {confirmar && (
        <Modal titulo="¿Terminar el ensayo?" onCerrar={() => setConfirmar(false)}>
          {sinContestar > 0 ? (
            <>
              <div className="rounded-xl border-2 border-highlight bg-highlight-soft p-3.5 text-sm leading-6">
                <p className="font-extrabold">
                  {sinContestar === 1
                    ? "Tienes 1 pregunta sin responder"
                    : `Tienes ${sinContestar} preguntas sin responder`}
                </p>
                <p className="mt-1">
                  {sinContestar === 1 ? "Es la número " : "Son las números "}
                  <span className="font-bold">
                    {sinRespuesta.slice(0, 12).join(", ")}
                    {sinRespuesta.length > 12 ? "…" : ""}
                  </span>
                  . Las que dejes en blanco cuentan como incorrectas.
                </p>
                <p className="mt-1">
                  Puedes revisarlas en el mapa de preguntas: las que están sin responder aparecen
                  con el borde punteado.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmar(false);
                    setMapa(true);
                  }}
                  className="mx-auto mt-3 flex items-center gap-1.5 rounded-full bg-highlight px-4 py-2 text-sm font-bold text-highlight-foreground"
                >
                  <Grid3x3 className="h-4 w-4" aria-hidden="true" /> Ver mapa
                </button>
              </div>
              <p className="mt-3 text-sm leading-6">Te quedan {reloj(restante)} de tiempo.</p>
            </>
          ) : (
            <p className="text-sm leading-6">Respondiste todo y te quedan {reloj(restante)}.</p>
          )}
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
            onClick={() => {
              borrarSesion("ensayo", esp);
              evento("ensayo_abandonado", { esp });
              alCancelar();
            }}
            className="mt-4 block w-full text-center text-sm font-semibold text-destructive"
          >
            Abandonar sin guardar
          </button>
        </Modal>
      )}

      {bloqueo.status === "blocked" && (
        <ConfirmarSalida
          titulo="¿Seguro que quieres salir?"
          texto={`Tu ensayo queda guardado con ${contestadas} respuesta${contestadas === 1 ? "" : "s"}, pero el reloj sigue corriendo: te quedan ${reloj(restante)}. Puedes continuar desde la pantalla de Ensayo.`}
          seguir="Seguir rindiendo"
          salir="Salir por ahora"
          alSeguir={() => bloqueo.reset()}
          alSalir={() => bloqueo.proceed()}
        />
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
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={titulo}
    >
      <div className="max-h-[88vh] w-full max-w-lg overflow-y-auto sm:max-w-2xl sm:p-7 rounded-t-lg bg-card p-5 sm:rounded-lg">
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
  c,
  origen,
  preguntas,
  ordenes,
  respuestas,
  segundos,
  tiempos,
  vista,
  alSiguiente,
  alAnio,
  alReiniciar,
}: Sesion & {
  c: Contenido;
  respuestas: Record<string, number>;
  segundos: number;
  tiempos: Record<string, number>;
  /** Si se está volviendo a ver un ensayo ya guardado: no se guarda otra vez. */
  vista?: { fecha: number; anterior: EnsayoGuardado | undefined; aproximado?: boolean };
  alSiguiente: () => void;
  alAnio: (anio: number) => void;
  alReiniciar: () => void;
}) {
  const progresoTotal = useProgreso();
  const fechasEnsayos = progresoTotal.ensayos.map((e) => e.fecha);
  const progreso = delEspecialidad(progresoTotal, c.id);
  const hechos = useMemo(() => {
    const h = new Set<number>();
    for (const e of progreso.ensayos) if (typeof e.anio === "number") h.add(e.anio);
    if (origen.tipo === "anio") h.add(origen.anio);
    return h;
  }, [progreso.ensayos, origen]);
  const guardado = useRef(false);
  const [listo, setListo] = useState(false);
  const [xp, setXp] = useState(0);
  const [revisando, setRevisando] = useState<number | null>(null);
  const [soloErrores, setSoloErrores] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  // El ensayo anterior se lee antes de guardar este.
  const previo = useRef(vista ? vista.anterior : progreso.ensayos[0]);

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
    if (vista) {
      setListo(true);
      return;
    }
    // Las respondidas alimentan «Mis errores» y el dominio, sin sumar XP dos veces.
    for (const q of preguntas) {
      const r = respuestas[q.id];
      if (r !== undefined) registrarRespuesta(q.id, r, q.c, false);
    }
    setXp(
      guardarEnsayo({
        esp: c.id,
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
        tiempos,
        resp: respuestas,
        ...(Object.keys(ordenes).length ? { ordenes } : {}),
        porArea,
      }),
    );
    setListo(true);
  }, [preguntas, respuestas, origen, correctas, segundos, tiempos, porArea, c.id, vista, ordenes]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [revisando]);

  const previa = useMemo(() => (listo ? vistaPrevia(progreso, c) : null), [listo, progreso, c]);

  const veredicto =
    pct >= 80 ? "Excelente resultado" : pct >= 60 ? "Vas bien" : "A seguir practicando";
  const ordenadas = c.areas
    .filter((a) => porArea[a.id])
    .sort((a, b) => porArea[a.id]![0] / porArea[a.id]![1] - porArea[b.id]![0] / porArea[b.id]![1]);
  const peor = ordenadas[0];
  const diferencia = previo.current
    ? pct - Math.round((previo.current.correctas / previo.current.total) * 100)
    : null;

  const lista = soloErrores ? errores.map((e) => e.i) : preguntas.map((_, i) => i);

  const estimado = estimarPuntaje(correctas, preguntas.length);
  // Las que más tiempo se llevaron: si fueron correctas, igual dicen dónde se duda.
  const lentas = useMemo(
    () =>
      preguntas
        .map((q, i) => ({ q, i, t: tiempos[q.id] ?? 0 }))
        .filter((x) => x.t > 0)
        .sort((a, b) => b.t - a.t)
        .slice(0, 5),
    [preguntas, tiempos],
  );
  const idsLentas = new Set(lentas.slice(0, 3).map((x) => x.q.id));
  const porReforzar = ordenadas
    .filter((a) => porArea[a.id]![0] / porArea[a.id]![1] < 0.6)
    .slice(0, 4);
  const [filaAbierta, setFilaAbierta] = useState<string | null>(null);
  const [intento] = useState(() => progreso.ensayos.length + 1);
  const [fechaTexto] = useState(() =>
    new Date(vista?.fecha ?? Date.now()).toLocaleString("es-CL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
  );
  const riesgo = porReforzar.slice(0, 2);

  const abrirRevision = (desde: number, filtrar: boolean) => {
    setSoloErrores(filtrar);
    setRevisando(desde);
  };

  const alCompartir = async () => {
    const r = await compartir(
      `Saqué ${correctas}/${preguntas.length} (${pct} %) en un ensayo ECEP de ${c.specialty?.name ?? "mi especialidad"} en DeProfe!. ¿Te animas a practicar?`,
    );
    setAviso(r === "whatsapp" ? "Abrimos WhatsApp para que lo envíes." : null);
  };

  if (revisando !== null) {
    const pos = lista.indexOf(revisando);
    const q = preguntas[revisando]!;
    const r = respuestas[q.id];
    return (
      <div className="mx-auto max-w-5xl space-y-3">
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
      <section className="grid gap-x-12 gap-y-4 rounded-2xl bg-card p-5 sm:p-7 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-center lg:gap-x-10">
        <div className="space-y-4 lg:col-start-1 lg:row-start-1">
          <p className="text-sm text-muted-foreground">
            {nombreOrigen(origen)} · {fechaTexto} · {duracionLarga(segundos)}
          </p>
          <div className="flex items-center gap-4 sm:gap-5">
            <div
              className="relative h-24 w-24 shrink-0 sm:h-32 sm:w-32"
              role="img"
              aria-label={`${correctas} de ${preguntas.length} correctas`}
            >
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  strokeWidth="9"
                  className="stroke-border"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  strokeWidth="9"
                  strokeLinecap="round"
                  className="stroke-highlight"
                  strokeDasharray={`${(2 * Math.PI * 42 * cuenta) / Math.max(1, preguntas.length)} ${2 * Math.PI * 42}`}
                />
              </svg>
              <span className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                <span className="text-3xl font-extrabold tabular-nums tracking-tighter sm:text-5xl">
                  {cuenta}
                </span>
                <span className="mt-1 text-xs font-bold text-muted-foreground">
                  de {preguntas.length}
                </span>
              </span>
            </div>
            <div className="min-w-0 space-y-1.5">
              <h1 className="text-xl leading-tight sm:text-3xl">{veredicto}</h1>
              <p className="text-sm font-semibold text-muted-foreground">{pct} % correctas</p>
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
                    : `${diferencia > 0 ? "+" : ""}${diferencia} puntos respecto al anterior`}
                </p>
              )}
            </div>
          </div>

          <div className="rounded-xl bg-surface">
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div>
                <p className="text-xs text-muted-foreground">Puntaje estimado</p>
                <p className="text-3xl font-extrabold tabular-nums leading-tight">
                  {estimado.puntaje.toFixed(2).replace(".", ",")}
                </p>
              </div>
              <span className="rounded-full bg-highlight px-4 py-1.5 text-base font-extrabold text-highlight-foreground shadow-sm">
                Categoría {estimado.categoria}
              </span>
            </div>
            <dl className="grid grid-cols-3 divide-x divide-border border-t border-border">
              {[
                { t: "Correctas", v: String(correctas), c: "burbuja-ok" },
                { t: "Incorrectas", v: String(incorrectas), c: "burbuja-mal" },
                { t: "En blanco", v: String(enBlanco), c: "border-2 border-dashed border-input" },
              ].map((k) => (
                <div key={k.t} className="px-3 py-2.5 text-center">
                  <dd className="flex items-center justify-center gap-1.5 text-xl font-extrabold tabular-nums leading-tight">
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${k.c}`}
                      aria-hidden="true"
                    />
                    {k.v}
                  </dd>
                  <dt className="whitespace-nowrap text-xs font-semibold text-muted-foreground">
                    {k.t}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          {vista?.aproximado && (
            <p className="rounded-xl bg-surface px-3.5 py-3 text-sm leading-6 text-muted-foreground">
              Este ensayo se guardó antes de anotar lo que marcaste en cada pregunta, así que las
              que dejaste en blanco aparecen como incorrectas. Los próximos se guardan completos.
            </p>
          )}

          {riesgo.length > 0 && (
            <div className="rounded-xl bg-highlight-soft px-4 py-3.5 text-highlight">
              <p className="text-sm font-bold">Refuerza primero</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {riesgo.map((a) => (
                  <li
                    key={a.id}
                    className="rounded-full bg-card px-3 py-1 text-sm font-semibold text-foreground"
                  >
                    {a.nombre}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-4 rounded-2xl bg-surface p-4 sm:p-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:w-full lg:max-w-[34rem] lg:mt-28 lg:justify-self-center lg:self-start">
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
              <span className="burbuja-ok h-3.5 w-3.5 rounded-full" aria-hidden="true" /> Correcta
            </span>
            <span className="flex items-center gap-2">
              <span className="burbuja-mal h-3.5 w-3.5 rounded-full" aria-hidden="true" />{" "}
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
          <div className="grid gap-2.5">
            <Button variant="highlight" className="h-12 text-base font-bold" onClick={alSiguiente}>
              <RotateCcw /> Rendir otro ensayo de 60 mixto
            </Button>
            <Button
              variant="outline"
              className="h-11 text-sm font-semibold"
              disabled={errores.length === 0}
              onClick={() => abrirRevision(errores[0]!.i, true)}
            >
              Revisar mis errores ({errores.length})
            </Button>
          </div>
          {previa && (
            <p className="text-sm leading-6 text-muted-foreground">
              Trae {previa.falladas} que fallaste y {previa.nuevas} nuevas
              {previa.repaso ? `, más ${previa.repaso} de repaso` : ""}.
            </p>
          )}
          {c.anios.length > 0 && (
            <div className="space-y-2 pt-1">
              <p className="text-sm font-semibold">
                ¿Prefieres una prueba oficial completa de un año?
                {hechos.size > 0 && (
                  <span className="font-normal text-muted-foreground">
                    {" "}
                    Las que ya rendiste llevan una marca.
                  </span>
                )}
              </p>
              <div className="flex flex-wrap gap-2">
                {c.anios
                  .slice()
                  .reverse()
                  .map((y) => (
                    <Button
                      key={y}
                      variant="outline"
                      className={`h-10 px-4 text-sm font-semibold ${
                        hechos.has(y)
                          ? "border-highlight bg-highlight-soft text-highlight hover:bg-highlight/15"
                          : ""
                      }`}
                      onClick={() => alAnio(y)}
                    >
                      {hechos.has(y) && (
                        <Check className="text-highlight" strokeWidth={3} aria-label="Ya rendida" />
                      )}
                      Prueba {y}
                    </Button>
                  ))}
              </div>
            </div>
          )}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-1 text-base font-semibold">
            <button
              type="button"
              onClick={alCompartir}
              className="inline-flex items-center gap-2 underline underline-offset-4 hover:decoration-highlight hover:decoration-2"
            >
              <Share2 className="h-5 w-5" aria-hidden="true" /> Compartir mi resultado
            </button>
            <button
              type="button"
              onClick={alReiniciar}
              className="font-bold text-foreground underline decoration-highlight decoration-2 underline-offset-4 hover:text-highlight"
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

      <InvitacionRegistro origen="ensayo" exigirProgreso={false} />

      <section className="space-y-1 rounded-2xl bg-card p-5 sm:p-7">
        <h2 className="text-xl font-extrabold">Resultado por eje</h2>
        <ul>
          {ordenadas.map((a) => {
            const [ok, n] = porArea[a.id]!;
            const reforzar = riesgo.some((r) => r.id === a.id);
            return (
              <li
                key={a.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 border-b border-border py-3 text-sm md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_3.5rem_9.5rem]"
              >
                <span className="font-bold leading-snug">{a.nombre}</span>
                <span className="text-right tabular-nums text-muted-foreground md:order-3">
                  {ok} de {n}
                </span>
                <div className="col-span-2 h-1.5 overflow-hidden rounded-full bg-border md:order-2 md:col-span-1">
                  <div
                    className="h-full rounded-full transition-[width] duration-700"
                    style={{ width: `${(ok / n) * 100}%`, background: areaAccent(a.hue) }}
                  />
                </div>
                <p
                  className={`col-span-2 gap-4 font-semibold md:order-4 md:col-span-1 md:flex md:justify-end ${reforzar ? "flex" : "hidden"}`}
                >
                  {reforzar && (
                    <>
                      {c.hayFichas && (
                        <Link
                          to="/biblioteca"
                          search={{ eje: a.id }}
                          className="underline underline-offset-4 hover:decoration-highlight hover:decoration-2"
                        >
                          Estudiar
                        </Link>
                      )}
                      <Link
                        to="/practicar"
                        search={{ eje: a.id }}
                        className="underline underline-offset-4 hover:decoration-highlight hover:decoration-2"
                      >
                        Practicar
                      </Link>
                    </>
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <details className="group rounded-2xl bg-card p-5 sm:px-7">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xl font-extrabold">
          Dónde te demoraste más
          <ChevronDown
            className="h-5 w-5 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="mt-3 space-y-1">
          {lentas.length === 0 ? (
            <p className="py-2 text-sm text-muted-foreground">No hay tiempos registrados.</p>
          ) : (
            <ol>
              {lentas.map((x) => {
                const ok = respuestas[x.q.id] === x.q.c;
                return (
                  <li key={x.q.id} className="border-b border-border">
                    <button
                      type="button"
                      onClick={() => abrirRevision(x.i, false)}
                      className="flex w-full items-center gap-3 py-2.5 text-left text-sm hover:bg-surface"
                    >
                      <span className="min-w-[5.5rem] shrink-0 whitespace-nowrap font-extrabold tabular-nums">
                        {tiempoCorto(x.t)}
                      </span>
                      <span className="min-w-0 flex-1 leading-snug">
                        <strong>Pregunta {x.i + 1}</strong>
                        <span className="text-muted-foreground"> · {areaDe(x.q)?.corto}</span>
                      </span>
                      <span
                        className={`shrink-0 text-base font-bold ${ok ? "text-success" : "text-destructive"}`}
                      >
                        {respuestas[x.q.id] === undefined
                          ? "En blanco"
                          : ok
                            ? "Correcta"
                            : "Incorrecta"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      </details>

      <details className="group rounded-2xl bg-card p-5 sm:px-7">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xl font-extrabold">
          Cómo se calcula el puntaje estimado
          <ChevronDown
            className="h-5 w-5 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="mt-4 space-y-4 text-sm sm:text-base">
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {TRAMOS.map((t) => {
              const mia = t.categoria === estimado.categoria;
              return (
                <li
                  key={t.categoria}
                  className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border-2 px-4 py-3 ${
                    mia
                      ? "border-highlight bg-highlight-soft font-extrabold text-foreground"
                      : "border-border"
                  }`}
                >
                  <span className="flex items-center gap-2 font-bold">
                    Categoría {t.categoria}
                    {mia && (
                      <span className="rounded-full bg-highlight px-2.5 py-0.5 text-xs font-bold text-highlight-foreground">
                        Tu categoría
                      </span>
                    )}
                  </span>
                  <span
                    className={`tabular-nums ${mia ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    {t.desde === 0
                      ? `menos de ${t.hasta + 1} %`
                      : t.hasta === 100
                        ? `${t.desde} % o más`
                        : `${t.desde} a ${t.hasta} %`}
                    {" · "}
                    {t.nota[0].toFixed(2).replace(".", ",")} a{" "}
                    {t.nota[1].toFixed(2).replace(".", ",")}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="leading-6 text-muted-foreground">
            Con {pct} % de logro, tu puntaje estimado es{" "}
            <strong className="text-foreground">
              {estimado.puntaje.toFixed(2).replace(".", ",")}
            </strong>
            : se ubica entre el piso y el techo de la categoría {estimado.categoria}, según qué tan
            arriba quedaste dentro de su tramo. Es un resultado referencial de entrenamiento: la
            evaluación ECEP oficial usa sus propios procedimientos y puntos de corte.
          </p>
        </div>
      </details>

      <details className="group rounded-2xl bg-card p-5 sm:px-7">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xl font-extrabold">
          Revisión de preguntas ({preguntas.length})
          <ChevronDown
            className="h-5 w-5 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <ul className="mt-2">
          {preguntas.map((q, i) => {
            const r = respuestas[q.id];
            const estado = r === undefined ? "blanco" : r === q.c ? "ok" : "mal";
            const abierta = filaAbierta === q.id;
            const texto = (k: number | undefined) =>
              k === undefined
                ? "Sin responder"
                : k < 0
                  ? "Sin registro de lo que marcaste"
                  : q.m === "i"
                    ? `Alternativa ${LETRAS[k]}`
                    : (q.o?.[k] ?? "");
            return (
              <li key={q.id} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => setFilaAbierta(abierta ? null : q.id)}
                  aria-expanded={abierta}
                  className="flex w-full items-start gap-3 py-2.5 text-left hover:bg-surface"
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                      estado === "ok"
                        ? "bg-success text-success-foreground"
                        : estado === "mal"
                          ? "bg-destructive text-destructive-foreground"
                          : "border border-dashed border-input text-muted-foreground"
                    }`}
                  >
                    {estado === "ok" ? (
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-label="Correcta" />
                    ) : estado === "mal" ? (
                      <X className="h-3.5 w-3.5" strokeWidth={3} aria-label="Incorrecta" />
                    ) : (
                      <Minus className="h-3.5 w-3.5" aria-label="En blanco" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1 text-sm leading-snug">
                    <span className="flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
                      <strong className="text-foreground">Pregunta {i + 1}</strong>
                      <span>{areaDe(q)?.corto}</span>
                      {tiempos[q.id] !== undefined && (
                        <span className={idsLentas.has(q.id) ? "font-bold text-foreground" : ""}>
                          {tiempoCorto(tiempos[q.id]!)}
                        </span>
                      )}
                    </span>
                    <span className="mt-0.5 line-clamp-2 block">
                      {q.s ? textoPlano(q.s) : "Pregunta con imagen: ábrela para verla completa."}
                    </span>
                  </span>
                  <ChevronDown
                    className={`mt-1 h-4 w-4 shrink-0 transition-transform ${abierta ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {abierta && (
                  <div className="space-y-1.5 pb-3 pl-9 text-sm">
                    <p>
                      <span className="text-muted-foreground">Tu respuesta: </span>
                      <strong>{texto(r)}</strong>
                    </p>
                    {estado !== "ok" && (
                      <p>
                        <span className="text-muted-foreground">Respuesta correcta: </span>
                        <strong>{texto(q.c)}</strong>
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => abrirRevision(i, false)}
                      className="font-semibold underline underline-offset-4 hover:decoration-highlight hover:decoration-2"
                    >
                      Ver con la explicación
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </details>
      <Calificanos fechas={fechasEnsayos} especialidad={c.id} listo={listo && !vista} />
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
