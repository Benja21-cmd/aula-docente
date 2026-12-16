# Analítica de DeProfe!

Mide cuánta gente entra, cuándo, qué especialidad prueba más, cómo le va y si la página falla, con
PostHog (plan gratis: 1 millón de eventos al mes). Sin clave, el sitio no descarga ni envía nada.

## Activarla
1. Crear cuenta en posthog.com y un proyecto. Copiar la **Project API Key** (`phc_...`; es pública).
2. En GitHub: Settings > Secrets and variables > Actions > **Variables** > `POSTHOG_KEY` = esa clave.
   Si el proyecto está en la región de la UE: `POSTHOG_HOST` = `https://eu.i.posthog.com`.
   (Si el sitio se compila en Cloudflare, cargar las mismas variables con prefijo `VITE_`:
   `VITE_POSTHOG_KEY` y `VITE_POSTHOG_HOST`.)
3. En PostHog: Project settings > **Timezone = America/Santiago** (para que las horas salgan en hora de Chile).
4. Publicar de nuevo. Para no ensuciar los datos al probar, abrir una vez el sitio con `?sinanalitica=1`
   en cada navegador propio (con `?sinanalitica=0` se vuelve a medir).

## Qué se registra (solo datos de uso; nunca nombre, WhatsApp ni colegio)
Todos los eventos llevan la especialidad que se estudia (`esp`), el dispositivo, navegador, sistema,
tamaño de pantalla, de dónde llegó la persona y la hora.
- `$pageview`: cada página que se abre.
- `especialidad_elegida` (esp), `ensayo_iniciado` (esp, preguntas, retomado), `ensayo_abandonado`,
  `ensayo_terminado` (esp, tipo, año, total, correctas, pct, segundos), `practica_terminada` (esp, preguntas, aciertos),
  `pregunta_respondida` (id, ok, repaso), `pregunta_reportada` (id, motivo, enviado),
  `tema_cambiado`, `compartir_sitio`, `registro_enviado` (origen, esp).
- `$exception`: errores de la página. `$web_vitals`: velocidad real de carga en el dispositivo de cada persona.

## Cómo monitorear (PostHog > Dashboards > New dashboard "DeProfe!")
Cada gráfico se crea en Product analytics > New insight. Se guardan en el dashboard.
1. **Personas por día**: Trends, evento `$pageview`, "Unique users", intervalo día.
2. **Sesiones y duración**: pestaña Web analytics (visitantes, sesiones, páginas más vistas, dispositivos,
   navegadores, de dónde llegan) y su tabla "Active hours" para ver **a qué hora** se conectan.
3. **A qué hora, con detalle**: Trends, `$pageview`, "Unique users", intervalo hora, últimos 7 días.
4. **Especialidades más probadas**: Trends, `especialidad_elegida`, desglose por `esp`, gráfico de barras.
   Para ver las más usadas en la práctica: `pregunta_respondida` desglosada por `esp`.
5. **Rendimiento por especialidad**: Trends, `ensayo_terminado`, valor promedio de `pct`, desglose por `esp`.
6. **Embudo de uso**: Funnels: `especialidad_elegida` > `pregunta_respondida` > `ensayo_iniciado` > `ensayo_terminado`.
7. **Preguntas más falladas**: Trends, `pregunta_respondida` con filtro `ok = false`, desglose por `id`,
   tabla ordenada de mayor a menor (sirve para auditar preguntas).
8. **Quién vuelve**: Retention, evento `$pageview`, semanal.
9. **Fallas**: pestaña Error tracking (errores de la página) y Web analytics > Web vitals (qué tan rápido
   carga en los celulares reales).
10. **Reportes de preguntas**: Trends, `pregunta_reportada`, desglose por `motivo`.

También conviene mirar el panel de Cloudflare (Analytics & Logs): ancho de banda y solicitudes, para decidir
costos. PostHog mide personas y uso; Cloudflare mide tráfico del servidor.

## Privacidad
Sin cookies, sin grabación de pantalla, sin captura automática de clics, sin guardar la IP (por eso no hay
mapa de ubicación) y respetando "No rastrear". Si se agrega un aviso de privacidad, mencionar este uso.

## Reporte nocturno en Excel
Cada noche (≈ 23:30 hora de Chile) el flujo "Reporte nocturno de analítica" arma un Excel con todo:
resumen de las últimas 24 horas y 30 días, por día, por hora, por día de la semana, especialidades,
embudo, ensayos, preguntas más falladas y reportadas, páginas, dispositivos, de dónde llegan,
quién vuelve, errores, velocidad de carga y todos los eventos.

El repositorio es público, así que el archivo nunca se deja abierto. Se entrega de una de estas formas
(o ambas):
- **Correo:** secretos `REPORTE_CORREO` (a dónde llega), `SMTP_USUARIO` (el Gmail que envía) y
  `SMTP_CLAVE` (contraseña de aplicación de Google).
- **Descarga cifrada:** secreto `REPORTE_CLAVE` (la contraseña del .zip). El archivo queda en la
  ejecución del flujo (Actions > Reporte nocturno de analítica > Artifacts), 30 días.

Además se necesita el secreto `POSTHOG_PERSONAL_API_KEY`: en PostHog, foto de perfil >
Personal API keys > Create, con permiso de lectura de consultas ("Query: Read"). El número del
proyecto es 822172 (variable opcional `POSTHOG_PROJECT_ID`).
Para correrlo ya: Actions > Reporte nocturno de analítica > Run workflow.
