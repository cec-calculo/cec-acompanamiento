/**
 * Capturas de alumnos. Guarda cada imagen en public/images/testimonios/
 * y agrega una línea aquí. Tapa nombres y números antes de subirlas.
 *
 * Mientras la lista esté vacía, la sección no aparece en la página publicada
 * (en local se ven recuadros de ejemplo).
 */
export type Testimonio = {
  src: string;
  alt: string;
  ancho: number;
  alto: number;
};

export const testimonios: Testimonio[] = [
  { src: "/images/testimonios/alumno-1.webp", alt: "Chat de WhatsApp: una alumna escribe «Pasé cálculo» y el profe la felicita.", ancho: 720, alto: 750 },
  { src: "/images/testimonios/alumno-3.webp", alt: "Chat de WhatsApp: un alumno cuenta que sacó 15 en su último examen.", ancho: 720, alto: 985 },
  { src: "/images/testimonios/alumno-2.webp", alt: "Chat de WhatsApp: una alumna dice que el acompañamiento la ayuda a entender los problemas que no le salen.", ancho: 720, alto: 800 },
  { src: "/images/testimonios/alumno-4.webp", alt: "Chat de WhatsApp: una alumna cuenta que casi todos sacaron menos de 10, solo 3 aprobaron y ella sacó 14.", ancho: 720, alto: 910 },
  { src: "/images/testimonios/alumno-5.webp", alt: "Chat de WhatsApp: una alumna dice que le va mejor que el ciclo pasado.", ancho: 720, alto: 725 },
  { src: "/images/testimonios/alumno-6.webp", alt: "Chat de WhatsApp: una alumna escribe «Aprobé», aunque esperaba sacar más nota.", ancho: 720, alto: 930 },
];
