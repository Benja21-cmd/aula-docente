#!/usr/bin/env python3
"""
Reporte de analítica de DeProfe! en un archivo Excel (todas las variables que mide PostHog).

Pensado para correr cada noche en GitHub Actions (.github/workflows/reporte-analitica.yml).
Variables de entorno:
  POSTHOG_PERSONAL_API_KEY  clave personal de PostHog con permiso de lectura (obligatoria)
  POSTHOG_PROJECT_ID        número del proyecto (por defecto 822172)
  POSTHOG_API_HOST          por defecto https://us.posthog.com
Entrega (al menos una; el repositorio es público, por eso no se deja el archivo abierto):
  REPORTE_CLAVE                       contraseña del .zip cifrado que queda como descarga privada
  REPORTE_CORREO + SMTP_USUARIO + SMTP_CLAVE   envía el Excel por correo (SMTP_SERVIDOR, por defecto Gmail)
"""

import datetime
import json
import os
import smtplib
import sys
import urllib.error
import urllib.request
from email.message import EmailMessage
from zoneinfo import ZoneInfo

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

ZONA = "America/Santiago"
LOCAL = f"toTimeZone(timestamp, '{ZONA}')"
SALIDA = "salida"
DIAS = 30  # ventana de las hojas de detalle

AZUL = "1E3FA0"


def consulta(sql: str):
    """Ejecuta una consulta HogQL y devuelve (columnas, filas)."""
    host = (os.environ.get("POSTHOG_API_HOST") or "https://us.posthog.com").rstrip("/")
    proyecto = os.environ.get("POSTHOG_PROJECT_ID") or "822172"
    clave = os.environ["POSTHOG_PERSONAL_API_KEY"]
    cuerpo = json.dumps({"query": {"kind": "HogQLQuery", "query": sql}}).encode()
    req = urllib.request.Request(
        f"{host}/api/projects/{proyecto}/query/",
        data=cuerpo,
        headers={
            "Authorization": f"Bearer {clave}",
            "Content-Type": "application/json",
            "User-Agent": "deprofe-reporte/1.0",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            d = json.load(r)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"HTTP {e.code}: {e.read().decode(errors='replace')[:300]}") from None
    return d["columns"], d["results"]


def ventana(dias: int) -> str:
    return f"timestamp >= now() - INTERVAL {dias} DAY"


def resumen_sql(dias: int) -> str:
    return f"""
SELECT
  count(distinct distinct_id) AS visitantes,
  count(distinct properties.$session_id) AS sesiones,
  countIf(event = '$pageview') AS paginas_vistas,
  countIf(event = 'especialidad_elegida') AS especialidades_elegidas,
  countIf(event = 'pregunta_respondida') AS preguntas_respondidas,
  countIf(event = 'pregunta_respondida' AND toString(properties.ok) = 'true') AS preguntas_acertadas,
  countIf(event = 'practica_terminada') AS practicas_terminadas,
  countIf(event = 'ensayo_iniciado') AS ensayos_iniciados,
  countIf(event = 'ensayo_terminado') AS ensayos_terminados,
  countIf(event = 'ensayo_abandonado') AS ensayos_abandonados,
  countIf(event = 'pregunta_reportada') AS preguntas_reportadas,
  countIf(event = 'compartir_sitio') AS compartidos,
  countIf(event = 'registro_enviado') AS registros_enviados,
  countIf(event = 'tema_cambiado') AS cambios_de_tema,
  countIf(event = '$exception') AS errores_de_la_pagina
FROM events
WHERE {ventana(dias)}
LIMIT 1"""


HOJAS = [
    (
        "Por día",
        f"""
SELECT toDate({LOCAL}) AS dia,
  count(distinct distinct_id) AS visitantes,
  count(distinct properties.$session_id) AS sesiones,
  countIf(event = '$pageview') AS paginas_vistas,
  countIf(event = 'pregunta_respondida') AS preguntas_respondidas,
  countIf(event = 'ensayo_iniciado') AS ensayos_iniciados,
  countIf(event = 'ensayo_terminado') AS ensayos_terminados,
  countIf(event = '$exception') AS errores
FROM events WHERE {ventana(DIAS)}
GROUP BY dia ORDER BY dia DESC LIMIT 100""",
    ),
    (
        "Por hora",
        f"""
SELECT toHour({LOCAL}) AS hora,
  count(distinct distinct_id) AS visitantes,
  countIf(event = '$pageview') AS paginas_vistas,
  countIf(event = 'pregunta_respondida') AS preguntas_respondidas,
  countIf(event = 'ensayo_iniciado') AS ensayos_iniciados
FROM events WHERE {ventana(DIAS)}
GROUP BY hora ORDER BY hora LIMIT 30""",
    ),
    (
        "Día de la semana",
        f"""
SELECT toDayOfWeek({LOCAL}) AS dia_semana_1_lunes,
  count(distinct distinct_id) AS visitantes,
  countIf(event = '$pageview') AS paginas_vistas,
  countIf(event = 'pregunta_respondida') AS preguntas_respondidas
FROM events WHERE {ventana(DIAS)}
GROUP BY dia_semana_1_lunes ORDER BY dia_semana_1_lunes LIMIT 10""",
    ),
    (
        "Especialidades",
        f"""
SELECT properties.esp AS especialidad,
  count(distinct distinct_id) AS personas,
  countIf(event = 'especialidad_elegida') AS veces_elegida,
  countIf(event = 'pregunta_respondida') AS preguntas_respondidas,
  round(100 * countIf(event = 'pregunta_respondida' AND toString(properties.ok) = 'true')
    / greatest(countIf(event = 'pregunta_respondida'), 1), 1) AS pct_acierto,
  countIf(event = 'practica_terminada') AS practicas_terminadas,
  countIf(event = 'ensayo_iniciado') AS ensayos_iniciados,
  countIf(event = 'ensayo_terminado') AS ensayos_terminados,
  round(avgIf(toFloat(properties.pct), event = 'ensayo_terminado'), 1) AS pct_promedio_ensayo
FROM events
WHERE {ventana(DIAS)} AND properties.esp IS NOT NULL AND properties.esp != ''
GROUP BY especialidad ORDER BY preguntas_respondidas DESC LIMIT 200""",
    ),
    (
        "Embudo",
        f"""
SELECT
  count(distinct distinct_id) AS visitaron,
  count(distinct if(event = 'especialidad_elegida', distinct_id, NULL)) AS eligieron_especialidad,
  count(distinct if(event = 'pregunta_respondida', distinct_id, NULL)) AS respondieron_preguntas,
  count(distinct if(event = 'practica_terminada', distinct_id, NULL)) AS terminaron_una_practica,
  count(distinct if(event = 'ensayo_iniciado', distinct_id, NULL)) AS iniciaron_un_ensayo,
  count(distinct if(event = 'ensayo_terminado', distinct_id, NULL)) AS terminaron_un_ensayo
FROM events WHERE {ventana(DIAS)} LIMIT 1""",
    ),
    (
        "Ensayos",
        f"""
SELECT properties.esp AS especialidad, properties.tipo AS tipo,
  count() AS ensayos,
  round(avg(toFloat(properties.pct)), 1) AS pct_promedio,
  round(avg(toFloat(properties.segundos)) / 60, 1) AS minutos_promedio
FROM events WHERE event = 'ensayo_terminado' AND {ventana(DIAS)}
GROUP BY especialidad, tipo ORDER BY ensayos DESC LIMIT 200""",
    ),
    (
        "Preguntas más falladas",
        f"""
SELECT properties.id AS pregunta, properties.esp AS especialidad,
  count() AS respuestas,
  countIf(toString(properties.ok) = 'false') AS fallos,
  round(100 * countIf(toString(properties.ok) = 'true') / count(), 1) AS pct_acierto
FROM events WHERE event = 'pregunta_respondida' AND {ventana(DIAS)}
GROUP BY pregunta, especialidad HAVING respuestas >= 5
ORDER BY pct_acierto ASC, respuestas DESC LIMIT 150""",
    ),
    (
        "Preguntas reportadas",
        f"""
SELECT properties.id AS pregunta, properties.motivo AS motivo, count() AS reportes
FROM events WHERE event = 'pregunta_reportada' AND {ventana(DIAS)}
GROUP BY pregunta, motivo ORDER BY reportes DESC LIMIT 150""",
    ),
    (
        "Páginas",
        f"""
SELECT properties.ruta AS pagina, count() AS vistas, count(distinct distinct_id) AS visitantes
FROM events WHERE event = '$pageview' AND {ventana(DIAS)}
GROUP BY pagina ORDER BY vistas DESC LIMIT 100""",
    ),
    (
        "Dispositivos",
        f"""
SELECT properties.$device_type AS dispositivo, properties.$browser AS navegador,
  properties.$os AS sistema, count(distinct distinct_id) AS visitantes
FROM events WHERE event = '$pageview' AND {ventana(DIAS)}
GROUP BY dispositivo, navegador, sistema ORDER BY visitantes DESC LIMIT 100""",
    ),
    (
        "De dónde llegan",
        f"""
SELECT properties.$referring_domain AS origen, count(distinct distinct_id) AS visitantes,
  count(distinct properties.$session_id) AS sesiones
FROM events WHERE event = '$pageview' AND {ventana(DIAS)}
GROUP BY origen ORDER BY visitantes DESC LIMIT 100""",
    ),
    (
        "Quién vuelve",
        f"""
SELECT dias_activos, count() AS personas FROM (
  SELECT distinct_id, count(distinct toDate({LOCAL})) AS dias_activos
  FROM events WHERE event = '$pageview' AND {ventana(DIAS)} GROUP BY distinct_id
) GROUP BY dias_activos ORDER BY dias_activos LIMIT 40""",
    ),
    (
        "Errores",
        f"""
SELECT coalesce(properties.$exception_message, substring(toString(properties.$exception_list), 1, 250), 'sin mensaje') AS error,
  count() AS veces, count(distinct distinct_id) AS personas,
  max({LOCAL}) AS ultima_vez
FROM events WHERE event = '$exception' AND {ventana(DIAS)}
GROUP BY error ORDER BY veces DESC LIMIT 100""",
    ),
    (
        "Velocidad de carga",
        f"""
SELECT properties.$device_type AS dispositivo, count() AS mediciones,
  round(avg(toFloat(properties.$web_vitals_LCP_value))) AS lcp_ms_promedio,
  round(quantile(0.75)(toFloat(properties.$web_vitals_LCP_value))) AS lcp_ms_p75,
  round(avg(toFloat(properties.$web_vitals_FCP_value))) AS fcp_ms_promedio,
  round(avg(toFloat(properties.$web_vitals_INP_value))) AS inp_ms_promedio,
  round(avg(toFloat(properties.$web_vitals_CLS_value)), 3) AS cls_promedio
FROM events WHERE event = '$web_vitals' AND {ventana(DIAS)}
GROUP BY dispositivo ORDER BY mediciones DESC LIMIT 20""",
    ),
    (
        "Todos los eventos",
        f"""
SELECT event AS evento, count() AS veces, count(distinct distinct_id) AS personas
FROM events WHERE {ventana(DIAS)}
GROUP BY evento ORDER BY veces DESC LIMIT 200""",
    ),
]


def titulo(col: str) -> str:
    t = col.replace("_", " ").strip()
    return t[:1].upper() + t[1:]


def estilizar(ws, ancho_min=12):
    relleno = PatternFill("solid", fgColor=AZUL)
    for c in ws[1]:
        c.font = Font(bold=True, color="FFFFFF")
        c.fill = relleno
        c.alignment = Alignment(vertical="center", wrap_text=True)
    ws.freeze_panes = "A2"
    for i, col in enumerate(ws.columns, 1):
        largo = max((len(str(c.value)) for c in col if c.value is not None), default=0)
        ws.column_dimensions[get_column_letter(i)].width = min(max(largo + 2, ancho_min), 60)


def agregar(wb, nombre, columnas, filas):
    ws = wb.create_sheet(nombre[:31])
    ws.append([titulo(c) for c in columnas])
    for f in filas:
        ws.append([("" if v is None else v) for v in f])
    estilizar(ws)
    return ws


def construir(wb, correr=consulta):
    """Arma las hojas. Si una consulta falla, la hoja lo dice y el resto sigue. Devuelve la cantidad de fallos."""
    fallos = 0
    ahora = datetime.datetime.now(ZoneInfo(ZONA))
    # Hoja 1: resumen de las últimas 24 horas y de los últimos 30 días.
    ws = wb.active
    ws.title = "Resumen"
    ws.append(["Indicador", "Últimas 24 horas", f"Últimos {DIAS} días"])
    try:
        c1, f1 = correr(resumen_sql(1))
        c2, f2 = correr(resumen_sql(DIAS))
        for i, col in enumerate(c1):
            ws.append([titulo(col), f1[0][i] if f1 else 0, f2[0][i] if f2 else 0])
    except Exception as e:  # noqa: BLE001
        fallos += 1
        ws.append(["No se pudo calcular el resumen", str(e)[:300], ""])
    ws.append([])
    ws.append([f"Generado el {ahora:%d-%m-%Y %H:%M} (hora de Chile). Sin datos personales: solo uso anónimo."])
    estilizar(ws, 28)
    for nombre, sql in HOJAS:
        try:
            cols, filas = correr(sql)
            agregar(wb, nombre, cols, filas)
        except Exception as e:  # noqa: BLE001
            fallos += 1
            agregar(wb, nombre, ["error"], [[str(e)[:500]]])
            print(f"[fallo] {nombre}: {str(e)[:300]}", file=sys.stderr)
    return fallos


def cifrar(ruta_xlsx: str, clave: str) -> str:
    import pyzipper

    ruta_zip = ruta_xlsx[:-5] + ".zip"
    with pyzipper.AESZipFile(ruta_zip, "w", compression=pyzipper.ZIP_DEFLATED, encryption=pyzipper.WZ_AES) as z:
        z.setpassword(clave.encode())
        z.write(ruta_xlsx, os.path.basename(ruta_xlsx))
    return ruta_zip


def enviar_correo(ruta_xlsx: str):
    msg = EmailMessage()
    msg["Subject"] = f"DeProfe! reporte de analítica {datetime.date.today():%d-%m-%Y}"
    msg["From"] = os.environ["SMTP_USUARIO"]
    msg["To"] = os.environ["REPORTE_CORREO"]
    msg.set_content("Adjunto el reporte de analítica de DeProfe! (últimas 24 horas y últimos 30 días).")
    with open(ruta_xlsx, "rb") as f:
        msg.add_attachment(
            f.read(),
            maintype="application",
            subtype="vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            filename=os.path.basename(ruta_xlsx),
        )
    servidor = os.environ.get("SMTP_SERVIDOR") or "smtp.gmail.com"
    with smtplib.SMTP_SSL(servidor, 465, timeout=60) as s:
        s.login(os.environ["SMTP_USUARIO"], os.environ["SMTP_CLAVE"])
        s.send_message(msg)


def main() -> int:
    if not os.environ.get("POSTHOG_PERSONAL_API_KEY"):
        print("Falta el secreto POSTHOG_PERSONAL_API_KEY.", file=sys.stderr)
        return 2
    clave_zip = os.environ.get("REPORTE_CLAVE", "")
    correo = all(os.environ.get(k) for k in ("REPORTE_CORREO", "SMTP_USUARIO", "SMTP_CLAVE"))
    if not clave_zip and not correo:
        print("Falta cómo entregar el reporte: REPORTE_CLAVE o REPORTE_CORREO + SMTP_USUARIO + SMTP_CLAVE.", file=sys.stderr)
        return 2
    os.makedirs(SALIDA, exist_ok=True)
    wb = Workbook()
    fallos = construir(wb)
    ruta = os.path.join(SALIDA, f"deprofe-analitica-{datetime.datetime.now(ZoneInfo(ZONA)):%Y-%m-%d}.xlsx")
    wb.save(ruta)
    total = len(HOJAS) + 1
    print(f"Reporte: {total - fallos} de {total} hojas con datos.")
    if correo:
        enviar_correo(ruta)
        print("Enviado por correo.")
    if clave_zip:
        print("Cifrado:", cifrar(ruta, clave_zip))
    # El Excel sin cifrar no se publica: el repositorio es público.
    os.remove(ruta)
    return 1 if fallos == total else 0


if __name__ == "__main__":
    sys.exit(main())
