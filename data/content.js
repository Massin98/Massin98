/**
 * CONTENIDO CENTRALIZADO — ANTONIO MASSIN
 *
 * Instrucciones de uso:
 * - Para agregar un proyecto, obra o certificado, añade un nuevo objeto dentro del arreglo `items` correspondiente.
 * - Para editar, modifica los textos o rutas de imagen directamente.
 * - Para eliminar, borra el objeto del arreglo.
 * - Cuando tengas tus fotografías reales, colócalas en `assets/img/...` y reemplaza `imagen: null`
 *   por la ruta relativa, por ejemplo: `imagen: "assets/img/arte/obra-01.jpg"`.
 */

export const portfolioContent = {
  hero: {
    nombre: "ANTONIO MASSIN",
    tituloPrincipal: "Artista Multidisciplinario",
    subtitulo:
      "Soy un artista que busca, a través del arte, las herramientas digitales y la experiencia en organización comunitaria, expresar ideas, visibilizar propuestas y transformar entornos",
    imagen: "assets/img/hero/Foto-portada.jpeg",
    imagenAlt: "Fotografía principal de Antonio Massin",
    imagenPlaceholder: "Espacio reservado — Fotografía principal (4:5)"
  },

  about: {
    indice: "01",
    titulo: "Sobre mí",
    intro: "Una práctica transversal entre la sensibilidad artística, la acción colectiva y la innovación tecnológica.",
    biografia: [
      "Soy una persona creativa, curiosa y comprometida con el aprendizaje constante. Mi trayectoria reúne distintas experiencias en el arte, la organización comunitaria y la formación académica, áreas que me han permitido desarrollar una visión multidisciplinaria.",
      "Como artista, encuentro en la expresión visual una forma de comunicar ideas y conectar con las personas a través de la pintura, el muralismo y la creación gráfica.",
      "En el ámbito comunitario, he participado en iniciativas sociales, procesos de formación y actividades orientadas a fortalecer la participación y generar cambios positivos en nuestro entorno.",
      "Mi formación universitaria, aún en desarrollo, me ha acercado a las herramientas digitales, mientras que distintos cursos han fortalecido mi interés por la tecnología. Actualmente, continúo aprendiendo sobre marketing digital e inteligencia artificial para explorar nuevas formas de crear, comunicar y desarrollar proyectos.",
      "Creo en la creatividad como una herramienta para conectar conocimientos, construir propuestas y transformar realidades."
    ],
    imagen: "assets/img/about/foto-sobre-mi.jpg",
    imagenAlt: "Retrato de Antonio Massin",
    imagenPlaceholder: "Espacio reservado — Retrato personal (3:4)",
    pilares: [
      {
        titulo: "Arte y expresión",
        descripcion: "Exploración visual, obra y procesos creativos."
      },
      {
        titulo: "Liderazgo y comunidad",
        descripcion: "Gestión cultural, impacto social y trabajo colaborativo."
      },
      {
        titulo: "Marketing e IA",
        descripcion: "Estrategia digital, narrativa y herramientas de inteligencia artificial."
      }
    ]
  },

  arte: {
    indice: "02",
    titulo: "Arte y expresión artística",
    intro:
      "Galería diseñada para respetar las proporciones originales de cada obra o fotografía, sin recortes forzados.",
    items: [
      {
        id: "arte-01",
        titulo: "[Espacio reservado] Obra o serie 01",
        categoria: "Técnica / Disciplina",
        anio: "Año",
        descripcion: "Espacio reservado para descripción de la obra, dimensiones o contexto creativo.",
        imagen: null,
        imagenPlaceholder: "Obra 01 — Proporción original"
      },
      {
        id: "arte-02",
        titulo: "[Espacio reservado] Obra o serie 02",
        categoria: "Técnica / Disciplina",
        anio: "Año",
        descripcion: "Espacio reservado para descripción de la obra, dimensiones o contexto creativo.",
        imagen: null,
        imagenPlaceholder: "Obra 02 — Proporción original"
      },
      {
        id: "arte-03",
        titulo: "[Espacio reservado] Obra o serie 03",
        categoria: "Técnica / Disciplina",
        anio: "Año",
        descripcion: "Espacio reservado para descripción de la obra, dimensiones o contexto creativo.",
        imagen: null,
        imagenPlaceholder: "Obra 03 — Proporción original"
      }
    ]
  },

  liderazgo: {
    indice: "03",
    titulo: "Liderazgo y gestión comunitaria",
    intro:
      "Iniciativas, coordinación de proyectos y experiencias orientadas al desarrollo comunitario y la colaboración.",
    items: [
      {
        id: "liderazgo-01",
        titulo: "Recuperación de gradas peatonales.",
        categoria: "",
        anio: "2023.",
        descripcion:
          "Proyecto de recuperación comunitaria en el que participé en la planificación, el diseño del mural y su ejecución colectiva.",
        imagen: "assets/img/liderazgo/Mural gradas.jpeg",
        imagenPlaceholder: "Fotografía de proyecto comunitario 01"
      },
      {
        id: "liderazgo-02",
        titulo: "Mural de monseñor Romero.",
        categoria: "",
        anio: "2023.",
        descripcion:
          "Mural de temática social que rescata la memoria y el mensaje de monseñor Romero. Diseñado a partir de ideas recopiladas en un taller comunitario, con una ejecución colectiva en la que tuve una participación principal.",
        imagen: "assets/img/liderazgo/Mural Mons. Romero.jpg",
        imagenPlaceholder: "Fotografía de proyecto comunitario 02"
      },
      {
        id: "liderazgo-03",
        titulo: "Mural artístico.",
        categoria: "",
        anio: "2024.",
        descripcion:
          "Intervención artística orientada a dar color y revitalizar el espacio comunitario, cuyo diseño y ejecución estuvieron a mi cargo.",
        imagen: "assets/img/liderazgo/Mural artistico.jpg",
        imagenPlaceholder: "Fotografía de proyecto comunitario 03"
      },
      {
        id: "liderazgo-04",
        titulo: "Fachada de la casa comunal.",
        categoria: "",
        anio: "2025.",
        descripcion:
          "Intervención artística realizada como resultado de un taller de muralismo en el marco de un proyecto de horas sociales. Estuve a cargo del diseño y participé en su ejecución colectiva.",
        imagen: "assets/img/liderazgo/Fachada casa comnual.jpeg",
        imagenPlaceholder: "Fotografía de proyecto comunitario 04"
      },
      {
        id: "liderazgo-05",
        titulo: "Fachada de espacio psicosocial.",
        categoria: "",
        anio: "2025.",
        descripcion:
          "Intervención artística orientada a crear un ambiente creativo y acogedor para niños y niñas en el espacio de atención psicológica de Las Margaritas, cuyo diseño y ejecución estuvieron a mi cargo.",
        imagen: "assets/img/liderazgo/Fachada Espacio Psicosocial.jpeg",
        imagenPlaceholder: "Fotografía de proyecto comunitario 05"
      }
    ]
  },

  marketing: {
    indice: "04",
    titulo: "Marketing digital e inteligencia artificial",
    intro:
      "Proyectos de comunicación estratégica, posicionamiento digital y aplicación práctica de inteligencia artificial.",
    items: [
      {
        id: "marketing-01",
        titulo: "[Espacio reservado] Caso o proyecto 01",
        categoria: "Estrategia / IA",
        anio: "Año",
        descripcion: "Espacio reservado para explicar el reto, la estrategia aplicada y los resultados obtenidos.",
        imagen: null,
        imagenPlaceholder: "Visual de proyecto Marketing e IA 01"
      },
      {
        id: "marketing-02",
        titulo: "[Espacio reservado] Caso o proyecto 02",
        categoria: "Estrategia / IA",
        anio: "Año",
        descripcion: "Espacio reservado para explicar el reto, la estrategia aplicada y los resultados obtenidos.",
        imagen: null,
        imagenPlaceholder: "Visual de proyecto Marketing e IA 02"
      }
    ]
  },

  formacion: {
    indice: "05",
    titulo: "Formación y certificaciones",
    intro:
      "Registro estructurado de estudios académicos, cursos especializados y certificaciones.",
    items: [
      {
        id: "cert-01",
        tipo: "Formación / Certificado",
        titulo: "[Espacio reservado] Título o certificación 01",
        institucion: "Institución emisora",
        anio: "Año"
      },
      {
        id: "cert-02",
        tipo: "Formación / Certificado",
        titulo: "[Espacio reservado] Título o certificación 02",
        institucion: "Institución emisora",
        anio: "Año"
      },
      {
        id: "cert-03",
        tipo: "Formación / Certificado",
        titulo: "[Espacio reservado] Título o certificación 03",
        institucion: "Institución emisora",
        anio: "Año"
      }
    ]
  },

  contacto: {
    indice: "06",
    titulo: "Contacto",
    intro:
      "Abierto a colaboraciones creativas, proyectos comunitarios y consultoría en estrategia digital.",
    correo: "[Espacio reservado] correo@ejemplo.com",
    ubicacion: "[Espacio reservado] Ciudad, País",
    redes: [
      { nombre: "LinkedIn", url: "#" },
      { nombre: "Instagram", url: "#" },
      { nombre: "Behance / Portafolio", url: "#" }
    ]
  }
};
