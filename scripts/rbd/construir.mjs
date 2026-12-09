// Convierte el CSV del Directorio Oficial de Establecimientos (Mineduc) en un JSON liviano para buscar en el navegador.
// Uso: node scripts/rbd/construir.mjs <directorio.csv> <salida.json>
import { readFileSync, writeFileSync } from "node:fs";

const [entrada, salida] = process.argv.slice(2);
if (!entrada || !salida) throw new Error("Uso: construir.mjs <directorio.csv> <salida.json>");

/** Lector mínimo de CSV con punto y coma y comillas. */
function leer(texto) {
  const filas = [];
  let fila = [];
  let celda = "";
  let entreComillas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (entreComillas) {
      if (c === '"' && texto[i + 1] === '"') {
        celda += '"';
        i++;
      } else if (c === '"') entreComillas = false;
      else celda += c;
    } else if (c === '"') entreComillas = true;
    else if (c === ";") {
      fila.push(celda);
      celda = "";
    } else if (c === "\n") {
      fila.push(celda.replace(/\r$/, ""));
      filas.push(fila);
      fila = [];
      celda = "";
    } else celda += c;
  }
  if (celda || fila.length) {
    fila.push(celda.replace(/\r$/, ""));
    filas.push(fila);
  }
  return filas;
}

const REGIONES = {
  1: "Tarapacá",
  2: "Antofagasta",
  3: "Atacama",
  4: "Coquimbo",
  5: "Valparaíso",
  6: "O'Higgins",
  7: "Maule",
  8: "Biobío",
  9: "La Araucanía",
  10: "Los Lagos",
  11: "Aysén",
  12: "Magallanes",
  13: "Metropolitana",
  14: "Los Ríos",
  15: "Arica y Parinacota",
  16: "Ñuble",
};

const filas = leer(readFileSync(entrada, "utf8").replace(/^﻿/, ""));
const cab = filas[0].map((h) => h.trim());
const col = (n) => {
  const i = cab.indexOf(n);
  if (i < 0) throw new Error(`Falta la columna ${n}`);
  return i;
};
const iRbd = col("RBD");
const iDgv = col("DGV_RBD");
const iNom = col("NOM_RBD");
const iCom = col("NOM_COM_RBD");
const iReg = col("COD_REG_RBD");
const iDep = col("COD_DEPE2");
const iEstado = col("ESTADO_ESTAB");
const iAgno = col("AGNO");

const comunas = [];
const comunaReg = [];
const indiceComuna = new Map();
const datos = [];
let agno = 0;

for (const f of filas.slice(1)) {
  if (f.length < cab.length - 5) continue;
  // Solo establecimientos funcionando (1); se descartan cerrados, en receso y sin matrícula.
  if (f[iEstado]?.trim() !== "1") continue;
  const rbd = Number(f[iRbd]?.trim());
  if (!Number.isInteger(rbd) || rbd <= 0) continue;
  const nombre = f[iNom].replace(/\s+/g, " ").trim();
  const comuna = f[iCom].replace(/\s+/g, " ").trim();
  const region = Number(f[iReg]);
  const dep = Number(f[iDep]);
  if (!nombre || !comuna || !REGIONES[region]) continue;
  agno = Math.max(agno, Number(f[iAgno]) || 0);
  const clave = `${comuna}|${region}`;
  if (!indiceComuna.has(clave)) {
    indiceComuna.set(clave, comunas.length);
    comunas.push(comuna);
    comunaReg.push(region);
  }
  datos.push([rbd, f[iDgv].trim(), nombre, indiceComuna.get(clave), dep]);
}

datos.sort((a, b) => a[0] - b[0]);
const unicos = new Set(datos.map((d) => d[0]));
if (unicos.size !== datos.length) throw new Error("Hay RBD repetidos");
if (datos.length < 10000) throw new Error(`Sospechoso: solo ${datos.length} establecimientos`);

const json = JSON.stringify({ agno, regiones: REGIONES, comunas, comunaReg, datos });
writeFileSync(salida, json);
console.log(
  `OK ${datos.length} establecimientos, ${comunas.length} comunas, año ${agno}, ${(json.length / 1024).toFixed(0)} KB`,
);
console.log("Ejemplos:", datos.slice(0, 2), datos[datos.length - 1]);
