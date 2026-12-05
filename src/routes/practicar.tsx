import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { useState } from "react";
import { getStudyContent, specialtySearch } from "@/data/catalog";
import { ContentEmpty } from "@/components/ContentEmpty";
import { Button } from "@/components/ui/button";
import { z } from "zod";

export const Route = createFileRoute("/practicar")({
  validateSearch: specialtySearch.extend({ eje: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Ejercicios — KRENTIA · Logística TP" },
      {
        name: "description",
        content: "Entrena con ejercicios por especialidad y retroalimentación inmediata.",
      },
      { property: "og:title", content: "Ejercicios — KRENTIA" },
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
  const { especialidad, eje } = Route.useSearch();
  return (
    <Session
      key={`${especialidad ?? "logistica-tp"}:${eje ?? "all"}`}
      specialtyId={especialidad ?? "logistica-tp"}
      initialAxis={eje}
    />
  );
}

function Session({
  specialtyId,
  initialAxis,
}: {
  specialtyId: string;
  initialAxis: string | undefined;
}) {
  const {
    specialty,
    questions: SAMPLE_QUESTIONS,
    areas: SYLLABUS_AREAS,
  } = getStudyContent(specialtyId);
  const [areaFilter, setAreaFilter] = useState<string>(
    SYLLABUS_AREAS.some((a) => a.id === initialAxis) ? (initialAxis ?? "all") : "all",
  );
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
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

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

  if (!SAMPLE_QUESTIONS.length)
    return <ContentEmpty name={specialty?.name ?? "esta especialidad"} />;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal">Ejercicios</h1>
          <p className="text-sm text-muted-foreground">{specialty?.name} · Material de práctica</p>
        </div>
        <div className="shrink-0">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-highlight-soft px-3 py-1.5 text-xs font-semibold text-highlight-foreground">
            Aciertos consecutivos: {streak}
          </span>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        <Button
          variant="ghost"
          type="button"
          onClick={() => resetSession("all")}
          className={`shrink-0 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            areaFilter === "all"
              ? "bg-primary text-primary-foreground"
              : "bg-card text-muted-foreground ring-1 ring-border hover:text-foreground"
          }`}
        >
          Todos los ejes
        </Button>
        {SYLLABUS_AREAS.map((area) => (
          <Button
            variant="ghost"
            key={area.id}
            type="button"
            onClick={() => resetSession(area.id)}
            className={`shrink-0 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              areaFilter === area.id
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground ring-1 ring-border hover:text-foreground"
            }`}
          >
            {area.code}
          </Button>
        ))}
      </div>

      {finished ? (
        <section className="border-y border-border py-8 text-center">
          <p className="text-xs font-semibold tracking-normal text-primary">Sesión completada</p>
          <h2 className="mt-2 text-3xl font-semibold">
            {correctCount} de {total} correctas
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Rendimiento del {pct}% en esta ronda de práctica.
          </p>
          <div className="mx-auto mt-5 h-2 w-full max-w-sm overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full rounded-full transition-all ${
                pct >= 70 ? "bg-success" : pct >= 40 ? "bg-warning" : "bg-destructive"
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <Button
            variant="default"
            type="button"
            onClick={() => resetSession(areaFilter)}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary h-11 px-6 text-sm font-semibold text-primary-foreground"
          >
            <RotateCcw className="h-4 w-4" />
            Volver a practicar
          </Button>
        </section>
      ) : current ? (
        <section className="space-y-5 rounded-lg border border-border bg-card p-5 sm:p-7">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
              <span>
                Pregunta {index + 1} de {total}
              </span>
              <span className="text-muted-foreground">Ejercicio de práctica</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${((index + 1) / total) * 100}%` }}
              />
            </div>
          </div>

          <h2 className="text-lg font-semibold leading-snug text-foreground sm:text-xl">
            {current.prompt}
          </h2>

          <div className="space-y-2.5">
            {current.options.map((option, optIdx) => {
              const isAnswered = selected !== null;
              const isCorrect = optIdx === current.correctIndex;
              const isPicked = optIdx === selected;

              let stateClasses =
                "border-border bg-background hover:border-primary/50 hover:bg-muted/40";
              if (isAnswered && isCorrect) {
                stateClasses = "border-success bg-success/10 text-foreground";
              } else if (isAnswered && isPicked && !isCorrect) {
                stateClasses = "border-destructive bg-destructive/10 text-foreground";
              }

              return (
                <Button
                  variant="ghost"
                  key={option}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelect(optIdx)}
                  className={`flex h-auto w-full items-center justify-start gap-3.5 whitespace-normal rounded-lg border-2 p-4 text-left text-sm font-medium text-foreground transition-all ${stateClasses}`}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary-soft text-xs font-semibold text-foreground">
                    {LETTERS[optIdx]}
                  </span>
                  <span className="flex-1">{option}</span>
                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
                  )}
                  {isAnswered && isPicked && !isCorrect && (
                    <XCircle className="h-5 w-5 shrink-0 text-destructive" />
                  )}
                </Button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="space-y-4 border-t border-border pt-5">
              <div className="rounded-md border-l-2 border-primary bg-surface px-4 py-3">
                <div className="space-y-1">
                  <p className="text-xs font-semibold tracking-normal text-foreground">
                    Explicación de la respuesta
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {current.explanation}
                  </p>
                </div>
              </div>
              <Button
                variant="default"
                type="button"
                onClick={handleNext}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary h-11 px-5 text-sm font-semibold text-primary-foreground"
              >
                {index + 1 >= total ? "Ver resultado final" : "Siguiente pregunta"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
}
