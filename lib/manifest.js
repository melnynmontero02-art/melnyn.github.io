// ================================================================
//  ASHLY CAKE'S — ARCHIVO DE CONTENIDO
//  ================================================================
//  Este archivo controla TODO el texto y datos de la web.
//  Para editar: abre este archivo con el Bloc de Notas (Windows)
//  o cualquier editor de texto y cambia los valores entre comillas.
//
//  REGLAS IMPORTANTES:
//  ✅ Cambia solo lo que está entre comillas  "así"
//  ✅ Los números de precio NO llevan comillas
//  ❌ No borres comas, llaves { } ni corchetes [ ]
//  ❌ No cambies las palabras a la IZQUIERDA de los dos puntos :
//
//  Después de editar, guarda el archivo y recarga la página web.
// ================================================================

(function () {
  "use strict";
  window.__BRAND__ = {

    // ============================================================
    //  INFORMACIÓN GENERAL DEL NEGOCIO
    // ============================================================

    name:    "Ashly Cake's",       // Nombre del negocio (aparece en el título del navegador)
    tagline: "Repostería",         // Subtítulo debajo del logo

    // Texto del hero (la pantalla principal con el brownie girando)
    hero_headline: "Dulces que giran tu día",
    hero_sub:      "Repostería artesanal hecha con amor en Santo Domingo, RD",

    // ============================================================
    //  CONTACTO — cambia estos datos por los tuyos reales
    // ============================================================

    whatsapp_link: "https://wa.me/18299780229",  // Número de WhatsApp (formato internacional)
    whatsapp_text: "¡Hola! Quiero hacer un pedido 🎂",  // Mensaje preescrito al abrir WhatsApp
    instagram:     "https://www.instagram.com/ashlycakes_/",  // Tu Instagram
    email:         "hola@ashlycakes.do",        // Tu email
    address:       "Santo Domingo, República Dominicana",  // Tu dirección o zona

    // ============================================================
    //  PRODUCTOS — los 6 postres del menú
    //  Cada producto tiene: nombre, descripción corta, descripción
    //  larga (para el modal), precio (número sin RD$), foto y etiqueta.
    //
    //  ETIQUETAS disponibles: null (sin etiqueta), "Favorito",
    //  "Bestseller", "Nuevo", "Premium"
    // ============================================================

    products: [

      // ── PRODUCTO 1 ──────────────────────────────────────────
      {
        id:    "p-001",                          // NO cambiar este código
        name:  "Cheesecake Cerezas & Caramelo",  // Nombre que aparece en la tarjeta
        short: "Cheesecake cremoso con base de brownie, caramelo dorado y cerezas frescas.",  // Descripción corta (máx. 100 caracteres)
        long:  "Una base de brownie húmedo sostenida por una crema de queso perfectamente balanceada, bañada en caramelo artesanal y coronada con cerezas brillantes. El contraste perfecto entre lo suave y lo intenso.",  // Descripción larga (aparece al hacer clic)
        price:    125,                           // Precio en RD$ (solo el número, sin símbolo)
        currency: "RD$",                         // Símbolo de moneda
        photo:        "assets/img/cheesecake-cerezas.webp",         // Foto principal
        photo_detail: "assets/img/cheesecake-cerezas-detail.webp",  // Foto en el modal
        tag: null                                // Etiqueta: null = sin etiqueta
      },

      // ── PRODUCTO 2 ──────────────────────────────────────────
      {
        id:    "p-002",
        name:  "Tres Leches con Perlas",
        short: "El clásico dominicano elevado: esponjoso, bañado en tres leches y decorado con perlas de azúcar.",
        long:  "Bizcocho vainilla empapado en mezcla de tres leches, cubierto con crema chantilly y decorado con perlas nacaradas. Cada bocado es una explosión de suavidad que remite a los mejores momentos en familia.",
        price:    175,
        currency: "RD$",
        photo:        "assets/img/tres-leches.webp",
        photo_detail: "assets/img/tres-leches-detail.webp",
        tag: "Favorito"                          // Etiqueta dorada "Favorito"
      },

      // ── PRODUCTO 3 ──────────────────────────────────────────
      {
        id:    "p-003",
        name:  "Brownie Chocolate Intenso",
        short: "Brownie húmedo de chocolate oscuro con ganache fundido y chips crujientes.",
        long:  "Textura densa y fudgy en el interior, costra fina en el exterior. Elaborado con cacao 70% y ganache de cobertura oscura. Para los amantes del chocolate sin concesiones.",
        price:    225,
        currency: "RD$",
        photo:        "assets/img/brownie-chocolate.webp",
        photo_detail: "assets/img/brownie-chocolate-alt.webp",
        tag: "Bestseller"                        // Etiqueta roja "Bestseller"
      },

      // ── PRODUCTO 4 ──────────────────────────────────────────
      {
        id:    "p-004",
        name:  "Chocolate Dulce de Leche",
        short: "Capas de bizcocho de chocolate con crema de dulce de leche y perlas crocantes.",
        long:  "Dos capas de bizcocho húmedo de cacao separadas por una generosa capa de dulce de leche artesanal. Rematado con mousse de chocolate y drizzle dorado.",
        price:    200,
        currency: "RD$",
        photo:        "assets/img/choco-dulce.webp",
        photo_detail: "assets/img/choco-dulce-detail.webp",
        tag: null
      },

      // ── PRODUCTO 5 ──────────────────────────────────────────
      {
        id:    "p-005",
        name:  "Cheesecake Oreo & Dulce",
        short: "Cheesecake neoyorkino con base Oreo, dulce de leche y topping de galletas trituradas.",
        long:  "Base crujiente de Oreo molida, relleno de cheesecake vainilla de New York style, cubierto con dulce de leche espeso y coronado con trozos de Oreo y cerezas. El favorito de quienes no pueden elegir solo uno.",
        price:    300,
        currency: "RD$",
        photo:        "assets/img/cheesecake-oreo.webp",
        photo_detail: "assets/img/cheesecake-oreo-detail.webp",
        tag: "Nuevo"                             // Etiqueta morada "Nuevo"
      },

      // ── PRODUCTO 6 ──────────────────────────────────────────
      {
        id:    "p-006",
        name:  "Trío Choco-Vainilla",
        short: "Tres capas premium: bizcocho vainilla, ganache oscuro y mousse de chocolate con leche.",
        long:  "Arquitectura de sabores en tres pisos: base de bizcocho vainilla suave, capa intermedia de ganache oscuro brillante y cúspide de mousse de chocolate con leche. Cada rebanada es una experiencia completa.",
        price:    250,
        currency: "RD$",
        photo:        "assets/img/trio-capas.webp",
        photo_detail: "assets/img/trio-capas.webp",
        tag: "Premium"                           // Etiqueta oscura "Premium"
      }

    ], // ← no borrar esta coma

    // ============================================================
    //  MENÚ DE TEMPORADA — 3 postres especiales rotativos
    //  Cambia nombre, descripción y emoji cuando cambies la oferta.
    //  Lista de emojis útiles: 🍓🍋🥥🥭🍊🍫🎃🎄🌸
    // ============================================================

    seasonal: [
      { name: "Tarta Fresa & Limón",  desc: "Base crujiente, crema de limón y fresas frescas de temporada.",       emoji: "🍓" },
      { name: "Coco & Piña",          desc: "Bizcocho húmedo de coco con mermelada de piña y crema tropical.",      emoji: "🥥" },
      { name: "Mango Maracuyá",       desc: "Mousse ligero de mango con coulis de maracuyá y menta fresca.",        emoji: "🥭" }
    ],

    // ============================================================
    //  SERVICIOS PARA EVENTOS — 4 tarjetas de la sección Bodas
    //  Cambia nombre, descripción e ícono (usa emojis).
    // ============================================================

    events: [
      { name: "Tarta de Bodas",      desc: "Diseños personalizados para el día más especial.",               icon: "💍" },
      { name: "Mesa de Postres",     desc: "Variedad de bocados dulces para eventos y reuniones.",           icon: "🎉" },
      { name: "Torta de Cumpleaños", desc: "Personalizada con tu sabor favorito y decoración única.",        icon: "🎂" },
      { name: "Corporativo",         desc: "Presentaciones elegantes para eventos empresariales.",           icon: "🏢" }
    ],

    // ============================================================
    //  PASOS DEL PROCESO — "De tu mensaje a tu mesa"
    //  Los 4 pasos que explican cómo funciona el pedido.
    // ============================================================

    process: [
      { step: "01", title: "Escríbenos",   desc: "Cuéntanos qué quieres por WhatsApp. Te respondemos en minutos." },
      { step: "02", title: "Confirmamos",  desc: "Acordamos sabor, tamaño, fecha y método de entrega." },
      { step: "03", title: "Lo horneamos", desc: "Preparamos tu pedido con ingredientes frescos ese mismo día." },
      { step: "04", title: "Lo recibes",   desc: "Recoge en tienda o coordinamos entrega a domicilio." }
    ],

    // ============================================================
    //  TESTIMONIOS — opiniones de clientes
    //  stars: número del 1 al 5 (siempre usa 5 😄)
    //  location: barrio o zona del cliente
    // ============================================================

    testimonials: [
      {
        name:     "Carla M.",
        text:     "Pedí el Tres Leches para el cumpleaños de mi mamá y lloró de lo rico que estaba. ¡El mejor que he probado en Santo Domingo!",
        stars:    5,
        location: "Piantini"
      },
      {
        name:     "Rafael D.",
        text:     "El Brownie Chocolate Intenso es una locura. Lo ordené para una reunión de trabajo y todos preguntaron por la repostera al instante.",
        stars:    5,
        location: "Naco"
      },
      {
        name:     "Lucía & Pedro",
        text:     "Ashly hizo nuestra tarta de bodas y superó todas nuestras expectativas. Hermosa, deliciosa y entregada perfectamente a tiempo.",
        stars:    5,
        location: "Gazcue"
      },
      {
        name:     "Andrés P.",
        text:     "El Cheesecake Oreo es adictivo. Ya lo he pedido tres veces este mes. El servicio por WhatsApp es rapidísimo y muy amable.",
        stars:    5,
        location: "Evaristo Morales"
      }
    ],

    // ============================================================
    //  PREGUNTAS FRECUENTES (FAQ)
    //  q = pregunta, a = respuesta
    //  Puedes añadir más bloques { q: "...", a: "..." }
    // ============================================================

    faqs: [
      {
        q: "¿Cuánto tiempo antes debo hacer mi pedido?",
        a: "Para pedidos regulares recomendamos 24 horas de anticipación. Para tortas personalizadas o eventos, 3-5 días."
      },
      {
        q: "¿Hacen entregas a domicilio?",
        a: "Sí, coordinamos entregas en Santo Domingo. El costo varía según la zona. Escríbenos por WhatsApp para cotizar."
      },
      {
        q: "¿Los precios son por porción o por torta completa?",
        a: "Los precios indicados son por porción individual. Para tortas completas contáctanos para un presupuesto personalizado."
      },
      {
        q: "¿Usan ingredientes naturales?",
        a: "Sí, trabajamos con ingredientes frescos y de calidad. Sin conservantes artificiales. Horneamos el mismo día del pedido."
      },
      {
        q: "¿Pueden personalizar sabores?",
        a: "¡Absolutamente! Cuéntanos tu idea por WhatsApp y lo hacemos realidad."
      }
    ]

  }; // ← no borrar esta llave y punto y coma
})();
