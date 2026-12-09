import { Check, Loader2, Search } from "lucide-react";
import { useEffect, useId, useMemo, useState } from "react";
import { campo } from "@/components/estilosRegistro";
import {
  buscar,
  cargarDirectorio,
  rbdConDigito,
  type Directorio,
  type Establecimiento,
} from "@/lib/establecimientos";

const EJEMPLOS = ["1-9", "liceo penco"];

/**
 * Elegir un colegio del Directorio Oficial del Mineduc por RBD (con o sin dígito verificador) o por
 * nombre y comuna. Confirma al instante qué colegio es y avisa si el RBD no existe o está mal escrito.
 */
export function ColegioBuscador({
  colegio,
  setColegio,
  manual,
  setManual,
  conEjemplos = false,
}: {
  colegio: Establecimiento | null;
  setColegio: (e: Establecimiento | null) => void;
  manual: string;
  setManual: (t: string) => void;
  /** Muestra atajos para probar el buscador y la línea que confirma que el listado cargó. */
  conEjemplos?: boolean;
}) {
  const [dir, setDir] = useState<Directorio | null>(null);
  const [falla, setFalla] = useState(false);
  const [q, setQ] = useState("");
  const [aMano, setAMano] = useState(Boolean(manual) && !colegio);
  const id = useId();

  useEffect(() => {
    let vivo = true;
    cargarDirectorio()
      .then((d) => vivo && setDir(d))
      .catch(() => vivo && setFalla(true));
    return () => {
      vivo = false;
    };
  }, []);

  const hallado = useMemo(() => (dir ? buscar(dir, q) : null), [dir, q]);

  if (colegio) {
    return (
      <div className="rounded-2xl bg-mint p-4">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success text-white">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="font-serif text-lg font-medium leading-snug">{colegio.nombre}</p>
            <p className="mt-0.5 text-sm text-mint-ink">
              {colegio.comuna} · {colegio.region} · {colegio.dependencia}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-mint-ink">
              RBD {rbdConDigito(colegio)}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setColegio(null);
            setQ("");
          }}
          className="mt-3 text-sm font-semibold text-foreground underline underline-offset-4"
        >
          No es este colegio
        </button>
      </div>
    );
  }

  if (aMano) {
    return (
      <div>
        <label className="block text-sm font-semibold" htmlFor={`${id}-manual`}>
          Nombre de tu colegio
        </label>
        <input
          id={`${id}-manual`}
          value={manual}
          onChange={(e) => setManual(e.target.value)}
          maxLength={120}
          placeholder="Ej. Liceo Bicentenario de Penco"
          className={`${campo} mt-2`}
        />
        <button
          type="button"
          onClick={() => {
            setManual("");
            setAMano(false);
          }}
          className="mt-2 text-sm font-semibold underline underline-offset-4"
        >
          Volver a buscar por RBD o nombre
        </button>
      </div>
    );
  }

  return (
    <div>
      <label className="block text-sm font-semibold" htmlFor={`${id}-q`}>
        Busca por RBD o por nombre
      </label>
      <div className="relative mt-2">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          id={`${id}-q`}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          inputMode="search"
          autoComplete="off"
          placeholder="Ej. 4821 o liceo técnico Penco"
          className={`${campo} pl-10`}
        />
      </div>

      <div aria-live="polite" className="mt-3 min-h-12">
        {falla && (
          <p className="text-sm text-muted-foreground">
            No pudimos cargar el listado de colegios. Puedes escribir el nombre a mano.
          </p>
        )}
        {!dir && !falla && (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Cargando el listado oficial…
          </p>
        )}
        {dir && conEjemplos && !q && (
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
            <Check className="h-4 w-4 text-success" aria-hidden="true" />
            Listado oficial {dir.agno} cargado: {dir.total.toLocaleString("es-CL")} colegios.
            <span>Prueba con</span>
            {EJEMPLOS.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setQ(e)}
                className="rounded-full border border-border bg-card px-2.5 py-0.5 text-xs font-semibold text-foreground hover:border-foreground/40"
              >
                {e}
              </button>
            ))}
          </p>
        )}
        {hallado?.dvIncorrecto && (
          <p className="text-sm text-destructive">
            El RBD {hallado.dvIncorrecto.rbd} existe, pero el dígito después del guion no coincide.
            Revísalo o busca por nombre.
          </p>
        )}
        {hallado && hallado.resultados.length > 0 && (
          <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border">
            {hallado.resultados.map((e) => (
              <li key={e.rbd}>
                <button
                  type="button"
                  onClick={() => setColegio(e)}
                  className="block w-full px-4 py-3 text-left transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-hidden"
                >
                  <span className="block text-sm font-semibold leading-snug">{e.nombre}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {e.comuna} · {e.dependencia} · RBD {rbdConDigito(e)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {dir &&
          q.trim().length >= 2 &&
          hallado?.resultados.length === 0 &&
          !hallado.dvIncorrecto && (
            <p className="text-sm text-muted-foreground">
              No encontramos ese RBD ni ese nombre en el listado oficial.
            </p>
          )}
      </div>
      <button
        type="button"
        onClick={() => setAMano(true)}
        className="mt-1 text-sm font-semibold underline underline-offset-4"
      >
        No lo encuentro
      </button>
    </div>
  );
}
