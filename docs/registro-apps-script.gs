/**
 * Recibe los registros de DeProfe! ("avísame de mi prueba"), los reportes de preguntas con errores y las
 * calificaciones del sitio, y los guarda en esta hoja de cálculo (pestañas "Registros", "Reportes" y
 * "Calificaciones").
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
  // Si alguien pulsa "Ejecutar" sobre doPost en el editor no llega ningún mensaje: no se anota como error.
  if (!e || !e.postData) return ContentService.createTextOutput("sin datos");
  const candado = LockService.getScriptLock();
  let conCandado = false;
  try {
    candado.waitLock(30000);
    conCandado = true;
  } catch (err) {
    // Mucha gente enviando a la vez: se sigue igual, mejor guardar sin candado que perder el aviso.
  }
  try {
    const d = JSON.parse(e.postData.contents);
    const hoja = obtenerHoja();
    if (d.accion === "baja") {
      marcarBaja(hoja, d.whatsapp);
    } else if (d.accion === "registro") {
      guardarRegistro(hoja, d);
    } else if (d.accion === "reporte") {
      guardarReporte(d);
    } else if (d.accion === "calificacion") {
      guardarCalificacion(d);
    } else if (d.accion === "experiencia_ecep") {
      guardarExperienciaEcep(d);
    } else {
      guardarSinProcesar(e.postData.contents, "Acción desconocida: " + d.accion);
    }
  } catch (err) {
    // Nada se pierde: lo que no se pudo procesar queda tal cual en la pestaña "Sin procesar".
    guardarSinProcesar(e && e.postData ? e.postData.contents : "", err);
  } finally {
    if (conCandado) candado.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}

/** Respaldo: si algo falla al guardar, el mensaje original queda en una pestaña para revisarlo a mano. */
function guardarSinProcesar(texto, err) {
  try {
    const libro = SpreadsheetApp.getActiveSpreadsheet();
    let hoja = libro.getSheetByName("Sin procesar");
    if (!hoja) {
      hoja = libro.insertSheet("Sin procesar");
      hoja
        .getRange(1, 1, 1, 3)
        .setValues([["Recibido", "Error", "Mensaje original"]])
        .setFontWeight("bold");
      hoja.setFrozenRows(1);
    }
    hoja.appendRow([new Date(), String(err), String(texto).slice(0, 5000)]);
  } catch (e2) {
    // Sin más recursos.
  }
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

function guardarReporte(d) {
  // Todos los reportes se guardan: no hay tope por minuto ni por total, y un dato raro se anota igual.
  const comentario = String(d.comentario || "").slice(0, 600);
  obtenerHojaReportes().appendRow([
    new Date(),
    limpiar(d.pregunta),
    Number(d.anio) || "",
    Number(d.numero) || "",
    limpiar(d.especialidad),
    MOTIVOS[d.motivo] || limpiar(d.motivo),
    /^[=+\-@]/.test(comentario) ? "'" + comentario : comentario,
    limpiar(d.marco),
    limpiar(d.nombre),
    limpiar(d.contacto),
    "Nuevo",
  ]);
}

// ---- Calificaciones del sitio ("Califícanos", después del tercer ensayo) ---------------------------

const NOMBRE_HOJA_CALIFICACIONES = "Calificaciones";
const COLUMNAS_CALIFICACIONES = [
  "Recibido",
  "Estrellas (1 a 5)",
  "Comentario",
  "Qué mejorarían",
  "Especialidad",
  "Ensayos hechos",
  "Nombre",
  "Contacto",
  "Versión de la encuesta",
];

function obtenerHojaCalificaciones() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = libro.getSheetByName(NOMBRE_HOJA_CALIFICACIONES);
  if (!hoja) {
    hoja = libro.insertSheet(NOMBRE_HOJA_CALIFICACIONES);
    hoja
      .getRange(1, 1, 1, COLUMNAS_CALIFICACIONES.length)
      .setValues([COLUMNAS_CALIFICACIONES])
      .setFontWeight("bold");
    hoja.setFrozenRows(1);
  } else if (!hoja.getRange(1, COLUMNAS_CALIFICACIONES.length).getValue()) {
    // Hoja creada con la versión anterior del script: se agrega el título de la última columna.
    hoja
      .getRange(1, COLUMNAS_CALIFICACIONES.length)
      .setValue("Versión de la encuesta")
      .setFontWeight("bold");
  }
  return hoja;
}

function textoLargo(valor) {
  const t = String(valor || "").slice(0, 1500);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function guardarCalificacion(d) {
  const estrellas = Number(d.estrellas);
  if (!(estrellas >= 1 && estrellas <= 5)) return;
  obtenerHojaCalificaciones().appendRow([
    new Date(),
    Math.round(estrellas),
    textoLargo(d.comentario),
    textoLargo(d.mejora),
    limpiar(d.especialidad),
    Number(d.ensayos) || "",
    limpiar(d.nombre),
    limpiar(d.contacto),
    limpiar(d.version),
  ]);
}

/** Prueba rápida desde el editor: Ejecutar > probarCalificacion crea la pestaña "Calificaciones" con una fila de prueba. */
function probarCalificacion() {
  doPost({
    postData: {
      contents: JSON.stringify({
        accion: "calificacion",
        estrellas: 5,
        comentario: "Fila de prueba (puedes borrarla)",
        mejora: "",
        especialidad: "prueba",
        ensayos: 3,
      }),
    },
  });
}

/* ---------------------------------------------------------------------------------------------
 * Encuesta breve «Tu experiencia en la ECEP 2026» (acción "experiencia_ecep").
 * Anónima: no trae nombre, contacto, especialidad ni resultado. Las preguntas q1 a q3 llegan como
 * 1 a 5 o como una alternativa excluyente: "incierto", "sin_expectativa" o "no_utilizo_deprofe".
 * Una respuesta repetida (mismo identificador) no se vuelve a guardar.
 * ------------------------------------------------------------------------------------------- */
const NOMBRE_HOJA_EXPERIENCIA = "Experiencia ECEP 2026";
const COLUMNAS_EXPERIENCIA = [
  "Fecha de recepción",
  "Campaña",
  "Versión",
  "Identificador",
  "Conformidad con su desempeño (1-5)",
  "Similitud con lo esperado (1-5)",
  "Utilidad de DeProfe! (1-5)",
  "Qué reforzar",
  "Comentario",
  "Fecha en el dispositivo",
];

function obtenerHojaExperiencia() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = libro.getSheetByName(NOMBRE_HOJA_EXPERIENCIA);
  if (!hoja) {
    hoja = libro.insertSheet(NOMBRE_HOJA_EXPERIENCIA);
    hoja
      .getRange(1, 1, 1, COLUMNAS_EXPERIENCIA.length)
      .setValues([COLUMNAS_EXPERIENCIA])
      .setFontWeight("bold");
    hoja.setFrozenRows(1);
  }
  return hoja;
}

function valorEscala(v) {
  const n = Number(v);
  if (typeof v !== "string" && n >= 1 && n <= 5) return Math.round(n);
  if (v === "incierto" || v === "sin_expectativa" || v === "no_utilizo_deprofe") return v;
  return "";
}

function guardarExperienciaEcep(d) {
  const id = limpiar(d.id);
  if (!id) return;
  const q1 = valorEscala(d.q1);
  const q2 = valorEscala(d.q2);
  const q3 = valorEscala(d.q3);
  const refuerzos = Array.isArray(d.q4) ? d.q4.map(limpiar).filter(Boolean).join(", ") : "";
  const comentario = textoLargo(String(d.q5 || "").slice(0, 1000));
  if (q1 === "" && q2 === "" && q3 === "" && !refuerzos && !comentario) return;
  const hoja = obtenerHojaExperiencia();
  const ultima = hoja.getLastRow();
  if (ultima > 1) {
    const ids = hoja.getRange(2, 4, ultima - 1, 1).getValues();
    for (let i = 0; i < ids.length; i++) if (ids[i][0] === id) return;
  }
  hoja.appendRow([
    new Date(),
    limpiar(d.campana),
    limpiar(d.version),
    id,
    q1,
    q2,
    q3,
    refuerzos,
    comentario,
    limpiar(d.creado),
  ]);
}

/** Prueba rápida desde el editor: Ejecutar > probarExperienciaEcep crea la pestaña con una fila de prueba. */
function probarExperienciaEcep() {
  doPost({
    postData: {
      contents: JSON.stringify({
        accion: "experiencia_ecep",
        campana: "experiencia_ecep_2026",
        version: "1.0",
        id: "prueba-" + new Date().getTime(),
        q1: 4,
        q2: "sin_expectativa",
        q3: 5,
        q4: ["nuevos_ejercicios"],
        q5: "Fila de prueba (puedes borrarla)",
        creado: new Date().toISOString(),
      }),
    },
  });
}
