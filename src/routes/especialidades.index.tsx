import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getStudyContent } from "@/data/catalog";
import { SPECIALTIES } from "@/data/specialties";
import { elegirEspecialidad, useEspecialidadActiva } from "@/lib/especialidad";

export const Route = createFileRoute("/especialidades/")({
  head: () => ({
    meta: [
      { title: "Especialidades docentes — KRENTIA" },
      {
        name: "description",
        content:
          "Encuentra tu especialidad y accede a sus temarios, ejercicios y ensayos en KRENTIA.",
      },
      { property: "og:title", content: "Especialidades docentes — KRENTIA" },
      { property: "og:description", content: "Preparación por especialidad y nivel educativo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SpecialtiesPage,
});
function SpecialtiesPage() {
  const actual = useEspecialidadActiva();
  const navigate = useNavigate();
  const activas = SPECIALTIES.filter((s) => s.active);
  const pendientes = SPECIALTIES.filter((s) => !s.active);

  const estudiar = (id: string) => {
    elegirEspecialidad(id);
    void navigate({ to: "/" });
  };

  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <h1 className="text-4xl sm:text-5xl">Elige qué vas a estudiar</h1>
        <p className="max-w-[52ch] text-muted-foreground">
          Cada especialidad tiene sus propias preguntas, sus ensayos y su progreso. Puedes cambiar
          cuando quieras: lo que avances en una no se mezcla con la otra.
        </p>
      </header>

      <ul className="grid gap-5 md:grid-cols-2">
        {activas.map((s) => {
          const c = getStudyContent(s.id);
          const esActual = s.id === actual;
          const resumen = s.resumen ?? {
            preguntas: c.puntuables.length,
            desde: c.anios[0] ?? 0,
            hasta: c.anios[c.anios.length - 1] ?? 0,
            ejes: c.areas.length,
          };
          return (
            <li
              key={s.id}
              className={`flex flex-col gap-5 rounded-2xl border-2 p-6 ${
                esActual ? "border-highlight bg-highlight-soft" : "border-transparent bg-card"
              }`}
            >
              <div className="space-y-1">
                <h2 className="text-2xl leading-tight sm:text-3xl">{s.name}</h2>
                <p className="text-sm text-muted-foreground">{s.level}</p>
              </div>
              <p className="text-sm leading-6">
                {resumen.preguntas} preguntas oficiales de las pruebas {resumen.desde} a{" "}
                {resumen.hasta}, en {resumen.ejes} ejes.
                {c.hayFichas ? " Con fichas de estudio y explicación de cada pregunta." : ""}
              </p>
              <div className="mt-auto flex items-center gap-4">
                <Button
                  variant={esActual ? "outline" : "highlight"}
                  className="h-11 rounded-xl"
                  onClick={() => estudiar(s.id)}
                >
                  {esActual ? "Seguir con esta" : "Estudiar esta especialidad"} <ArrowRight />
                </Button>
                {esActual && (
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                    <Check className="h-4 w-4" aria-hidden="true" /> La estás estudiando
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {pendientes.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl">Próximamente</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {pendientes.map((s) => (
              <li key={s.id} className="flex flex-col gap-1 rounded-2xl bg-lilac p-4">
                <span className="font-serif text-lg font-medium">{s.name}</span>
                <span className="text-sm text-lilac-ink">{s.level}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
