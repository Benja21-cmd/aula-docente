# Registro "avísame de mi prueba": dónde caen los datos

El sitio no tiene base de datos. Cuando alguien deja su nombre, WhatsApp, colegio (RBD) y la fecha de
su prueba, el navegador los envía a un pequeño script de Google que los anota en **una hoja de cálculo
tuya**. Es gratis, y la hoja se puede filtrar, ordenar y exportar.

Mientras no configures la dirección del script, **el registro se muestra igual** (campana, invitaciones y
página **Mis datos**), con un aviso de que es vista previa: los datos se quedan en el dispositivo y no se
envían. Quien ya dejó sus datos los manda solo cuando vuelva a abrir el sitio una vez configurada la
dirección.

## Activarlo (5 minutos)

1. Crea una hoja de cálculo nueva en Google Sheets (por ejemplo "DeProfe! registros").
2. Menú **Extensiones > Apps Script**. Borra lo que haya y pega el contenido de
   `docs/registro-apps-script.gs`. Guarda.
3. **Implementar > Nueva implementación > Aplicación web**:
   - Ejecutar como: **yo**.
   - Quién tiene acceso: **cualquier persona**.
   - Autoriza los permisos que pide Google y copia la **URL de la aplicación web** (termina en `/exec`).
4. En GitHub, en el repositorio: **Settings > Secrets and variables > Actions > Variables > New
   repository variable**. Nombre `REGISTRO_URL`, valor: la URL del paso anterior.
5. En la pestaña **Actions**, vuelve a ejecutar "Publicar en GitHub Pages" (Re-run) o haz cualquier
   cambio en `main`. Al terminar, el registro queda visible.

Para probarlo: abre el sitio, toca la campana, completa los tres pasos y revisa que aparezca una fila en
la pestaña **Registros** de la hoja.

## Qué queda en la hoja

Una fila por persona (si corrige sus datos, se actualiza la misma fila, identificada por el WhatsApp):
nombre, WhatsApp, RBD, colegio, comuna, región, dependencia, fecha de la prueba, especialidad, desde
dónde se registró (barra, resumen, ensayo o menú) y estado. Las últimas columnas ("Mensaje antes",
"Mensaje después", "Cómo les fue", "¿Nos recomendaría?", "Comentario") son para que tú anotes a mano
cuando les escribas.

Si alguien toca **Borrar mis datos**, su fila queda marcada como `BAJA`: no le escribas.

## Reportes de preguntas

El botón **Reportar pregunta** (al final de cada pregunta, en práctica y ensayo) usa la misma dirección
del script y crea una pestaña **Reportes** con una fila por aviso: fecha, pregunta (por ejemplo
`2023-28`), prueba y número, especialidad, motivo (ortografía o redacción, respuesta correcta distinta,
imagen, error en la explicación u otra cosa), lo que escribió la persona, la alternativa que marcó y un
estado "Nuevo". La última columna ("Qué se corrigió") es para ti. No se guarda nombre ni contacto. Si ya
tenías el script pegado, **vuelve a pegar el archivo nuevo** y publícalo otra vez ("Administrar
implementaciones" → editar → nueva versión) para que reciba los reportes.

Todos los reportes se guardan: el script no pone tope por minuto ni por total. Si algo falla al guardar
(por ejemplo, un mensaje con un formato raro), el mensaje original queda en la pestaña **Sin procesar**
para que lo revises a mano. Cada vez que cambie este archivo hay que volver a pegarlo y publicar una
**nueva versión**; si solo se pega y no se publica, la dirección sigue usando el script anterior.

## Calificaciones del sitio

Al terminar su **tercer ensayo**, en la pantalla de resultados (unos segundos después de verlos), se abre la
ventana **¿Cómo ha sido tu experiencia?**: de 1 a 5 estrellas y un comentario opcional (hasta 1.500
caracteres). Quien ya llevaba 3 ensayos o más la ve al terminar su próximo ensayo. Solo se muestra en el
resultado de un ensayo recién hecho, no al volver a mirar uno guardado. Después:

- si **responde**: no vuelve a salir hasta pasados **30 días y 3 ensayos nuevos** (las dos cosas);
- si toca **"Ahora no"**, la cierra o pulsa Escape: vuelve a salir tras **3 ensayos nuevos**.

Todos estos números están en `CONFIG_ENCUESTA` (`src/lib/calificacion.ts`). La respuesta solo se da por
guardada si el envío sale bien; si falla, la persona ve el error y puede reintentar sin perder lo escrito.
Los datos llegan a la pestaña **Calificaciones** (fecha, estrellas, comentario, especialidad, ensayos hechos,
nombre y contacto si dejó su registro, y versión de la encuesta). Para que lleguen hay que **volver a pegar
`docs/registro-apps-script.gs` y publicar una nueva versión** (igual que en Reportes). Si no se actualiza, los
comentarios se cortan en 600 caracteres y no se guarda la versión. Las veces que se mostró y las que se
pospuso quedan en la analítica (`encuesta_mostrada`, `encuesta_postergada`, `encuesta_respondida`); las
postergadas no entran en el promedio.

## Cómo escribirles

Recomendado: WhatsApp Business (la app gratuita). Les escribes tú o Víctor, con tu propio número, el día
antes de la prueba y unos días después. Ordena la hoja por "Fecha de la prueba" para ver a quién
escribirle cada día. Para pocos cientos de personas no hace falta nada más; si crece mucho, hay que pasar
a la API oficial de WhatsApp, que exige plantillas aprobadas por Meta y tiene costo.

## Detalles que conviene saber

- El texto de aceptación del formulario promete **máximo 3 mensajes** y que pueden pedir el borrado. Si
  vas a hacer algo distinto (por ejemplo, enviar promociones), cambia ese texto en
  `src/components/Registro.tsx` y avisa en él para qué se usarán los datos.
- El navegador no puede leer la respuesta del script (limitación de Google), así que un registro se da por
  enviado cuando la petición sale. Si el celular estaba sin conexión, el sitio lo reintenta la próxima vez
  que se abra.
- Los datos también quedan en el dispositivo de la persona (para mostrarle su cuenta regresiva). Se borran
  con **Borrar mis datos**.
- El directorio de colegios es el Directorio Oficial de Establecimientos del Mineduc (12.004
  establecimientos funcionando, versión 2026). Se actualiza cada año ejecutando el workflow **Directorio
  de RBD** en Actions; deja el archivo en `public/data/establecimientos.json`.
