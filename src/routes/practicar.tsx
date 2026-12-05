import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Flame, Lightbulb, RotateCcw, XCircle } from "lucide-react";
import { useState } from "react";
import { SAMPLE_QUESTIONS, SYLLABUS_AREAS } from "@/data/logistics-pilot";

export const Route = createFileRoute("/practicar")({
  head: () => ({
    meta: [
      { title: "Práctica Ágil — RutaDocente · Logística TP" },
      {
        name: "description",
        content: "Entrena con preguntas de pruebas docentes 2018–2024 y retroalimentación inmediata.",
      },
      { property: "og:title", content: "Práctica Ágil — RutaDocente" },
      {
        property: "og:description",
        content: "Responde ejercicios con alternativas y revisa la explicación al instante.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PracticarPage,
});

const LETTERS = ["A", "B", "C", "D"] as const;

function PracticarPage() {
  const [areaFilter, setAreaFilter] = useState<string>("all");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions =
    areaFilter === "all"
      ? SAMPLE_QUESTIONS
      : SAMPLE_QUESTIONS.filter((q) => q.areaId === areaFilter);

  const current = questions[index];
  const total = questions.length;

  const resetSession = (nextFilter = areaFilter) => {
    setAreaFilter(nextFilter);
    setIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setStreak(0);
    setFinished(false);
  };

  const handleSelect = (optionIndex: number) => {
    if (selected !== null || !current) return;
    setSelected(optionIndex);
    if (optionIndex === current.correctIndex) {
      setCorrectCount((c) => c + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (index + 1 >= total) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Práctica ágil</h1>
          <p className="text-sm text-muted-foreground">Corrección inmediata · Piloto Logística TP</p>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-xs font-bold text-accent-foreground">
          <Flame className="h-4 w-4 text-warning" />
          Racha: {streak}
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => resetSession("all")}
          className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
            areaFilter === "all"
              ? "bg-primary text-primary-foreground"
              : "bg-card text-muted-foreground ring-1 ring-border hover:text-foreground"
          }`}
        >
          Todos los ejes
        </button>
        {SYLLABUS_AREAS.map((area) => (
          <button
            key={area.id}
            type="button"
            onClick={() => resetSession(area.id)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              areaFilter === area.id
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground ring-1 ring-border hover:text-foreground"
            }`}
          >
            {area.code}
          </button>
        ))}
      </div>

      {finished ? (
        <section className="rounded-3xl border border-border bg-card p-6 text-center sm:p-8">
          <p className="text-xs font-bold uppercase tracking-wide text-primary">Sesión completada</p>
          <h2 className="mt-2 text-3xl font-extrabold">
            {correctCount} de {total} correctas
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Rendimiento del {total > 0 ? Math.round((correctCount / total) * 100) : 0}% en esta ronda de
            práctica.
          </p>
          <button
            type="button"
            onClick={() => resetSession(areaFilter)}
            className="btn-tactile mt-6 inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"
          >
            <RotateCcw className="h-4 w-4" />
            Volver a practicar
          </button>
        </section>
      ) : current ? (
        <section className="space-y-5 rounded-3xl border border-border bg-card p-5 sm:p-7">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
              <span>
                Pregunta {index + 1} de {total}
              </span>
              <span className="rounded-lg bg-secondary px-2.5 py-1 text-secondary-foreground">
                Prueba {current.year}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${((index + 1) / total) * 100}%` }}
              />
            </div>
          </div>

          <h2 className="text-lg font-bold leading-snug text-foreground sm:text-xl">{current.prompt}</h2>

          <div className="space-y-2.5">
            {current.options.map((option, optIdx) => {
              const isAnswered = selected !== null;
              const isCorrect = optIdx === current.correctIndex;
              const isPicked = optIdx === selected;

              let stateClasses = "border-border bg-background hover:border-primary/50 hover:bg-muted/40";
              if (isAnswered && isCorrect) {
                stateClasses = "border-success bg-success/10 text-foreground";
              } else if (isAnswered && isPicked && !isCorrect) {
                stateClasses = "border-destructive bg-destructive/10 text-foreground";
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelect(optIdx)}
                  className={`flex w-full items-center gap-3.5 rounded-2xl border-2 p-4 text-left text-sm font-medium transition-all ${stateClasses}`}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-muted text-xs font-extrabold text-foreground">
                    {LETTERS[optIdx]}
                  </span>
                  <span className="flex-1">{option}</span>
                  {isAnswered && isCorrect && <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />}
                  {isAnswered && isPicked && !isCorrect && (
                    <XCircle className="h-5 w-5 shrink-0 text-destructive" />
                  )}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="space-y-4 rounded-2xl border border-border bg-muted/50 p-4">
              <div className="flex items-start gap-3">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wide text-foreground">
                    Explicación pedagógica
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{current.explanation}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="btn-tactile flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
              >
                {index + 1 >= total ? "Ver resultado final" : "Siguiente pregunta"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
}