import { MOTIVOS, REPORTES_AUTOMATICOS, useReportes } from "@/lib/reportes";
import { EnviarReportes } from "@/components/ecep/EnviarReportes";

/** Lista de los reportes hechos desde este dispositivo y cuáles faltan por mandar. */
export function MisReportes() {
  const lista = useReportes();
  if (!lista.length) return null;
  const faltan = lista.filter((r) => !r.enviado && !r.compartido);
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
          {REPORTES_AUTOMATICOS
            ? "Los reportes llegan solos al equipo. Aquí ves cuáles hiciste."
            : faltan.length
              ? `Faltan por mandar ${faltan.length}. Mándalos juntos con un toque y los revisamos.`
              : "Ya mandaste todos tus reportes. Gracias por ayudarnos a corregir."}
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
                r.enviado || r.compartido ? "bg-mint text-mint-ink" : "bg-ambar-soft text-ambar-ink"
              }`}
            >
              {r.enviado ? "Enviado" : r.compartido ? "Mandado" : "Por mandar"}
            </span>
          </li>
        ))}
      </ul>
      {!REPORTES_AUTOMATICOS && <EnviarReportes lista={faltan} />}
    </section>
  );
}
