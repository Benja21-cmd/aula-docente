import { describe, expect, it } from "vitest";
import bancoLogistica from "./banco.json";
import bancoRrhh from "./rh/banco.json";
import bancoLyl from "./lyl/banco.json";
import bancoMat from "./mat/banco.json";

type Banco = { id: string; c: number }[];

const explicacionesRrhh = import.meta.glob<Record<string, string>>("./rh/explicaciones/*.json", {
  eager: true,
  import: "default",
});
const explicacionesLyl = import.meta.glob<Record<string, string>>("./lyl/explicaciones/*.json", {
  eager: true,
  import: "default",
});
const explicacionesMat = import.meta.glob<Record<string, string>>("./mat/explicaciones/*.json", {
  eager: true,
  import: "default",
});
const explicacionesLogistica = import.meta.glob<Record<string, string>>("./explicaciones/*.json", {
  eager: true,
  import: "default",
});

const LETRAS = "ABCD";
const SECCIONES = [
  "1. Análisis del problema",
  "3. Análisis de las alternativas",
  "Respuesta final",
  "Regla para recordar",
];

function revisar(nombre: string, banco: Banco, archivos: Record<string, Record<string, string>>) {
  const porId = new Map(banco.map((q) => [q.id, q]));
  describe(nombre, () => {
    for (const [ruta, datos] of Object.entries(archivos)) {
      it(`${ruta}: formato pedagógico y letra correcta coherente con el banco`, () => {
        const problemas: string[] = [];
        for (const [id, html] of Object.entries(datos)) {
          const q = porId.get(id);
          if (!q) {
            problemas.push(`${id}: no existe en el banco`);
            continue;
          }
          const m = html.match(/^<p><strong>Alternativa correcta: ([A-D])\)/);
          if (!m) problemas.push(`${id}: falta «Alternativa correcta»`);
          else if (m[1] !== LETRAS[q.c])
            problemas.push(`${id}: dice ${m[1]} y el banco ${LETRAS[q.c]}`);
          for (const s of SECCIONES) if (!html.includes(s)) problemas.push(`${id}: falta «${s}»`);
        }
        expect(problemas).toEqual([]);
      });
    }
  });
}

revisar("Explicaciones RRHH", bancoRrhh as Banco, explicacionesRrhh);
revisar("Explicaciones Lengua y Literatura", bancoLyl as Banco, explicacionesLyl);
revisar("Explicaciones Matemática", bancoMat as Banco, explicacionesMat);

describe("Explicaciones Lengua y Literatura: cobertura", () => {
  it("cada pregunta del banco tiene su explicación", () => {
    const con = new Set(Object.values(explicacionesLyl).flatMap((d) => Object.keys(d)));
    const sin = (bancoLyl as Banco).filter((q) => !con.has(q.id)).map((q) => q.id);
    expect(sin).toEqual([]);
  });
});

// Logística conserva su formato original: solo se exige que cada id exista en el banco.
describe("Explicaciones Logística", () => {
  const ids = new Set((bancoLogistica as Banco).map((q) => q.id));
  for (const [ruta, datos] of Object.entries(explicacionesLogistica)) {
    it(`${ruta}: todos los ids existen en el banco`, () => {
      expect(Object.keys(datos).filter((id) => !ids.has(id))).toEqual([]);
    });
  }
});
