import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Flag, Play, RotateCcw, Timer } from "lucide-react";
import { useEffect, useState } from "react";
import { getStudyContent, specialtySearch } from "@/data/catalog";
import { ContentEmpty } from "@/components/ContentEmpty";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/ensayo")({
  validateSearch: specialtySearch,
  head: () => ({
    meta: [
      { title: "Ensayo Cronometrado — KRENTIA · Logística TP" },
      {
        name: "description",
        content: "Simulación cronometrada de la prueba de conocimientos docentes en Logística TP.",
      },
      { property: "og:title", content: "Ensayo Cronometrado — KRENTIA" },
      {
        property: "og:description",
        content: "Rinde un ensayo con reloj, mapa de preguntas y diagnóstico por área.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EnsayoPage,
});

const LETTERS = ["A", "B", "C", "D"] as const;
const EXAM_SECONDS = 15 * 60;

function formatTime(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function EnsayoPage() {
  const { especialidad } = Route.useSearch();
  return (
    <Session key={especialidad ?? "logistica-tp"} specialtyId={especialidad ?? "logistica-tp"} />
  );
}

function Session({ specialtyId }: { specialtyId: string }) {
  const {
    specialty,
    questions: SAMPLE_QUESTIONS,
    areas: SYLLABUS_AREAS,
  } = getStudyContent(specialtyId);
  const [phase, setPhase] = useState<"intro" | "running" | "results">("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(EXAM_SECONDS);

  useEffect(() => {
    if (phase !== "running") return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setPhase("results");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const startExam = () => {
    setAnswers({});
    setFlagged({});
    setIndex(0);
    setSecondsLeft(EXAM_SECONDS);
    setPhase("running");
  };

  const current = SAMPLE_QUESTIONS[index];
  const total = SAMPLE_QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;

  if (!SAMPLE_QUESTIONS.length)
    return <ContentEmpty name={specialty?.name ?? "esta especialidad"} />;

  if (phase === "intro") {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-border bg-card p-6 text-center sm:p-8">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary">
          <Timer className="h-6 w-6" />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold sm:text-3xl">
          Ensayo de conocimientos docentes
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Simulación cronometrada con ejercicios de práctica de {specialty?.name}. Al finalizar
          verás tu rendimiento desglosado por eje.
        </p>

        <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl bg-muted/50 p-4 text-center">
          <div>
            <p className="font-display text-xl font-extrabold">{total}</p>
            <p className="text-xs text-muted-foreground">Preguntas</p>
          </div>
          <div>
            <p className="font-display text-xl font-extrabold">15 min</p>
            <p className="text-xs text-muted-foreground">Duración</p>
          </div>
          <div>
            <p className="font-display text-xl font-extrabold">70%</p>
            <p className="text-xs text-muted-foreground">Meta sugerida</p>
          </div>
        </div>

        <Button
          variant="ghost"
          type="button"
          onClick={startExam}
          className="btn-tactile mt-6 inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground"
        >
          <Play className="h-4 w-4" />
          Comenzar ensayo ahora
        </Button>
      </div>
    );
  }

  if (phase === "results") {
    const correctTotal = SAMPLE_QUESTIONS.filter((q) => answers[q.id] === q.correctIndex).length;
    const scorePct = Math.round((correctTotal / total) * 100);

    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <section className="rounded-3xl border border-border bg-card p-6 text-center sm:p-8">
          <CheckCircle2 className="mx-auto h-10 w-10 text-success" />
          <h1 className="mt-3 text-3xl font-extrabold">{scorePct}% de logro</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Respondiste correctamente {correctTotal} de {total} preguntas.
          </p>
          <Button
            variant="ghost"
            type="button"
            onClick={startExam}
            className="btn-tactile mt-5 inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground"
          >
            <RotateCcw className="h-4 w-4" />
            Rendir nuevo ensayo
          </Button>
        </section>

        <section className="space-y-3 rounded-3xl border border-border bg-card p-5 sm:p-6">
          <h2 className="text-lg font-bold">Diagnóstico por eje temático</h2>
          <div className="space-y-3">
            {SYLLABUS_AREAS.map((area) => {
              const areaQs = SAMPLE_QUESTIONS.filter((q) => q.areaId === area.id);
              const areaCorrect = areaQs.filter((q) => answers[q.id] === q.correctIndex).length;
              const pct = areaQs.length > 0 ? Math.round((areaCorrect / areaQs.length) * 100) : 0;
              return (
                <div key={area.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-foreground">{area.title}</span>
                    <span className="font-bold text-primary">
                      {areaCorrect}/{areaQs.length} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  if (!current) return null;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-bold text-foreground">
          <Timer className="h-4 w-4 text-primary" />
          <span>{formatTime(secondsLeft)}</span>
        </div>
        <span className="text-xs font-semibold text-muted-foreground">
          {answeredCount} de {total} respondidas
        </span>
        <Button
          variant="ghost"
          type="button"
          onClick={() => setPhase("results")}
          className="rounded-xl bg-secondary px-3.5 py-1.5 text-xs font-bold text-secondary-foreground hover:bg-secondary/80"
        >
          Finalizar ensayo
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {SAMPLE_QUESTIONS.map((q, idx) => {
          const isCurrent = idx === index;
          const isAnswered = answers[q.id] !== undefined;
          const isFlagged = flagged[q.id];
          return (
            <Button
              variant="ghost"
              key={q.id}
              type="button"
              onClick={() => setIndex(idx)}
              className={`relative flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold transition-colors ${
                isCurrent
                  ? "bg-primary text-primary-foreground"
                  : isAnswered
                    ? "bg-secondary text-secondary-foreground"
                    : "bg-card text-muted-foreground ring-1 ring-border"
              }`}
            >
              {idx + 1}
              {isFlagged && (
                <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-warning" />
              )}
            </Button>
          );
        })}
      </div>

      <section className="space-y-5 rounded-3xl border border-border bg-card p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wide text-primary">
            Pregunta {index + 1} · Ejercicio de práctica
          </span>
          <Button
            variant="ghost"
            type="button"
            onClick={() => setFlagged((prev) => ({ ...prev, [current.id]: !prev[current.id] }))}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold ${
              flagged[current.id]
                ? "bg-accent text-accent-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            <Flag className="h-3.5 w-3.5" />
            {flagged[current.id] ? "Marcada" : "Revisar luego"}
          </Button>
        </div>

        <h2 className="text-lg font-bold leading-snug text-foreground">{current.prompt}</h2>

        <div className="space-y-2.5">
          {current.options.map((option, optIdx) => {
            const isPicked = answers[current.id] === optIdx;
            return (
              <Button
                variant="ghost"
                key={option}
                type="button"
                onClick={() => setAnswers((prev) => ({ ...prev, [current.id]: optIdx }))}
                className={`flex h-auto w-full items-center justify-start gap-3.5 whitespace-normal rounded-2xl border-2 p-4 text-left text-sm font-medium transition-all ${
                  isPicked
                    ? "border-primary bg-secondary/60 text-foreground"
                    : "border-border bg-background hover:border-primary/40"
                }`}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-muted text-xs font-extrabold">
                  {LETTERS[optIdx]}
                </span>
                <span>{option}</span>
              </Button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-2">
          <Button
            variant="ghost"
            type="button"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="rounded-xl border border-border px-4 py-2 text-sm font-bold text-foreground disabled:opacity-40"
          >
            Anterior
          </Button>
          <Button
            variant="ghost"
            type="button"
            onClick={() => (index + 1 >= total ? setPhase("results") : setIndex((i) => i + 1))}
            className="btn-tactile rounded-xl bg-primary px-5 py-2 text-sm font-bold text-primary-foreground"
          >
            {index + 1 >= total ? "Entregar ensayo" : "Siguiente"}
          </Button>
        </div>
      </section>
    </div>
  );
}
