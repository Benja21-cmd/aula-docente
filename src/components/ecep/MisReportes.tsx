import { MOTIVOS, useReportes } from "@/lib/reportes";

/** Lista de los reportes hechos desde este dispositivo y si ya llegaron al equipo. */
export function MisReportes() {
  const lista = useReportes();
  if (!lista.length) return null;
  const motivo = (id: string) => MOTIVOS.find((m) => m.id === id)?.texto ?? id;
  return (
    <section
      id="reportes"
      aria-labelledby="rep-titulo"
      className="space-y-4 rounded-2xl bg-card p-5 sm:p-6"
    >
      <div>
        <h2 id="rep-titulo" className="text-2xl">
          Preguntas que reportaste
        </h2>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          Llegan solas al equipo de DeProfe!. Si alguno quedó pendiente por falta de conexión, se
          envía cuando vuelvas a abrir el sitio.
        </p>
      </div>
      <ul className="divide-y divide-border text-sm">
        {[...lista].reverse().map((r) => (
          <li key={r.pregunta} className="flex items-start justify-between gap-3 py-2.5">
            <div className="min-w-0">
              <p className="font-semibold">
                Prueba {r.anio}, pregunta {r.numero}
              </p>
              <p className="text-muted-foreground">
                {motivo(r.motivo)}
                {r.comentario ? `: ${r.comentario}` : ""}
              </p>
            </div>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                r.enviado ? "bg-mint text-mint-ink" : "bg-ambar-soft text-ambar-ink"
              }`}
            >
              {r.enviado ? "Enviado" : "Pendiente"}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
