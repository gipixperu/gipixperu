// Contenido editable de la landing. Los datos de la empresa vienen de gipix.json.
import data from "./gipix.json";

export const site = {
  name: data.empresa.nombre,
  tagline: data.empresa.eslogan,
  location: data.empresa.ubicacion,
  email: data.empresa.correo,
  web: data.empresa.web,
  whatsapp: "51999999999", // [Reemplazar] número con código de país, sin +
  whatsappText: "Hola, quiero agendar un diagnóstico gratis.",
  whatsappIaText: "Hola, quiero probar un agente de IA para mi empresa.",
  year: 2026,
};

// [Reemplazar] enlaces reales de cada red. Para ocultar una red, bórrala de la lista.
export const social = [
  { name: "LinkedIn", icon: "linkedin", href: "#" },
  { name: "Instagram", icon: "instagram", href: "#" },
  { name: "Facebook", icon: "facebook", href: "#" },
  { name: "TikTok", icon: "tiktok", href: "#" },
] as const;

export const whatsappUrl =`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  site.whatsappText,
)}`;

export const whatsappIaUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  site.whatsappIaText,
)}`;

export const nav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Metodología", href: "#metodologia" },
  { label: "Casos", href: "#casos" },
  { label: "Preguntas", href: "#preguntas" },
];

export const hero = {
  badge: data.hero.etiqueta,
  title: data.hero.titular,
  subtitle: data.hero.subtitular,
  cta: data.hero.boton_primario,
  ctaWhatsapp: data.hero.boton_secundario,
  checks: data.hero.microcopy.split(" · "),
};

export const problem = {
  label: "El problema",
  title: "¿Tu operación depende de hojas de cálculo y herramientas que no se adaptan a ti?",
  bridge: "¿Te suena?",
  bridgeCta: "Así lo resolvemos",
  items: [
    {
      icon: "layers",
      title: "Información dispersa",
      text: "Las ventas están en un Excel, el stock en otro y los clientes en el WhatsApp de alguien.",
    },
    {
      icon: "repeat",
      title: "Trabajo repetido",
      text: "Copias y pegas datos entre herramientas, y tarde o temprano se cuela un error.",
    },
    {
      icon: "puzzle",
      title: "Herramientas que se quedan cortas",
      text: "Pagas por funciones que no usas y te faltan justo las que necesitas.",
    },
    {
      icon: "eye-off",
      title: "Decisiones a ciegas",
      text: "No sabes cuánto hay en almacén ni cuánto te deben hasta revisarlo a mano.",
    },
  ],
};

export const services = {
  label: "Servicios",
  title: data.servicios.titulo,
  subtitle: data.servicios.subtitulo,
  customCta: "Agenda tu diagnóstico",
  items: data.servicios.items.map((s, i) => ({
    id: s.id,
    icon: ["layout-dashboard", "smartphone", "message-circle", "box"][i] ?? "box",
    title: s.titulo,
    text: s.descripcion,
    // Lo que incluye (sale de la propia descripción).
    tags:
      [
        ["Ventas", "Inventario", "Cobranzas", "Atención al cliente"],
        ["Compra desde el celular", "Pasarelas de pago", "Logística"],
        ["Atención 24/7", "Conectado a tu catálogo", "Cotizaciones"],
        [],
      ][i] ?? [],
    // Enlace de cada servicio: su caso de uso o, para la IA, probarla por WhatsApp.
    link:
      [
        { label: "Ver ejemplo", href: "#caso-sistema-gestion", external: false },
        { label: "Ver ejemplo", href: "#caso-tienda-online", external: false },
        { label: "Probar IA", href: whatsappIaUrl, external: true },
        null,
      ][i] ?? null,
  })),
};

export const comparison = {
  label: "Comparación",
  title: "¿Cuándo conviene software a medida?",
  aspectLabel: "Aspecto",
  recommended: "Recomendado",
  generic: {
    title: "Herramientas genéricas",
    subtitle: "Excel, Notion, Shopify, CRMs comerciales",
  },
  custom: {
    title: "Software a medida",
    subtitle: "Construido para tu operación",
  },
  // Cada fila compara un mismo aspecto en las dos opciones.
  rows: [
    {
      aspect: "Adaptación",
      generic: "Tú te adaptas a la herramienta",
      custom: "La herramienta se adapta a tu proceso",
    },
    {
      aspect: "Funciones",
      generic: "Módulos y licencias que no usas",
      custom: "Solo lo que tu operación necesita",
    },
    {
      aspect: "Datos",
      generic: "Datos repartidos en varias aplicaciones",
      custom: "Todo centralizado en un solo sistema",
    },
    {
      aspect: "Integraciones",
      generic: "Integraciones limitadas o armadas con parches",
      custom: "Conectado con WhatsApp, pagos y lo que ya usas",
    },
  ],
  note: "Si recién empiezas y tu proceso es simple, una herramienta genérica puede bastar.",
  noteCta: "En el diagnóstico gratuito te decimos con honestidad qué te conviene",
};

export const process = {
  label: "Metodología",
  title: data.metodologia.titulo,
  freeLabel: "Gratis",
  steps: data.metodologia.pasos.map((p) => ({
    title: p.titulo,
    text: p.descripcion,
  })),
};

export const cases = {
  label: "Casos de uso",
  title: "Situaciones que resolvemos",
  subtitle: "Proyectos que hemos construido. Entra a cada demo y pruébalos tú mismo.",
  demoCta: "Ver demo en vivo",
  items: [
    {
      slug: "tienda-online",
      title: "Tienda online",
      tags: ["E-commerce", "Carrito de compras", "Buscador"],
      image: "/casos/tienda-online.webp",
      width: 1280,
      height: 624,
      alt: "Página de inicio de una tienda online de tecnología con categorías, buscador, banner y productos populares",
      url: "https://carrito.duckdns.org",
      before: "vendes solo por redes sociales y cada pedido se coordina a mano.",
      after: "tu tienda abierta las 24 horas, con categorías, buscador y carrito de compras.",
    },
    {
      slug: "catalogo-whatsapp",
      title: "Catálogo con cotización por WhatsApp",
      tags: ["Catálogo web", "WhatsApp", "Cotizaciones"],
      image: "/casos/catalogo-whatsapp.webp",
      width: 1280,
      height: 583,
      alt: "Catálogo web con buscador que sugiere productos y precios, y botón de cotizar por WhatsApp",
      url: "https://catalogoweb.duckdns.org",
      before: "los clientes preguntan el precio por chat, producto por producto.",
      after: "encuentran el producto con el buscador, ven el precio y piden su cotización por WhatsApp con un clic.",
    },
    {
      slug: "sistema-gestion",
      title: "Sistema de gestión",
      tags: ["ERP", "Usuarios y accesos", "En la nube"],
      image: "/casos/sistema-gestion.webp",
      width: 1280,
      height: 624,
      alt: "Pantalla de acceso de un sistema de gestión empresarial",
      url: "https://demo2026.duckdns.org/login/",
      before: "la información del negocio está repartida entre hojas de Excel y cuadernos.",
      after: "un sistema central con acceso por usuario para gestionar tu operación desde cualquier lugar.",
    },
  ],
};

export const faq = {
  label: "Preguntas frecuentes",
  title: "Lo que suelen preguntarnos",
  helpTitle: "¿No encuentras tu respuesta?",
  helpText: "Escríbenos y te respondemos en el día.",
  helpCta: "Pregúntanos por WhatsApp",
  items: [
    {
      q: "¿Cuánto demora un proyecto?",
      a: "Depende del alcance. Un sistema sencillo suele estar listo en 4 a 8 semanas y uno más completo, como un ERP, entre 3 y 6 meses. Trabajamos por etapas, así que empiezas a usar partes del sistema antes de que termine todo.",
    },
    {
      q: "¿Cuánto cuesta?",
      a: "Depende del alcance y de la complejidad de tu operación. Tras el diagnóstico gratuito recibes una propuesta con precio cerrado, sin costos ocultos, que se paga por etapas a medida que avanzamos.",
    },
    {
      q: "¿El código es mío?",
      a: "Sí. Al completar el pago del proyecto, el sistema, su código fuente y tus datos son tuyos. Puedes seguir trabajando con nosotros o con quien prefieras.",
    },
    {
      q: "¿Se integra con lo que ya uso?",
      a: "Sí. Conectamos el sistema con WhatsApp, pasarelas de pago, facturación y otras herramientas que ya uses, según el caso.",
    },
    {
      q: "¿Qué pasa después de la puesta en marcha?",
      a: "Capacitamos a tu equipo y te acompañamos con un periodo de garantía para corregir cualquier error sin costo. Después puedes contratar un plan de soporte mensual para mantenimiento y nuevas mejoras.",
    },
  ],
};

export const contact = {
  title: data.cta_final.titulo,
  subtitle: data.cta_final.subtitulo,
  checks: [
    "Revisamos cómo trabajas hoy",
    "Te decimos si conviene a medida o no",
    "Recibes los siguientes pasos por escrito",
  ],
  cta: data.cta_final.boton,
  chatPrompt: "¿Prefieres chatear?",
  form: {
    name: "Nombre",
    namePh: "Tu nombre",
    company: "Empresa",
    companyPh: "Nombre de tu empresa",
    phone: "WhatsApp",
    phonePh: "999 999 999",
    message: "¿Qué quieres digitalizar?",
    messagePh: "Cuéntanos en pocas palabras",
    submit: "Agenda tu diagnóstico gratis",
    note: "Sin costo y sin compromiso",
  },
};
