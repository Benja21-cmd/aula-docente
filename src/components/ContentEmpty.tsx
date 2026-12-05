import { Link } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContentEmpty({ name }: { name: string }) {
  return (
    <section className="py-12 text-center space-y-4">
      <BookOpen className="mx-auto h-10 w-10 text-muted-foreground" />
      <h2 className="text-xl font-bold">Contenido pendiente de publicación</h2>
      <p className="mx-auto max-w-md text-sm text-muted-foreground">
        Todavía no hay temarios ni preguntas publicados para {name}.
      </p>
      <Button asChild variant="outline">
        <Link to="/especialidades">Explorar especialidades</Link>
      </Button>
    </section>
  );
}
