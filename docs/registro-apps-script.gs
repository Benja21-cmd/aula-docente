/**
 * Recibe los registros de KRENTIA ("avísame de mi prueba") y los guarda en esta hoja de cálculo.
 * Se pega en Extensiones > Apps Script, desde la hoja de Google donde quieres ver los datos.
 * Guía paso a paso: docs/registro-google-sheets.md
 */
const NOMBRE_HOJA = "Registros";
const COLUMNAS = [
  "Registrado",
  "Nombre",
  "WhatsApp",
  "RBD",
  "Dígito",
  "Colegio",
  "Comuna",
  "Región",
  "Dependencia",
  "Fecha de la prueba",
  "Especialidad",
  "Desde dónde",
  "Estado",
  // Estas últimas las llenas tú a mano al escribirles:
  "Mensaje antes",
  "Mensaje después",
  "Cómo les fue",
  "¿Nos recomendaría? (1 a 10)",
  "Comentario",
];
const COL_WHATSAPP = 3; // C
const COL_ESTADO = 13; // M
const COLUMNAS_AUTOMATICAS = 13; // hasta "Estado"

function doPost(e) {
  const candado = LockService.getScriptLock();
  candado.waitLock(15000);
  try {
    const d = JSON.parse(e.postData.contents);
    const hoja = obtenerHoja();
    if (d.accion === "baja") {
      marcarBaja(hoja, d.whatsapp);
    } else if (d.accion === "registro") {
      guardarRegistro(hoja, d);
    }
  } catch (err) {
    // Se ignora lo que no sea un mensaje válido de KRENTIA.
  } finally {
    candado.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}

function doGet() {
  return ContentService.createTextOutput("KRENTIA registro activo");
}

function obtenerHoja() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = libro.getSheetByName(NOMBRE_HOJA);
  if (!hoja) {
    hoja = libro.insertSheet(NOMBRE_HOJA);
    hoja.getRange(1, 1, 1, COLUMNAS.length).setValues([COLUMNAS]).setFontWeight("bold");
    hoja.setFrozenRows(1);
    hoja.getRange(2, COL_WHATSAPP, hoja.getMaxRows() - 1, 1).setNumberFormat("@");
  }
  return hoja;
}

/** Evita que un texto que empiece con = + - @ se ejecute como fórmula en la hoja. */
function limpiar(valor) {
  const t = String(valor == null ? "" : valor).slice(0, 200);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function celularValido(w) {
  return /^\+569\d{8}$/.test(String(w));
}

function filaDe(hoja, whatsapp) {
  const ultima = hoja.getLastRow();
  if (ultima < 2) return 0;
  const valores = hoja.getRange(2, COL_WHATSAPP, ultima - 1, 1).getValues();
  for (let i = 0; i < valores.length; i++) {
    if (String(valores[i][0]).replace(/^'/, "") === whatsapp) return i + 2;
  }
  return 0;
}

function guardarRegistro(hoja, d) {
  if (!celularValido(d.whatsapp) || !String(d.nombre || "").trim()) return;
  if (d.consentimiento !== "sí") return;
  const fila = [
    new Date(),
    limpiar(d.nombre),
    "'" + d.whatsapp,
    d.rbd === "" ? "" : Number(d.rbd) || "",
    limpiar(d.digito),
    limpiar(d.colegio),
    limpiar(d.comuna),
    limpiar(d.region),
    limpiar(d.dependencia),
    limpiar(d.fechaPrueba),
    limpiar(d.especialidad),
    limpiar(d.origen),
    "Activo",
  ];
  const existente = filaDe(hoja, d.whatsapp);
  if (existente) {
    // La misma persona corrigió sus datos: se actualiza la fila y se conserva lo que anotaste a mano.
    hoja.getRange(existente, 1, 1, COLUMNAS_AUTOMATICAS).setValues([fila]);
  } else {
    hoja.appendRow(fila);
  }
}

function marcarBaja(hoja, whatsapp) {
  if (!celularValido(whatsapp)) return;
  const fila = filaDe(hoja, whatsapp);
  if (fila) hoja.getRange(fila, COL_ESTADO).setValue("BAJA (pidió borrar sus datos)");
}
