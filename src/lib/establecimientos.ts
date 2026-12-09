import { conBase } from "@/lib/base";

/**
 * Directorio oficial de establecimientos del Mineduc (public/data/establecimientos.json).
 * Se descarga recién cuando alguien abre el registro, no con el resto del sitio.
 */
export interface Establecimiento {
  rbd: number;
  /** Dígito verificador del RBD. */
  dv: string;
  nombre: string;
  comuna: string;
  region: string;
  dependencia: string;
}

type Fila = [rbd: number, dv: string, nombre: string, comuna: number, dependencia: number];

interface Crudo {
  agno: number;
  regiones: Record<string, string>;
  comunas: string[];
  comunaReg: number[];
  datos: Fila[];
}

const DEPENDENCIAS: Record<number, string> = {
  1: "Municipal",
  2: "Particular subvencionado",
  3: "Particular pagado",
  4: "Administración delegada",
  5: "Servicio Local de Educación",
};

export interface Directorio {
  agno: number;
  total: number;
  porRbd: Map<number, Establecimiento>;
  /** Texto normalizado (nombre y comuna) de cada establecimiento, para buscar por palabras. */
  indice: { e: Establecimiento; texto: string; nombreNorm: string }[];
}

/** Minúsculas, sin tildes ni signos: "Ñuñoa" y "nunoa" se encuentran entre sí. */
export function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const MINUSCULAS = new Set(["de", "del", "la", "las", "los", "el", "y", "e", "en", "a", "al"]);
const ABREVIATURAS: Record<string, string> = {
  "esc.": "Escuela",
  esc: "Escuela",
  "col.": "Colegio",
  "lic.": "Liceo",
  "ed.": "Educación",
};
const SIGLAS = new Set(["tp", "ii", "iii", "iv", "ie", "cem", "cfp", "dr", "dra"]);

/** "ESC. PEDRO VICENTE GUTIERREZ" → "Escuela Pedro Vicente Gutierrez". */
export function titulo(texto: string): string {
  return texto
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((p, i) => {
      const abre = ABREVIATURAS[p];
      if (abre) return abre;
      if (SIGLAS.has(p)) return p.toUpperCase();
      if (i > 0 && MINUSCULAS.has(p)) return p;
      return p.charAt(0).toUpperCase() + p.slice(1);
    })
    .join(" ");
}

export function construirDirectorio(crudo: Crudo): Directorio {
  const porRbd = new Map<number, Establecimiento>();
  const indice: Directorio["indice"] = [];
  for (const [rbd, dv, nombre, c, dep] of crudo.datos) {
    const e: Establecimiento = {
      rbd,
      dv,
      nombre: titulo(nombre),
      comuna: titulo(crudo.comunas[c] ?? ""),
      region: crudo.regiones[String(crudo.comunaReg[c] ?? "")] ?? "",
      dependencia: DEPENDENCIAS[dep] ?? "",
    };
    porRbd.set(rbd, e);
    indice.push({ e, texto: normalizar(`${nombre} ${e.comuna}`), nombreNorm: normalizar(nombre) });
  }
  return { agno: crudo.agno, total: crudo.datos.length, porRbd, indice };
}

let carga: Promise<Directorio> | null = null;

/** Descarga el directorio una sola vez; si falla, el siguiente intento vuelve a probar. */
export function cargarDirectorio(): Promise<Directorio> {
  if (!carga) {
    carga = fetch(conBase("/data/establecimientos.json"))
      .then((r) => {
        if (!r.ok) throw new Error(`Directorio: HTTP ${r.status}`);
        return r.json() as Promise<Crudo>;
      })
      .then(construirDirectorio)
      .catch((error) => {
        carga = null;
        throw error;
      });
  }
  return carga;
}

export interface ResultadoBusqueda {
  resultados: Establecimiento[];
  /** El RBD existe pero el dígito verificador escrito no coincide: probablemente un error de tipeo. */
  dvIncorrecto: Establecimiento | null;
}

const VACIO: ResultadoBusqueda = { resultados: [], dvIncorrecto: null };

/**
 * Busca por RBD ("1234" o "1234-5") o por palabras del nombre y la comuna ("liceo tecnico penco").
 * Cada palabra escrita debe aparecer; se priorizan los nombres que empiezan igual.
 */
export function buscar(dir: Directorio, consulta: string, limite = 8): ResultadoBusqueda {
  const q = consulta.trim();
  if (q.length < 2 && !/^\d$/.test(q)) return VACIO;

  const comoRbd = /^(\d{1,6})(?:\s*-\s*([\dkK]))?$/.exec(q);
  if (comoRbd) {
    const rbd = Number(comoRbd[1]);
    const dv = comoRbd[2]?.toUpperCase();
    const exacto = dir.porRbd.get(rbd);
    if (exacto) {
      if (dv && dv !== exacto.dv.toUpperCase()) return { resultados: [], dvIncorrecto: exacto };
      return { resultados: [exacto], dvIncorrecto: null };
    }
    if (dv) return VACIO;
    // Aún escribiendo el número: se ofrecen los que empiezan con esos dígitos.
    const prefijo = comoRbd[1] ?? "";
    if (prefijo.length < 2) return VACIO;
    const sugeridos: Establecimiento[] = [];
    for (const e of dir.porRbd.values()) {
      if (String(e.rbd).startsWith(prefijo)) {
        sugeridos.push(e);
        if (sugeridos.length === limite) break;
      }
    }
    return { resultados: sugeridos, dvIncorrecto: null };
  }

  const palabras = normalizar(q).split(" ").filter(Boolean);
  if (palabras.length === 0) return VACIO;
  const hallados: { e: Establecimiento; puntos: number }[] = [];
  for (const { e, texto, nombreNorm } of dir.indice) {
    if (!palabras.every((p) => texto.includes(p))) continue;
    let puntos = 0;
    if (nombreNorm.startsWith(palabras[0] ?? "")) puntos += 2;
    if (palabras.every((p) => nombreNorm.split(" ").includes(p))) puntos += 1;
    hallados.push({ e, puntos });
  }
  hallados.sort(
    (a, b) => b.puntos - a.puntos || a.e.nombre.length - b.e.nombre.length || a.e.rbd - b.e.rbd,
  );
  return { resultados: hallados.slice(0, limite).map((h) => h.e), dvIncorrecto: null };
}

export const rbdConDigito = (e: Pick<Establecimiento, "rbd" | "dv">) => `${e.rbd}-${e.dv}`;
