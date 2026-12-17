import { createFileRoute, Link } from "@tanstack/react-router";
import { Construction } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, follow" },
      { title: "Dp news — DeProfe!" },
      {
        name: "description",
        content: "Dp news, la sección de novedades de DeProfe!, en construcción.",
      },
      { property: "og:title", content: "Dp news — DeProfe!" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  return (
    <section className="flex max-w-xl flex-col items-start gap-5 rounded-3xl bg-card p-6 sm:p-8">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-highlight-soft text-highlight">
        <Construction className="h-7 w-7" aria-hidden="true" />
      </span>
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl">Dp news</h1>
        <p className="text-lg font-semibold">Página en construcción</p>
        <p className="text-muted-foreground">Estamos trabajando en esta sección.</p>
      </div>
      <Button asChild variant="highlight" className="h-12 px-6 font-bold">
        <Link to="/">Ir al resumen</Link>
      </Button>
    </section>
  );
}
