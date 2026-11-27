import type { Locale } from '../i18n/ui';

export interface Project {
  name: string;
  tagline: string;
  description: string;
  url: string;
  urlLabel: string;
  image?: string;
  imageBg?: string;
  technologies: string[];
  highlights: string[];
  badge?: string;
  live: boolean;
}

export const projects: Record<Locale, Project[]> = {
  es: [
    {
      name: 'Truck Manager',
      tagline: 'Sistema de gestión para talleres de vehículos pesados',
      description:
        'Un taller de vehículos pesados pagaba mes a mes una plataforma de terceros que no terminaba de encajar y no dejaba de subir de precio. Construimos Truck Manager y ahora tienen su propio sistema, adaptado a su operación, que reúne órdenes de trabajo, facturación, inventario, clientes y control de accesos en un solo lugar; nunca más pagaron una mensualidad. En cuanto a la implementación, es una app Flutter Web y Móvil para ser consultada en cualquier dispositivo. Lo que verás es una réplica en forma de demo, sin datos reales.',
      url: 'https://truck-manager-demo.web.app',
      urlLabel: 'la demo',
      badge: 'DEMO',
      image: '/img/truck-manager-screenshot.png',
      imageBg: '#FFFFFF',
      technologies: ['Flutter', 'Dart', 'Riverpod', 'Supabase', 'Firebase'],
      highlights: [
        'Ve ventas, gastos y margen del taller en tiempo real',
        'Gestiona órdenes de trabajo en kanban, del ingreso al cierre',
        'Genera presupuestos y facturas en PDF en segundos',
        'Controla inventario, técnicos y accesos sin hojas de cálculo',
        'Software propio: web y móvil, sin mensualidades',
      ],
      live: true,
    },
    {
      name: 'PoleBarns CRM',
      tagline: 'CRM + ERP para construcción de estructuras Post-Frame',
      description:
        'Una constructora de caballerizas (estructuras post-frame) pagaba una plataforma para gestionar sus proyectos, otra para facturar y otra para nómina: tres pagos diferentes todos los meses. Construimos PoleBarns y ahora tienen un CRM/ERP hecho a medida: cálculo de materiales para estimación, facturación, seguimiento del progreso en tiempo real, registro de pago de nómina y destajos; todo en un solo lugar. A nivel técnico, está hecho en Flutter para ser accesible en multiplataforma: web para los dueños y contadores en oficina, y apps Android e iOS para los trabajadores en campo.',
      url: 'https://polebarns-crm-demo.web.app',
      urlLabel: 'la demo',
      badge: 'DEMO',
      image: '/img/polebarns-screenshot.png',
      imageBg: '#F9FAFB',
      technologies: ['Flutter', 'Dart', 'Melos', 'Supabase', 'Firebase'],
      highlights: [
        'Cotiza estructuras en minutos con cálculo de materiales automático',
        'Convierte una cotización en factura sin volver a capturar datos',
        'Sigue el avance de cada obra en tiempo real, desde oficina o campo',
        'Lleva nómina, destajos y cuentas por pagar al día',
        'Reemplaza tres suscripciones por un solo CRM/ERP',
      ],
      live: true,
    },
    {
      name: 'Literudo',
      tagline: 'Blog y galería de la Agrupación Estudiantil Literudo',
      description:
        'Literudo es una agrupación estudiantil nueva que quería darse a conocer en la Universidad de Oriente y mostrarse como un espacio para promover la literatura en el campus. Así nació Literudo Online: un blog donde los escritores publican y muestran su talento, con cuentas, comentarios, reacciones y un panel de administración con moderación. En cuanto a su arquitectura, está hecho con Next.js y React (TypeScript), y Supabase para autenticación y base de datos. Cuenta con un backoffice donde los autores publican sus escritos y reciben comentarios y reacciones que, al aprobarse por la editorial, se publican en la página principal.',
      url: 'https://literudo.online',
      urlLabel: 'literudo.online',
      image: '/img/literudo-screenshot.png',
      imageBg: '#F5EEE6',
      technologies: ['Next.js', 'Supabase', 'TipTap'],
      highlights: [
        'Publica artículos, poesía y ensayos con un editor enriquecido',
        'Da visibilidad a cada autor con perfiles y galería multimedia',
        'Activa la conversación con comentarios y reacciones',
        'Modera antes de publicar: la editorial aprueba qué llega a portada',
        'Accesos diferenciados para autores, lectores y editorial',
      ],
      live: true,
    },
  ],
  en: [
    {
      name: 'Truck Manager',
      tagline: 'Management system for heavy-vehicle workshops',
      description:
        'A heavy-vehicle workshop was paying a third-party platform month after month; it never quite fit and the price kept going up. We built Truck Manager and now they have their own system, tailored to their operation, that brings together work orders, invoicing, inventory, clients and access control in one place—they never paid a monthly fee again. On the implementation side, it is a Flutter Web and Mobile app built to be used on any device. What you see here is a demo replica with no real data.',
      url: 'https://truck-manager-demo.web.app',
      urlLabel: 'the live demo',
      badge: 'DEMO',
      image: '/img/truck-manager-screenshot.png',
      imageBg: '#FFFFFF',
      technologies: ['Flutter', 'Dart', 'Riverpod', 'Supabase', 'Firebase'],
      highlights: [
        'See workshop sales, expenses and margin in real time',
        'Manage work orders on a kanban board, from intake to close',
        'Generate PDF estimates and invoices in seconds',
        'Control inventory, technicians and access without spreadsheets',
        'Your own software: web and mobile, with no monthly fees',
      ],
      live: true,
    },
    {
      name: 'PoleBarns CRM',
      tagline: 'CRM + ERP for Post-Frame construction',
      description:
        'A barn construction company (post-frame structures) was paying for one platform to manage its projects, another to invoice and another for payroll: three different payments every month. We built PoleBarns and now they have a custom CRM/ERP: material estimation, invoicing, real-time progress tracking, payroll and piece-rate payments—all in one place. On the technical side, it is built in Flutter to be cross-platform: web for owners and accountants in the office, and Android and iOS apps for field workers.',
      url: 'https://polebarns-crm-demo.web.app',
      urlLabel: 'the live demo',
      badge: 'DEMO',
      image: '/img/polebarns-screenshot.png',
      imageBg: '#F9FAFB',
      technologies: ['Flutter', 'Dart', 'Melos', 'Supabase', 'Firebase'],
      highlights: [
        'Quote structures in minutes with automatic material takeoffs',
        'Turn a quote into an invoice without re-entering data',
        "Track every job's progress in real time, from office or field",
        'Keep payroll, piece-rate pay and accounts payable current',
        'Replace three subscriptions with one CRM/ERP',
      ],
      live: true,
    },
    {
      name: 'Literudo',
      tagline: 'Blog and gallery of the Literudo Student Group',
      description:
        'Literudo is a new student group that wanted to make itself known at the Universidad de Oriente and present itself as a space to promote literature on campus. That is how Literudo Online was born: a blog where writers publish and showcase their talent, with accounts, comments, reactions and an admin panel with moderation. In terms of architecture, it is built with Next.js and React (TypeScript), and Supabase for authentication and database. It has a backoffice where authors publish their writings and receive comments and reactions that, once approved by the editorial team, are published on the main page.',
      url: 'https://literudo.online',
      urlLabel: 'literudo.online',
      image: '/img/literudo-screenshot.png',
      imageBg: '#F5EEE6',
      technologies: ['Next.js', 'Supabase', 'TipTap'],
      highlights: [
        'Publish articles, poetry and essays with a rich text editor',
        "Give every author visibility with profiles and a media gallery",
        'Spark conversation with comments and reactions',
        'Moderate before publishing: editors approve what reaches the front page',
        'Separate access for authors, readers and editors',
      ],
      live: true,
    },
  ],
};
