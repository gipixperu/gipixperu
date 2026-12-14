// Contenido editable de la landing. Los datos de la empresa vienen de gipix.json.
import data from "./gipix.json";

export const site = {
  name: data.empresa.nombre,
  tagline: data.empresa.eslogan,
  location: data.empresa.ubicacion,
  email: data.empresa.correo,
  web: data.empresa.web,
  whatsapp: "51967150541", // número con código de país (51 = Perú), sin +
  whatsappDisplay: "+51 967 150 541", // cómo se muestra escrito en la página
  whatsappText: "Hola, quiero agendar un diagnóstico gratis.",
  whatsappIa: "15552051741", // número de prueba del chatbot de IA (+1 555 205 1741)
  whatsappIaText: "Hola", // el chatbot de prueba atiende consultas de cosméticos
};

// Redes del footer. Para ocultar una, bórrala de la lista. Íconos disponibles:
// linkedin, instagram, facebook, tiktok. [Reemplazar] el "#" de TikTok por su enlace.
// Crédito de desarrollo en la franja inferior del footer.
export const developer = { email: "roberthbardales@gmail.com" };

export const social = [
  { name: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/gipix/" },
  { name: "TikTok", icon: "tiktok", href: "#" },
] as const;

export const whatsappUrl =`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  site.whatsappText,
)}`;

// Botones "Prueba nuestra IA" / "Probar IA": abren el chatbot de prueba, no el WhatsApp comercial.
export const whatsappIaUrl = `https://wa.me/${site.whatsappIa}?text=${encodeURIComponent(
  site.whatsappIaText,
)}`;

export const nav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Clientes", href: "#clientes" },
  { label: "Casos", href: "#casos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Metodología", href: "#metodologia" },
];

// El pie suma lo que no entra arriba: Preguntas y Contacto (el menú ya tiene su botón).
export const footerNav = [
  ...nav,
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

export const hero = {
  // El lema (data.hero.etiqueta) ya aparece en el título de la pestaña y el footer.
  badge: "Webs · Tiendas online · Sistemas · IA",
  title: data.hero.titular,
  subtitle: data.hero.subtitular,
  cta: data.hero.boton_primario,
  ctaWhatsapp: data.hero.boton_secundario,
  checks: data.hero.microcopy.split(" · "),
};

export const problem = {
  label: "El problema",
  title: "¿Tu negocio vive en WhatsApp y Excel?",
  bridge: "¿Te suena?",
  bridgeCta: "Así lo resolvemos",
  items: [
    {
      icon: "search-x",
      title: "No te encuentran en internet",
      text: "Te buscan en Google y aparece tu competencia.",
    },
    {
      icon: "messages",
      title: "Vendes solo por mensajes",
      text: "Respondes DMs uno por uno y se pierden pedidos.",
    },
    {
      icon: "layers",
      title: "Información dispersa",
      text: "Ventas, stock y clientes en Excels y chats distintos.",
    },
    {
      icon: "plug",
      title: "Cobras y facturas a mano",
      text: "Confirmas cada Yape uno por uno y emites facturas a mano.",
    },
  ],
};

// Ícono y enlace de cada servicio (por id del JSON).
const serviceIcons: Record<string, string> = {
  "web-corporativa": "building",
  "landing-page": "megaphone",
  "rediseno-web": "refresh",
  "tienda-shopify-woocommerce": "shopping-bag",
  ecommerce: "smartphone",
  "catalogo-whatsapp": "book-open",
  "erp-crm": "layout-dashboard",
  "agentes-ia-whatsapp": "message-circle",
  integraciones: "plug",
};

type ServiceLinkData = { label: string; href: string; external: boolean };
const example = (slug: string): ServiceLinkData => ({
  label: "Ver ejemplo",
  href: `#caso-${slug}`,
  external: false,
});
const serviceLinks: Record<string, ServiceLinkData> = {
  "tienda-shopify-woocommerce": example("tienda-woocommerce"),
  ecommerce: example("tienda-online"),
  "catalogo-whatsapp": example("catalogo-whatsapp"),
  "erp-crm": example("sistema-gestion"),
  "agentes-ia-whatsapp": { label: "Probar IA", href: whatsappIaUrl, external: true },
};

const serviceItems = data.servicios.items.map((s) => ({
  id: s.id,
  icon: serviceIcons[s.id] ?? "box",
  title: s.titulo,
  text: s.descripcion,
  link: serviceLinks[s.id] ?? null,
  group: s.grupo,
}));

export const services = {
  label: "Servicios",
  title: data.servicios.titulo,
  // Agrupados en el orden en que aparecen en el JSON.
  groups: [...new Set(serviceItems.map((s) => s.group))].map((name) => ({
    name,
    items: serviceItems.filter((s) => s.group === name),
  })),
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

// Sección "Nosotros" (entre Casos y Metodología): perfil profesional resumido.
// Fotos en public/equipo/. width/height: tamaño real del archivo.
// zoom/focus: acercan la foto hacia la cara cuando es de medio cuerpo, para que todas
// se vean con el mismo encuadre en el círculo (focus = punto que queda al centro).
export const team = {
  label: "Nosotros",
  title: "Las personas detrás de GiPiX",
  members: [
    {
      name: "Cristian Paredes",
      role: "Fundador · Gestión de proyectos",
      photo: "/equipo/cristian-paredes.jpg",
      width: 400,
      height: 400,
      zoom: 1.7,
      focus: "50% 22%",
      education: "Ing. Mecatrónica – Pontificia Universidad Católica del Perú (PUCP)",
      highlights: [
        "Ingeniero de proyectos de automatización en minería (Orica, Epiroc)",
        "Planificación, control y liderazgo de equipos",
        "Certificaciones en gestión ágil, AWS y Power BI",
      ],
      skills: ["Gest. proyectos", "Met. ágiles", "Automatización", "Cloud", "IA"],
      linkedin: "https://www.linkedin.com/in/cristian-paredes-go",
    },
    {
      name: "Russell Bardales",
      role: "Cofundador · Desarrollo y sistemas",
      photo: "/equipo/roberth-bardales-sin-logo.png",
      width: 800,
      height: 800,
      zoom: 1,
      focus: "50% 50%",
      education: "Ing. de Sistemas – Universidad Nacional Federico Villarreal (UNFV)",
      highlights: [
        "Desarrollo full stack de e-commerce, inventarios, ventas y RRHH",
        "Integraciones con pasarelas de pago (Mercado Pago), chatbots e IA",
        "Despliegue y administración de servidores Linux",
      ],
      skills: ["Python", "Django", "PostgreSQL", "Linux", "APIs", "IA"],
      linkedin: "https://www.linkedin.com/in/roberth-bar",
    },
  ],
};

// Sección "Clientes" (antes de Casos). Logos en public/clientes/ (PNG transparente o SVG).
// width/height: tamaño real del archivo, para que la imagen no salte al cargar.
// sector: rubro del cliente. work: qué se le hizo. href vacío = tarjeta sin enlace.
export const clients = {
  label: "Clientes",
  title: "Empresas que ya confían en nosotros",
  items: [
    {
      name: "Beca Azul Ingenieros y Consultores",
      logo: "/clientes/beca-azul-logo.png",
      width: 469,
      height: 152,
      sector: "Ingeniería y consultoría",
      work: "Sistema de control a medida",
      href: "https://checkid.beca-azul.com/",
      cta: "Ver sistema",
    },
    {
      name: "TopBeauty",
      logo: "/clientes/topbeauty-logo.png",
      width: 699,
      height: 160,
      sector: "Cosméticos y cuidado personal",
      work: "Integración de pasarela de pagos",
      href: "https://topbeauty.pe/",
      cta: "Ver web",
    },
    {
      name: "Latam Energy Services",
      logo: "/clientes/latam-energy-logo.png",
      width: 330,
      height: 160,
      sector: "Energía e industria",
      work: "Sistema de catálogo y cotización",
      href: "https://latamenergyservices.com/",
      cta: "Ver web",
    },
    {
      name: "Solutions Mech Perú",
      logo: "/clientes/solutions-mech-logo.png",
      width: 438,
      height: 160,
      sector: "Servicios mecánicos", // [Reemplazar] rubro real
      work: "Sistema de cotización",
      href: "https://solutionmechperu.com/nosotros",
      cta: "Ver web",
    },
    {
      name: "Limablue",
      logo: "/clientes/limablue-logo.png",
      width: 335,
      height: 160,
      sector: "Podología y salud del pie",
      work: "Consultoría en web, sistemas y automatización",
      href: "https://limablue.com/",
      cta: "Ver web",
    },
  ],
};

export const cases = {
  label: "Casos de uso",
  title: "Pruébalo tú mismo",
  subtitle: "Proyectos que hemos construido, con demos en vivo.",
  demoCta: "Ver demo en vivo",
  items: [
    {
      slug: "chatbot-ia",
      title: "Chatbot de WhatsApp con IA",
      tags: ["Agentes de IA", "WhatsApp", "Recomendaciones", "Precios y stock"],
      // Captura del panel interno (recursos/fotos/chat2.png) con los teléfonos tapados.
      image: "/casos/chatbot-ia.webp",
      width: 1280,
      height: 694,
      alt: "Panel de WhatsApp donde el chatbot responde el precio y el stock de productos de cosmética",
      // chat.gipixperu.com es el panel interno (pide iniciar sesión); la demo pública es
      // el chatbot de prueba por WhatsApp. display: lo que se ve en la barra de dirección.
      url: whatsappIaUrl,
      display: "chat.gipixperu.com",
      cta: "Probar en WhatsApp",
      before: "respondes a mano las mismas preguntas de precio y stock, a cualquier hora.",
      after: "un chatbot que recomienda productos y responde precios y stock al instante, las 24 horas.",
    },
    {
      slug: "asistente-contable",
      title: "Asistente contable con IA",
      tags: ["Agentes de IA", "Facturas y boletas", "Lectura de datos", "Aprobaciones"],
      // Captura de recursos/fotos/contable.JPG con el correo y los RUC tapados.
      image: "/casos/asistente-contable.webp",
      width: 1280,
      height: 582,
      alt: "Panel contable con la lista de facturas y boletas, sus montos y su estado de revisión",
      url: "https://contable-ia.duckdns.org/",
      before: "digitas a mano los datos de cada factura y boleta.",
      after: "subes tus archivos y la IA aprueba sola los que están correctos; tú solo revisas los que tienen avisos.",
    },
    {
      slug: "tienda-woocommerce",
      title: "Tienda WooCommerce con pago por Yape",
      tags: ["Vende en línea", "WooCommerce", "Yape", "Carrito de compras"],
      image: "/casos/tienda-woocommerce.webp",
      width: 1280,
      height: 624,
      alt: "Tienda online de componentes de computadora hecha en WooCommerce, con buscador, categorías y carrito",
      url: "https://shop.gipixperu.com",
      before: "cobras por Yape a mano y confirmas cada pago por chat.",
      after: "tu tienda en WooCommerce recibe pedidos y pagos con Yape, sin coordinar cada venta.",
    },
    {
      slug: "tienda-online",
      title: "Tienda online a medida",
      tags: ["Vende en línea", "E-commerce", "Mercado Pago", "Carrito de compras"],
      image: "/casos/tienda-online.webp",
      width: 1280,
      height: 591,
      alt: "Página de inicio de una tienda online de tecnología con categorías, buscador, banner y productos populares",
      url: "https://tienda.gipixperu.com",
      before: "vendes solo por redes sociales y cada pedido se coordina a mano.",
      after: "tu tienda abierta las 24 horas, con carrito de compras y pago en línea con Mercado Pago.",
    },
    {
      slug: "catalogo-whatsapp",
      title: "Catálogo con pedido por WhatsApp",
      tags: ["Vende en línea", "Catálogo web", "WhatsApp", "Cotizaciones"],
      image: "/casos/catalogo-whatsapp.webp",
      width: 1280,
      height: 593,
      alt: "Catálogo web con buscador que sugiere productos y precios, y botón de cotizar por WhatsApp",
      url: "https://catalogo.gipixperu.com",
      before: "los clientes preguntan el precio por chat, producto por producto.",
      after: "encuentran el producto con el buscador, ven el precio y piden su cotización por WhatsApp con un clic.",
    },
    {
      slug: "sistema-gestion",
      title: "ERP a medida",
      tags: ["Sistemas a medida", "ERP", "Usuarios y accesos", "En la nube"],
      image: "/casos/sistema-gestion.webp",
      width: 1280,
      height: 578,
      alt: "Acceso a un sistema de gestión con módulos de recursos humanos, inventario y ventas, y una cuenta demo",
      url: "https://erp.gipixperu.com",
      before: "la información del negocio está repartida entre hojas de Excel y cuadernos.",
      after: "un sistema central con acceso por usuario para gestionar tu operación desde cualquier lugar.",
    },
  ],
};

export const faq = {
  label: "Preguntas frecuentes",
  title: "Lo que suelen preguntarnos",
  helpTitle: "¿Otra duda?",
  helpCta: "Pregúntanos por WhatsApp",
  items: [
    {
      q: "¿Cuánto demora un proyecto?",
      a: "Depende del proyecto: una landing, días; un sistema, meses. Te damos el plazo exacto en la propuesta.",
    },
    {
      q: "¿Cuánto cuesta?",
      a: "Depende del alcance. Tras el diagnóstico recibes un precio cerrado, que pagas por etapas.",
    },
    {
      q: "¿El código es mío?",
      a: "Sí. Al terminar el pago, tu web o sistema y tus datos son tuyos. En Shopify, la tienda queda a tu nombre.",
    },
    {
      q: "¿Y después del lanzamiento?",
      a: "Te enseñamos a usarlo y damos garantía. Luego puedes contratar soporte mensual.",
    },
    {
      q: "¿Siempre necesito software a medida?",
      a: "No. Si recién empiezas, una web o una tienda suele bastar. Lo a medida conviene cuando tu negocio ya creció.",
    },
  ],
};

export const contact = {
  title: data.cta_final.titulo,
  checks: ["Analizamos tu negocio", "Te recomendamos la mejor opción", "Te enviamos los pasos a seguir"],
  chatLink: "o escríbenos por WhatsApp",
  directLabel: "¿Prefieres escribirnos directo?",
  form: {
    name: "Nombre",
    company: "Empresa",
    phone: "WhatsApp",
    phonePh: "999 999 999",
    email: "Correo",
    emailPh: "tu@correo.com",
    optional: "(opcional)",
    message: "¿Qué necesitas?",
    messagePh: "Ej.: una tienda online, una landing para mis anuncios…",
    submit: "Agenda tu diagnóstico gratis",
    sending: "Enviando…",
    sent: "¡Recibido! Te escribiremos pronto",
    error: "No se pudo enviar. Inténtalo de nuevo o",
    errorCta: "escríbenos por WhatsApp",
    note: "Sin compromiso",
  },
};
