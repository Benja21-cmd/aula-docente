import type { Contenido } from "@/data/catalog";

/** Cuántas preguntas de cada eje salieron en cada año: cuanto más oscura la casilla, más pesó ese eje. */
export function MapaPeso({ c }: { c: Contenido }) {
  const { areas, puntuables: PUNTUABLES, anios: ANIOS } = c;
  const conteo = (area: string, anio: number) =>
    PUNTUABLES.filter((q) => q.a === area && q.y === anio).length;
  const maximo = Math.max(...areas.flatMap((a) => ANIOS.map((y) => conteo(a.id, y))), 1);
  const totales = areas.map((a) => PUNTUABLES.filter((q) => q.a === a.id).length);
  const mayor = totales.indexOf(Math.max(...totales));

  return (
    <section aria-labelledby="matriz-titulo" className="space-y-3">
      <h2 id="matriz-titulo" className="sr-only">
        Preguntas por eje y año
      </h2>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-xs font-bold text-muted-foreground">
              <th scope="col" className="px-4 py-3 text-left font-bold">
                Eje
              </th>
              {ANIOS.map((y) => (
                <th key={y} scope="col" className="px-1 py-3 text-center font-bold tabular-nums">
                  <span className="sm:hidden">{String(y).slice(2)}</span>
                  <span className="hidden sm:inline">{y}</span>
                </th>
              ))}
              <th scope="col" className="px-4 py-3 text-right font-bold">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {areas.map((a, i) => (
              <tr key={a.id} className="border-t border-border">
                <th scope="row" className="px-4 py-2 text-left font-semibold leading-snug">
                  <span className="flex items-center gap-2">
                    {i === mayor && (
                      <span
                        aria-label="Eje con más preguntas"
                        title="Eje con más preguntas"
                        className="h-2.5 w-2.5 shrink-0 rounded-full bg-ambar"
                      />
                    )}
                    <span className="sm:hidden">{a.corto}</span>
                    <span className="hidden sm:inline">{a.nombre}</span>
                  </span>
                </th>
                {ANIOS.map((y) => {
                  const n = conteo(a.id, y);
                  const fuerza = Math.round((n / maximo) * 100);
                  return (
                    <td key={y} className="p-1">
                      <span
                        className={`mx-auto flex h-10 min-w-8 items-center justify-center rounded-lg text-sm font-bold tabular-nums ${
                          fuerza > 55 ? "text-highlight-foreground" : "text-foreground"
                        }`}
                        style={{
                          background:
                            n === 0
                              ? "transparent"
                              : `color-mix(in oklab, var(--highlight) ${Math.max(fuerza, 10)}%, var(--card))`,
                        }}
                      >
                        {n}
                      </span>
                    </td>
                  );
                })}
                <td className="px-4 py-2 text-right font-bold tabular-nums">{totales[i]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
