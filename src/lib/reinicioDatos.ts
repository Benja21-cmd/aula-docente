/**
 * Reinicio general de lo guardado en cada dispositivo (especialidad, progreso, bienvenida, avisos…).
 *
 * Para volver a empezar de cero en todos los dispositivos, cambia esta versión: la próxima vez que
 * cada persona entre se borra todo lo que empiece con «deprofe.» (menos el modo claro u oscuro) y se anota la versión, así que
 * ocurre una sola vez por dispositivo. Sin datos guardados la persona cae en «Elige qué vas a
 * estudiar» y ve la bienvenida.
 */
export const VERSION_DATOS = "2026-12-12";

/**
 * Código que corre en el <head>, antes que el resto de la página, para que ni el HTML ni la
 * aplicación lean datos viejos. El mismo texto se usa en las pruebas.
 */
export const SCRIPT_REINICIO = `try{var v=${JSON.stringify(VERSION_DATOS)};if(localStorage.getItem("deprofe.datos")!==v){var a=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf("deprofe.")===0&&k!=="deprofe.tema.v1")a.push(k)}a.forEach(function(k){localStorage.removeItem(k)});localStorage.setItem("deprofe.datos",v)}}catch(_){}`;
