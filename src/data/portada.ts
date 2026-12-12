/**
 * Foto de la franja de bienvenida que va arriba de los niveles. Mientras no haya foto, la franja
 * no se muestra y la pantalla queda como siempre. Ruta bajo /public, por ejemplo "/img/portada.webp".
 */
export const PORTADA: {
  foto?: string;
  /** Qué parte de la foto debe quedar a la vista al recortarla (CSS object-position). */
  enfoque?: string;
  alt: string;
} = {
  foto: "/img/portada.webp",
  alt: "Docentes conversando y revisando material de estudio.",
};
