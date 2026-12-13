/**
 * Recibe los registros de DeProfe! ("avísame de mi prueba") y los reportes de preguntas con errores,
 * y los guarda en esta hoja de cálculo (pestañas "Registros" y "Reportes").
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
    } else if (d.accion === "reporte") {
      guardarReporte(d);
    }
  } catch (err) {
    // Se ignora lo que no sea un mensaje válido de DeProfe!.
  } finally {
    candado.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}

function doGet() {
  return ContentService.createTextOutput("DeProfe! registro activo");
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

// ---- Reportes de preguntas con errores -------------------------------------------------------

const NOMBRE_HOJA_REPORTES = "Reportes";
const COLUMNAS_REPORTES = [
  "Recibido",
  "Pregunta",
  "Prueba (año)",
  "N°",
  "Especialidad",
  "Motivo",
  "Qué vio",
  "Alternativa que marcó",
  "Nombre",
  "Contacto",
  "Estado",
  // Esta la llenas tú a mano:
  "Qué se corrigió",
];
const MOTIVOS = {
  ortografia: "Ortografía o redacción",
  respuesta: "La respuesta correcta no es esa",
  imagen: "Falta una imagen o no se ve bien",
  explicacion: "Error en la explicación",
  otro: "Otra cosa",
};

function obtenerHojaReportes() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = libro.getSheetByName(NOMBRE_HOJA_REPORTES);
  if (!hoja) {
    hoja = libro.insertSheet(NOMBRE_HOJA_REPORTES);
    hoja
      .getRange(1, 1, 1, COLUMNAS_REPORTES.length)
      .setValues([COLUMNAS_REPORTES])
      .setFontWeight("bold");
    hoja.setFrozenRows(1);
  }
  return hoja;
}

/**
 * Freno contra abuso: la dirección de este script queda a la vista en el sitio (como en cualquier
 * página sin servidor), así que se limita a 40 reportes por minuto y 3.000 filas en total.
 */
function demasiadosReportes() {
  const cache = CacheService.getScriptCache();
  const n = Number(cache.get("reportes_minuto") || 0);
  if (n >= 40) return true;
  cache.put("reportes_minuto", String(n + 1), 60);
  return obtenerHojaReportes().getLastRow() > 3000;
}

function guardarReporte(d) {
  // Los identificadores reales son como "ebm-2024-06" o "2023-28".
  if (!/^[a-z0-9]{1,12}(-[a-z0-9]{1,12}){0,3}$/i.test(String(d.pregunta || ""))) return;
  if (!MOTIVOS[d.motivo]) return;
  if (demasiadosReportes()) return;
  const comentario = String(d.comentario || "").slice(0, 600);
  obtenerHojaReportes().appendRow([
    new Date(),
    limpiar(d.pregunta),
    Number(d.anio) || "",
    Number(d.numero) || "",
    limpiar(d.especialidad),
    MOTIVOS[d.motivo],
    /^[=+\-@]/.test(comentario) ? "'" + comentario : comentario,
    limpiar(d.marco),
    limpiar(d.nombre),
    limpiar(d.contacto),
    "Nuevo",
  ]);
}
