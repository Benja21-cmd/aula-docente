# Analítica de DeProfe!

Mide visitas, personas conectadas y recorridos con PostHog (plan gratis: 1 millón de eventos al mes).
Mientras no haya clave, el sitio no descarga ni envía nada.

## Activarla
1. Crear cuenta en posthog.com y un proyecto. Copiar la **Project API Key** (empieza con `phc_`; es pública).
2. En GitHub: Settings > Secrets and variables > Actions > **Variables** > `POSTHOG_KEY` = esa clave.
   Si el proyecto está en la región de la UE, agregar también `POSTHOG_HOST` = `https://eu.i.posthog.com`.
3. Publicar de nuevo (push o ejecutar el flujo "Publicar en GitHub Pages").

## Qué se registra (solo datos de uso, nunca nombre, WhatsApp ni colegio)
- `$pageview`: cada página que se abre (visitas, páginas más vistas, personas conectadas ahora).
- `especialidad_elegida` (esp), `ensayo_iniciado` (esp, preguntas, retomado),
  `ensayo_terminado` (esp, tipo, año, total, correctas, pct, segundos),
  `practica_terminada` (esp, preguntas, aciertos), `pregunta_respondida` (ok, repaso),
  `tema_cambiado`, `compartir_sitio`, `registro_enviado` (origen, esp).

## Privacidad
Sin cookies, sin grabación de pantalla, sin captura automática de clics, sin guardar la IP y
respetando "No rastrear". Si se agrega un aviso de privacidad, mencionar este uso.
