import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, CheckCircle2, ChevronDown, Zap } from "lucide-react";
import { useState } from "react";
import { SYLLABUS_AREAS } from "@/data/logistics-pilot";

export const Route = createFileRoute("/temario")({
  head: () => ({
    meta: [
      { title: "Temario 2018–2024 — RutaDocente · Logística TP" },
      {
        name: "description",
        content: "Ejes temáticos y fichas de estudio rápido para la evaluación docente en Logística TP.",
      },
      { property: "og:title", content: "Temario 2018–2024 — RutaDocente" },
      {
        property: "og:description",
        content: "Repasa los ejes clave de Logística TP antes de practicar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TemarioPage,
});

function TemarioPage() {
  const [selectedAreaId, setSelectedAreaId] = useState<string>(SYLLABUS_AREAS[0]?.id ?? "bodegas");
  const [openCardId, setOpenCardId] = useState<string | null>(SYLLABUS_AREAS[0]?.cards[0]?.id ?? null);

  const currentArea = SYLLABUS_AREAS.find((a) => a.id === selectedAreaId) ?? SYLLABUS_AREAS[0];

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Temario Logística TP</h1>
        <p className="text-sm text-muted-foreground">
          Contenidos consolidados de los temarios oficiales 2018–2024 con fichas breves de repaso.
        </p>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {SYLLABUS_AREAS.map((area) => {
          const active = area.id === selectedAreaId;
          return (
            <button
              key={area.id}
              type="button"
              onClick={() => {
                setSelectedAreaId(area.id);
                setOpenCardId(area.cards[0]?.id ?? null);
              }}
              className={`shrink-0 rounded-2xl border px-4 py-2.5 text-left text-sm font-bold transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-muted"
              }`}
            >
              {area.code}: {area.title.split(" ")[0]}
            </button>
          );
        })}
      </div>

      {currentArea && (
        <section className="space-y-5">
          <div className="rounded-3xl border border-border bg-card p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wide text-primary">
                  {currentArea.code} · {currentArea.weight} · {currentArea.yearsCovered}
                </span>
                <h2 className="text-xl font-bold text-foreground">{currentArea.title}</h2>
                <p className="text-sm text-muted-foreground">{currentArea.description}</p>
              </div>
              <Link
                to="/practicar"
                className="btn-tactile inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground"
              >
                <Zap className="h-4 w-4" />
                Practicar eje
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-muted-foreground">
              <BookOpen className="h-4 w-4 text-primary" />
              Fichas de estudio rápido
            </h3>

            {currentArea.cards.map((card) => {
              const isOpen = openCardId === card.id;
              return (
                <div key={card.id} className="overflow-hidden rounded-2xl border border-border bg-card">
                  <button
                    type="button"
                    onClick={() => setOpenCardId(isOpen ? null : card.id)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <div className="space-y-1">
                      <p className="font-display text-base font-bold text-foreground">{card.title}</p>
                      <p className="text-sm text-muted-foreground">{card.summary}</p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="space-y-4 border-t border-border bg-muted/35 p-5">
                      <ul className="space-y-2">
                        {card.keyPoints.map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-sm text-foreground">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs font-semibold text-muted-foreground">
                            Preguntado en:
                          </span>
                          {card.years.map((year) => (
                            <span
                              key={year}
                              className="rounded-lg bg-card px-2 py-0.5 text-xs font-bold text-foreground ring-1 ring-border"
                            >
                              {year}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}