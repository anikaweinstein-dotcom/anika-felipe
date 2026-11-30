// ======= DATOS DEL CLIENTE =======
// Esto es lo único que se cambia. Lo demás arma la página solo.
window.DATOS = {
  cliente: "Felipe Zorrilla",
  yo: "Anika Weinstein",
  titulo: "Tu marca personal en redes",
  resumen: "Contar la historia del emprendedor detrás de Zasdoc: de la Marina a los negocios, los miedos, los aprendizajes y las conferencias.",
  actualizado: "2026-11-30",
  colores: { marca: "#1E2630", acento: "#C8A97E", fondo: "#F6F3EE" },
  fuente: "Outfit",
  fuenteTitulos: "Cormorant Garamond",
  contacto: "",

  logros: [
    { numero: "17", texto: "publicaciones en tu Instagram, todas desde el 12 de octubre" },
    { numero: "138 mil", texto: "vistas de los reels" },
    { numero: "773", texto: "veces que la gente compartió tus publicaciones" },
    { numero: "709", texto: "seguidores hoy" }
  ],

  redes: {
    nota: "Todo lo que hay en tu Instagram lo hice y lo edité yo: 13 reels y 4 fotos. Muchos reels salen en colaboración con Zasdoc, así suman vistas en las dos cuentas. Los números son los que muestra Instagram hoy, 30 de noviembre.",
    totales: [
      { numero: "138.140", texto: "vistas" },
      { numero: "1.168", texto: "me gusta" },
      { numero: "204", texto: "comentarios" },
      { numero: "773", texto: "veces compartidos" }
    ],
    publicaciones: [
      { fecha: "2026-11-26", titulo: "\"Hola, soy Felipe Zorrilla\": conferencia", tipo: "Reel", cuentas: "con Zasdoc", link: "https://www.instagram.com/reel/DgNdna9S1S8/", vistas: 830, meGusta: 28, comentarios: 3, compartidos: 4 },
      { fecha: "2026-11-25", titulo: "No te estreses más por un trámite", tipo: "Reel", cuentas: "con Zasdoc", link: "https://www.instagram.com/reel/DgJtA7Ogfyg/", vistas: 40300, meGusta: 170, comentarios: 5, compartidos: 38, destacado: true },
      { fecha: "2026-11-21", titulo: "Gracias a los primeros usuarios", tipo: "Foto", cuentas: "con Zasdoc", link: "https://www.instagram.com/p/DgBgGunGx0V/", meGusta: 59, comentarios: 12 },
      { fecha: "2026-11-19", titulo: "¿Duplicado de DNI? Entrevista afuera de RENIEC", tipo: "Reel", cuentas: "con Zasdoc", link: "https://www.instagram.com/reel/Df7KTJQyrxn/", vistas: 37200, meGusta: 238, comentarios: 13, compartidos: 39, destacado: true },
      { fecha: "2026-11-17", titulo: "El trámite que todos odian: lunas polarizadas", tipo: "Reel", cuentas: "con Zasdoc", link: "https://www.instagram.com/reel/Df18DuQNKCi/", vistas: 1794, meGusta: 44, comentarios: 10, compartidos: 78 },
      { fecha: "2026-11-13", titulo: "Trámites hechos a tu medida", tipo: "Reel", cuentas: "con Zasdoc", link: "https://www.instagram.com/reel/DfrvnclN4_p/", vistas: 20300, meGusta: 25, comentarios: 3, compartidos: 78, destacado: true },
      { fecha: "2026-11-11", titulo: "Te enseño a usar Zasdoc (Parte 1)", tipo: "Reel", cuentas: "con Zasdoc", link: "https://www.instagram.com/reel/DfnHMvgNj0z/", vistas: 1555, meGusta: 49, comentarios: 13, compartidos: 149, destacado: true },
      { fecha: "2026-11-09", titulo: "Los miedos que aparecen al emprender", tipo: "Reel", cuentas: "con Zasdoc", link: "https://www.instagram.com/reel/Dfh8opdyX0d/", vistas: 14300, meGusta: 39, comentarios: 4, compartidos: 20 },
      { fecha: "2026-11-04", titulo: "La mejor idea de negocio no se busca, se vive", tipo: "Reel", cuentas: "con Zasdoc", link: "https://www.instagram.com/reel/DfU0ZxFNk88/", vistas: 1469, meGusta: 33, comentarios: 4, compartidos: 88 },
      { fecha: "2026-11-01", titulo: "La app que te hace la vida más fácil", tipo: "Foto", cuentas: "con Zasdoc", link: "https://www.instagram.com/p/DfNcQyCm19q/", meGusta: 45, comentarios: 5 },
      { fecha: "2026-10-30", titulo: "Lanzamiento: Zasdoc ya está lista", tipo: "Reel", cuentas: "con Zasdoc", link: "https://www.instagram.com/reel/DfHovjuN_2Q/", vistas: 7107, meGusta: 89, comentarios: 31, compartidos: 93 },
      { fecha: "2026-10-27", titulo: "Ya viví varias vidas en una sola", tipo: "Foto", cuentas: "solo tu cuenta", link: "https://www.instagram.com/p/DfA1luYFlkD/", meGusta: 93, comentarios: 8 },
      { fecha: "2026-10-22", titulo: "¿Me da miedo que me copien? (Parte 2)", tipo: "Reel", cuentas: "con Zasdoc", link: "https://www.instagram.com/reel/Dezz1O-tNFN/", vistas: 1521, meGusta: 45, comentarios: 13, compartidos: 2 },
      { fecha: "2026-10-19", titulo: "¿No te da miedo que te copien la idea?", tipo: "Reel", cuentas: "con Zasdoc", link: "https://www.instagram.com/reel/DesOh3ptl-U/", vistas: 3488, meGusta: 40, comentarios: 17, compartidos: 66 },
      { fecha: "2026-10-16", titulo: "Algo grande se venía… ya llegó", tipo: "Reel", cuentas: "con Zasdoc", link: "https://www.instagram.com/reel/Dejv4wKNjJC/", vistas: 5217, meGusta: 50, comentarios: 29, compartidos: 104 },
      { fecha: "2026-10-14", titulo: "¿Cuántas horas perdiste en un trámite?", tipo: "Reel", cuentas: "con Zasdoc", link: "https://www.instagram.com/reel/Defq9TNN9Uc/", vistas: 3059, meGusta: 69, comentarios: 32, compartidos: 13 },
      { fecha: "2026-10-12", titulo: "Peru Tech Week", tipo: "Foto", cuentas: "solo tu cuenta", link: "https://www.instagram.com/p/Dealf7GFvrX/", meGusta: 52, comentarios: 2, compartidos: 1 }
    ]
  },

  objetivos: [
    { titulo: "Perfil armado como emprendedor", detalle: "Biografía, historias destacadas (Mi historia, Conferencias, Trámites, Cómo usar Zasdoc) y publicaciones constantes desde octubre.", estado: "hecho" },
    { titulo: "Estilo propio, distinto al de Zasdoc", detalle: "Historias contadas en primera persona, con letra elegante, fundidos suaves y tu firma al final.", estado: "hecho" },
    { titulo: "Que te conozcan como emprendedor, no solo como Zasdoc", detalle: "Los reels de tu historia (los miedos, la idea de negocio, el miedo a que te copien) generan conversación: hasta 17 comentarios y 88 compartidos.", estado: "curso", progreso: 40 },
    { titulo: "Mostrar tus conferencias y eventos", detalle: "Ya están Peru Tech Week y la charla del 26 de noviembre. Falta convertir cada evento en contenido.", estado: "curso", progreso: 30 }
  ],

  avances: [
    { fecha: "2026-11-26", titulo: "Historia del fundador en conferencia", detalle: "Primer video con tu estilo propio: texto en primera persona, sin voz, con tu firma al final.", link: "https://www.instagram.com/reel/DgNdna9S1S8/", textoLink: "Ver reel" },
    { fecha: "2026-11-25", titulo: "\"No te estreses más por un trámite\": 40 mil vistas", detalle: "El reel con más vistas en tu cuenta.", link: "https://www.instagram.com/reel/DgJtA7Ogfyg/", textoLink: "Ver reel" },
    { fecha: "2026-11-19", titulo: "Entrevista afuera de RENIEC: 37 mil vistas", detalle: "El reel con más me gusta (238).", link: "https://www.instagram.com/reel/Df7KTJQyrxn/", textoLink: "Ver reel" },
    { fecha: "2026-11-09", titulo: "\"Los miedos que aparecen al emprender\": 14 mil vistas", detalle: "Tu lado más humano y transparente. Funciona muy bien.", link: "https://www.instagram.com/reel/Dfh8opdyX0d/", textoLink: "Ver reel" },
    { fecha: "2026-11-04", titulo: "La mejor idea de negocio no se busca, se vive", detalle: "Compartido 88 veces: la gente lo manda a otros.", link: "https://www.instagram.com/reel/DfU0ZxFNk88/", textoLink: "Ver reel" },
    { fecha: "2026-10-30", titulo: "Lanzamiento de Zasdoc desde tu cuenta", detalle: "7 mil vistas, 31 comentarios y 93 veces compartido.", link: "https://www.instagram.com/reel/DfHovjuN_2Q/", textoLink: "Ver reel" },
    { fecha: "2026-10-19", titulo: "Serie \"¿No te da miedo que te copien?\"", detalle: "Dos partes que abrieron la conversación sobre emprender: 30 comentarios entre las dos.", link: "https://www.instagram.com/reel/DesOh3ptl-U/", textoLink: "Ver Parte 1" },
    { fecha: "2026-10-12", titulo: "Arrancamos tu cuenta", detalle: "Primera publicación: Peru Tech Week. Desde ahí, 17 publicaciones en 7 semanas." }
  ],

  proximos: [
    "Más historias en primera persona: la Marina, PLAZ, los primeros clientes",
    "Un video por cada conferencia o evento",
    "Seguir con los temas de emprender que más conversación generan",
    "Contenido solo para tu cuenta, separado de Zasdoc, para que crezca tu marca personal"
  ]
};
