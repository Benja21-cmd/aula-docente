import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useState } from "react";
import { getStudyContent, specialtySearch } from "@/data/catalog";
import { ContentEmpty } from "@/components/ContentEmpty";
import { Button } from "@/components/ui/button";
import { z } from "zod";

export const Route = createFileRoute("/temario")({
  validateSearch: specialtySearch.extend({
    eje: z.string().optional(),
    ficha: z.string().optional(),
  }),
  head: () => ({
    meta: [
      { title: "Temario de estudio — KRENTIA · Logística TP" },
      {
        name: "description",
        content: "Ejes temáticos y fichas de estudio para la evaluación docente en Logística TP.",
      },
      { property: "og:title", content: "Temario de estudio — KRENTIA" },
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
  const { especialidad, eje, ficha } = Route.useSearch();
  return (
    <TemarioContent
      key={`${especialidad ?? "logistica-tp"}:${eje ?? ""}:${ficha ?? ""}`}
      specialtyId={especialidad ?? "logistica-tp"}
      initialArea={eje}
      initialCard={ficha}
    />
  );
}

function TemarioContent({
  specialtyId,
  initialArea,
  initialCard,
}: {
  specialtyId: string;
  initialArea: string | undefined;
  initialCard: string | undefined;
}) {
  const { specialty, areas: SYLLABUS_AREAS } = getStudyContent(specialtyId);
  const [selectedAreaId, setSelectedAreaId] = useState<string>(
    initialArea ?? SYLLABUS_AREAS[0]?.id ?? "bodegas",
  );
  const [openCardId, setOpenCardId] = useState<string | null>(
    initialCard ?? SYLLABUS_AREAS[0]?.cards[0]?.id ?? null,
  );

  const currentArea = SYLLABUS_AREAS.find((a) => a.id === selectedAreaId) ?? SYLLABUS_AREAS[0];

  if (!SYLLABUS_AREAS.length) return <ContentEmpty name={specialty?.name ?? "esta especialidad"} />;

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-normal sm:text-3xl">
          Temario de {specialty?.name}
        </h1>
        <p className="text-sm text-muted-foreground">Material de estudio · {specialty?.level}</p>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {SYLLABUS_AREAS.map((area) => {
          const active = area.id === selectedAreaId;
          return (
            <Button
              variant="ghost"
              key={area.id}
              type="button"
              onClick={() => {
                setSelectedAreaId(area.id);
                setOpenCardId(area.cards[0]?.id ?? null);
              }}
              className={`shrink-0 h-auto rounded-lg border px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-primary-soft"
              }`}
            >
              {area.code}: {area.title.split(" ")[0]?.replace(/[,.;:]/g, "") ?? ""}
            </Button>
          );
        })}
      </div>

      {currentArea && (
        <section className="space-y-5">
          <div className="border-y border-border py-6">
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <div className="space-y-1">
                <span className="inline-block rounded bg-primary-soft px-2 py-0.5 text-xs font-semibold text-primary">
                  {currentArea.code}
                </span>
                <h2 className="text-xl font-semibold text-foreground">{currentArea.title}</h2>
                <p className="text-sm text-muted-foreground">{currentArea.description}</p>
              </div>
              <Button asChild className="h-10 justify-self-start">
                <Link to="/practicar" search={{ especialidad: specialtyId, eje: currentArea.id }}>
                  <ArrowRight className="h-4 w-4" />
                  Practicar eje
                </Link>
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-normal text-muted-foreground">
              Fichas de estudio
            </h3>

            {currentArea.cards.map((card) => {
              const isOpen = openCardId === card.id;
              return (
                <div
                  key={card.id}
                  className="overflow-hidden rounded-lg border border-border bg-card"
                >
                  <Button
                    variant="ghost"
                    type="button"
                    onClick={() => setOpenCardId(isOpen ? null : card.id)}
                    className="flex h-auto w-full items-center justify-between gap-4 whitespace-normal p-5 text-left"
                  >
                    <div className="space-y-1">
                      <p className="font-display text-base font-semibold text-foreground">
                        {card.title}
                      </p>
                      <p className="text-sm text-muted-foreground">{card.summary}</p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Button>

                  {isOpen && (
                    <div className="space-y-4 border-t border-border bg-surface p-5">
                      <ul className="space-y-2">
                        {card.keyPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-foreground"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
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
