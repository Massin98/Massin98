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
    imagen: "assets/img/hero/retrato-portafolio.png",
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
    imagen: "assets/img/about/Foto-sobre-mi.jpg",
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
        id: "arte-reinterpretacion",
        titulo: "Reinterpretación de rostro",
        categoria: "Acrílico sobre lienzo",
        anio: "2019",
        descripcion: "",
        imagen: "assets/img/arte/reinterpretacion-imagen-de-la-web.jpg"
      },
      {
        id: "arte-galaxia",
        titulo: "Galaxia",
        categoria: "Acrílico sobre lienzo",
        anio: "2019",
        descripcion: "",
        imagen: "assets/img/arte/galaxia.jpg"
      },
      {
        id: "arte-chompipe",
        titulo: "Chompipe",
        categoria: "Acrílico sobre lienzo",
        anio: "2020",
        descripcion: "",
        imagen: "assets/img/arte/chompipe.jpg"
      },
      {
        id: "arte-tarde-dulce",
        titulo: "Tarde dulce",
        categoria: "Acrílico sobre lienzo",
        anio: "2020",
        descripcion: "",
        imagen: "assets/img/arte/pan-dulce.jpg"
      },
      {
        id: "arte-triptico-torogoz",
        titulo: "Tríptico Torogoz",
        categoria: "Acrílico sobre lienzo",
        anio: "2020",
        descripcion: "",
        imagen: "assets/img/arte/triptico-torogoz.jpg"
      },
      {
        id: "arte-baby-groot",
        titulo: "Baby Groot",
        categoria: "Acrílico sobre lienzo",
        anio: "2022",
        descripcion: "",
        imagen: "assets/img/arte/mini-grood.jpg"
      },
      {
        id: "arte-pedro",
        titulo: "Pedro",
        categoria: "Acuarela sobre lienzo",
        anio: "2024",
        descripcion: "",
        imagen: "assets/img/arte/pedro.jpg"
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
    items: [],
    practicas: {
      titulo: "Prácticas de marketing digital e IA",
      intro:
        "Ejercicios prácticos desarrollados durante mi formación en marketing digital e inteligencia artificial, enfocados en la planificación de contenidos, el diseño gráfico y la comunicación publicitaria.",
      fila1: [
        {
          id: "practica-calendario",
          titulo: "Planificación de calendario editorial.",
          anio: "2026",
          imagen: "assets/img/marketing/presentacion_calendario_editorial.jpeg"
        },
        {
          id: "practica-valla",
          titulo: "Diseño de valla publicitaria.",
          anio: "2026",
          imagen: "assets/img/marketing/valla-publicitaria.jpg"
        }
      ],
      fila2: [
        {
          id: "practica-feed",
          titulo: "Diseño de publicación para feed.",
          anio: "2026",
          imagen: "assets/img/marketing/publicacion-feed.jpg"
        },
        {
          id: "practica-historia",
          titulo: "Diseño de publicación para historias.",
          anio: "2026",
          imagen: "assets/img/marketing/publicacion-historia.jpg"
        },
        {
          id: "practica-publicidad",
          titulo: "Diseño de publicidad digital.",
          anio: "2026",
          imagen: "assets/img/marketing/publicidad-historias.jpg"
        }
      ]
    }
  },

  formacion: {
    indice: "05",
    titulo: "Formación y certificaciones",
    intro:
      "Registro estructurado de estudios académicos, cursos especializados y certificaciones.",
    grupos: [
      {
        id: "arte",
        titulo: "Arte y expresión artística",
        items: [
          {
            id: "cert-acuarela",
            titulo: "Taller: Principios básicos de la acuarela.",
            institucion: "AGEF — Universidad de El Salvador",
            anio: 2024,
            imagen: "assets/img/certificados/principios-basicos-de-la-acuarela.jpeg"
          }
        ]
      },
      {
        id: "liderazgo",
        titulo: "Liderazgo y gestión comunitaria",
        items: [
          {
            id: "cert-jovenes-innovadores",
            titulo: "Jóvenes Innovadores: Construyendo Oportunidades de Desarrollo Sostenible con Tecnología en El Salvador.",
            institucion: "FUSALMO / Red de Juventudes FUSALMO",
            anio: 2026,
            imagen: "assets/img/certificados/jovenes-innovadores.jpeg"
          },
          {
            id: "cert-inclusion",
            titulo: "Inclusión.",
            institucion: "Certificado de logro en línea (Verified)",
            anio: 2026,
            imagen: "assets/img/certificados/inclusion.jpeg"
          },
          {
            id: "cert-cultura-paz",
            titulo: "Cultura de Paz.",
            institucion: "Certificado de logro en línea (Verified)",
            anio: 2026,
            imagen: "assets/img/certificados/cultura-de-paz.jpeg"
          },
          {
            id: "cert-participacion-juvenil",
            titulo: "Participación Juvenil.",
            institucion: "Certificado de logro en línea (Verified)",
            anio: 2026,
            imagen: "assets/img/certificados/participacion-juvenil.jpeg"
          },
          {
            id: "cert-medio-ambiente",
            titulo: "Medio Ambiente.",
            institucion: "",
            anio: 2026,
            imagen: "assets/img/certificados/medio-ambiente.jpeg"
          },
          {
            id: "cert-educacion-genero",
            titulo: "Escuela de educación en género.",
            institucion: "Asociación Equipo Maíz",
            anio: 2023,
            imagen: "assets/img/certificados/educacion-en-genero.jpeg"
          },
          {
            id: "cert-tiempo-para-mi",
            titulo: "Taller comunitario «Tiempo para mí».",
            institucion: "CIIE / ACNUR",
            anio: 2022,
            imagen: "assets/img/certificados/tiempo-para-mi-ciie.jpeg"
          },
          {
            id: "cert-sensibilizacion-derechos",
            titulo: "Jornada de Sensibilización en Derechos para las Personas con Discapacidad y Normativas Aplicables.",
            institucion: "CONAIPD / ACNUR",
            anio: 2022,
            imagen: "assets/img/certificados/sensibilización-en-derechos.jpeg"
          },
          {
            id: "cert-feminismo-genero",
            titulo: "Círculo de Estudio sobre Feminismo y Género.",
            institucion: "Asociación Equipo Maíz",
            anio: 2022,
            imagen: "assets/img/certificados/feminismo-y-genero.jpeg"
          },
          {
            id: "cert-analisis-estructural",
            titulo: "Escuela de análisis estructural y patriarcal para personas comunicadoras.",
            institucion: "Asociación Equipo Maíz",
            anio: 2021,
            imagen: "assets/img/certificados/analisis-estructural.jpeg"
          },
          {
            id: "cert-dirigentes-base",
            titulo: "Escuela de Formación de Dirigentes de Base.",
            institucion: "Asociación Equipo Maíz",
            anio: 2018,
            imagen: "assets/img/certificados/dirigentes-de-base.jpeg"
          },
          {
            id: "cert-cambia-tu-entorno",
            titulo: "Escuela de Liderazgo «Cambia tu Entorno».",
            institucion: "Juventud en Acción",
            anio: null,
            imagen: "assets/img/certificados/cambia-tu-entorno.jpeg"
          }
        ]
      },
      {
        id: "marketing",
        titulo: "Marketing digital e inteligencia artificial",
        items: [
          {
            id: "cert-ofimatica",
            titulo: "Ofimática Básico (Grado Digital).",
            institucion: "Ministerio de Educación de El Salvador",
            anio: 2016,
            imagen: "assets/img/certificados/ofimática-basico.jpeg"
          },
          {
            id: "cert-entrepreneurship",
            titulo: "Entrepreneurship.",
            institucion: "Cisco Networking Academy",
            anio: 2016,
            imagen: "assets/img/certificados/it-essentials.jpeg"
          },
          {
            id: "cert-it-essentials",
            titulo: "IT Essentials.",
            institucion: "Cisco Networking Academy / Fundación Salvador del Mundo",
            anio: 2016,
            imagen: "assets/img/certificados/it-essentials-2.jpeg"
          },
          {
            id: "cert-meta-dma",
            titulo: "Meta Certified Digital Marketing Associate.",
            institucion: "Meta",
            anio: 2026,
            imagen: "assets/img/certificados/meta-certified-digital-marketing-associate.png"
          }
        ]
      }
    ]
  },

  contacto: {
    indice: "06",
    titulo: "Contacto",
    intro: "Conversemos sobre nuevas ideas, proyectos y oportunidades de colaboración.",
    correo: "antoniopinedamassin@gmail.com",
    correoUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=antoniopinedamassin@gmail.com",
    telefono: "+503 7657-1824",
    telefonoHref: "tel:+50376571824",
    whatsappUrl:
      "https://wa.me/50376571824?text=Hola%2C%20Antonio.%20He%20visitado%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20ponerme%20en%20contacto%20contigo.",
    linkedin: {
      nombre: "LinkedIn",
      url: "https://www.linkedin.com/in/antoniomassin"
    }
  }
};
