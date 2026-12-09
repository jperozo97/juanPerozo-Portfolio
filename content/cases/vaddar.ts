import type { Localized } from "../i18n";
import type { CaseStudy } from "./types";

// Copy source: Juan's doc "Vaddar — Caso de estudio para portfolio" (Dec 9, 2026).
// Vaddar has not launched: the only numbers are scope of work, never usage or sales.
// Kept out until Fedes confirms: names of client companies and team members.
// Screenshots and clips are captured from the prototypes with sample data; real client and team names are replaced.

const en: CaseStudy = {
  slug: "vaddar",
  title: "Vaddar",
  year: "2026",
  summary: "A business platform redesigned module by module: 15 modules, one design system and an AI assistant, in two months.",
  eyebrow: "Fedes Consultora · Product redesign & design system · 2026",
  headline: "15 modules of a business platform redesigned in two months, on one design system",
  intro:
    "Vaddar is Fedes Consultora's multi-tenant SaaS for running a company: tasks, clients, team, finance and operations in one hub. Before its official launch, I led the redesign of the whole interface, module by module: easier to read, built on one design system, and AI first, with an assistant that proposes but never acts without confirmation.",
  cover: { src: "/videos/vaddar/dashboard-views.webp", video: "/videos/vaddar/dashboard-views.mp4", alt: "The Vaddar Dashboard switching between the employee, owner and leader views, with sample data", caption: "One Dashboard, three views assigned by role: the employee sees their day, the owner how the company is doing and the leader how the team is doing." },
  illustration: {
    kind: "vaddar-comex",
    caption: "Illustration of the redesigned import file, with sample data.",
  },
  metrics: [
    { label: "modules redesigned", value: "15" },
    { label: "from the first module to the last", value: "2 months" },
    { label: "import milestones turned into phases", value: "18 → 6" },
  ],
  facts: [
    { label: "Role", value: "Design lead" },
    { label: "Duration", value: "Oct – Dec 2026" },
    { label: "Sector", value: "B2B SaaS, business management" },
    { label: "Built with", value: "Claude Design, GitHub" },
  ],
  glance: {
    problem:
      "Version 9.4.1 had the features but was hard to read: too many options and buttons everywhere, and screens that didn't say what to do or what was missing.",
    whatIDid:
      "I led the redesign of 15 modules and the navigation with the same rules everywhere, one design system in dark and light themes, an AI assistant across modules, and implementation guides for development.",
    result:
      "In two months the redesign went from one module to 15, with navigable prototypes and guides. Vaddar hasn't launched yet, so there are no usage or business metrics.",
  },
  problem: {
    heading: "“The information is very hard to read: there are too many options and buttons everywhere.”",
    body: [
      "That was the first feedback. Vaddar started as Fedes's internal efficiency engine and grew into a cloud platform the agency wants to sell to any company, with Odoo as its main competitor. The interface grew with it: the product had the features, but the screen didn't say what to do or what was missing.",
      "One interface had to serve four profiles: the owner who wants the health of the business in seconds, the admin who handles tasks, clients, leave and expenses, the team lead who needs to see what's pending or overdue, and the worker who just needs to know what to do and by when.",
    ],
  },
  findings: [
    {
      title: "Controls came before content",
      body: "In Tasks, content started about 40% down the screen, below a header, tabs, sorting, avatars and chips.",
    },
    {
      title: "Color without hierarchy",
      body: "One blue, outside the brand manual, marked the main action, the active view and the filters. In the Kanban everything overdue was red, so red no longer set priorities.",
    },
    {
      title: "A structure made for an agency",
      body: "Tasks were grouped by client with internal codes like “001 - 01”, while the product is meant for any company.",
    },
    {
      title: "Flows that needed a manual",
      body: "Imports came with a 20-chapter guide for a linear process: 18 milestones, two parallel ways to upload files, and internal jargon that reached the emails sent to clients.",
    },
  ],
  decisions: [
    {
      title: "The same rules in every module",
      body: "One main action per screen, with a concrete verb and, where it applies, the number or amount (“Pay $ 1,450,000.00”). A disabled button says what's missing (“Enter the amount”) instead of showing an error afterwards. The sidebar only holds modules; sections go in a bar above the content. Panels have fixed widths, every action leaves a notice with Undo, and states are worked out from what happened instead of being set by hand.",
      why: "With 15 modules, rules that repeat are what keep the product coherent and readable without a manual. Simplifying meant moving features, not deleting them: they all stayed, but where they live and when they show up changed.",
      after: { src: "/images/vaddar/dashboard-owner.webp", alt: "The owner's Dashboard with indicators, 12 months of billing and client health, sample data", caption: "The owner's view: a summary that says what needs attention first, then billing, activity and client health." },
    },
    {
      title: "Tasks: from buttons everywhere to one field",
      body: "The new task form shows only the title. Assignee (“Me”) and type (“Standard”) come filled in; everything else is a dotted chip with a “+”. The default view is the person's own tasks sorted by due date, and it doesn't count as a filter. Color is kept for what's overdue and for the type. Tasks alone has 51 screens, desktop and mobile, dark and light.",
      why: "A task only needs a title and someone responsible. Asking for everything up front was what made the form feel full of buttons.",
      after: { src: "/images/vaddar/tasks-kanban.webp", alt: "The redesigned Tasks Kanban, sample data", caption: "The Tasks Kanban: color only for overdue dates and task types." },
      gallery: [
        { src: "/images/vaddar/tasks-new.webp", alt: "New task form with only the title field and dotted chips", caption: "New task: only the title. Assignee and type come filled in; the rest are optional chips." },
        { src: "/videos/vaddar/assistant-task.webp", video: "/videos/vaddar/assistant-task.mp4", alt: "Creating a task with the assistant: a request in plain words becomes a draft with its assumptions", caption: "A request in plain words becomes a draft with what the assistant assumed and a warning that the person is on vacation. The task is created only after confirming." },
      ],
    },
    {
      title: "Imports: from a 20-chapter guide to a flow that explains itself",
      body: "18 milestones in 9 px type became 6 phases, each with its own color: Quote, Purchase, Manufacturing, Shipping, Customs and delivery, Closing. Every document has its own row with Upload and Choose from Drive, the requirements to move on are in view, and the Finish button says what's left. When a file is stuck, it says on whom and since when, with a Remind button. Jargon gave way to plain names, the same on every screen and in the emails. A 25-step guided tour takes a file from start to finish.",
      why: "If a flow needs a manual, the screen isn't saying something. Each chapter of the old guide pointed to data the interface had and didn't show.",
      after: { src: "/images/vaddar/comex-board.webp", alt: "The redesigned import board with 6 colored phases, sample data", caption: "The import board: 6 phases, each with its color, and files waiting on someone marked in amber." },
      gallery: [
        { src: "/images/vaddar/comex-waiting.webp", alt: "An import file with the phase bar and a step waiting on someone, highlighted in amber", caption: "Inside a file: the phase bar, what's needed to finish Shipping, and who it's waiting on since when, with a Remind button." },
        { src: "/videos/vaddar/comex-file.webp", video: "/videos/vaddar/comex-file.mp4", alt: "An import file moving from Shipping to Customs and delivery after the bill of lading is approved and the arrival is registered", caption: "The approval arrives, the arrival is registered and the file moves on to Customs and delivery. Every step leaves a notice with Undo." },
      ],
    },
    {
      title: "Clients: one module that adapts to each company",
      body: "The same client profile serves an agency, an importer and a retail chain, because its cards come from the modules each company has turned on: tasks and social media for the agency, account balance and import files for the importer, orders for retail. Each client goal is measured with Vaddar's own data and shows progress, what's expected by now, pace and a projection.",
      why: "A product born in an agency carries its way of working. Client codes, onboardings and agency-only roles had to become configurable or go.",
      after: { src: "/images/vaddar/clients-profiles.webp", alt: "Two client profiles, one for an agency and one for an importer, sample data", caption: "The same profile for an agency, with a goal measured in Social media, and for an importer, with a goal measured in import files and its account balance." },
    },
    {
      title: "One design system, with color only for what matters",
      body: "Every module runs on one design system: tokens for dark and light themes, 34 colors per theme, 10 text styles, 14 components and 24 stroke icons. The interface is neutral; color marks what's overdue, the type or phase, and states, always with text next to it. The main action is white in the dark theme and black in the light one. Focus is visible, text is never under 12 px, touch targets are 44 px on mobile and every text pair passes 4.5:1. The six chart and phase colors were checked for color blindness in both themes.",
      why: "The old blue wasn't in the brand manual and meant three things at once. I started from neutral tokens and left the final palette and typeface open, so the system holds while the brand decides.",
    },
    {
      title: "AI first: an assistant that proposes and never acts on its own",
      body: "The assistant is a layer across modules, built with Claude. It summarizes the day in the Dashboard, turns a chat message or an email into a draft task (“Looks like a task”), suggests a time for a group in Calendar and drafts replies in Stores and Social media. Anything that changes data asks for a visible confirmation; it asks before acting when something is ambiguous, respects permissions and says so when Vaddar doesn't have the data.",
      why: "“Nothing is created or changed without your confirmation.” In a tool that runs a company, trust matters more than speed. The first version is scoped to looking up and creating tasks; in the prototypes it runs on simple rules, not real AI.",
      after: { src: "/videos/vaddar/chat-task.webp", video: "/videos/vaddar/chat-task.mp4", alt: "A chat message detected as a task, opened as a draft with its source messages, then created", caption: "In Chat, a message that looks like a task becomes a draft with its source messages and what the assistant assumed. Nothing is created until you confirm." },
    },
    {
      title: "A handoff development can't miss",
      body: "Every module ends with an implementation guide checked against the repository, and with tasks loaded in Vaddar itself, each one linking the prototype and the guide. Reading the code changed the guides: it surfaced catalogs duplicated between Sales and Accounting, and data model differences in Imports.",
      why: "A guide without a link doesn't exist for development. Naming a file isn't enough.",
    },
  ],
  results: {
    heading: "From one module to 15 in two months, with no usage metrics yet: Vaddar hasn't launched.",
    body: [
      "Delivered: 15 modules, each with a navigable prototype, plus the navigation and the landing page; 51 screens in Tasks; a 25-step guided tour, four rounds of changes and a version 2 in Imports; design system 1.2; and implementation guides for Tasks, Accounting, Clients, Sales, Social media, Inventory and Stores.",
      "The other modules follow the same rules: a Dashboard with three views assigned by role, Calendar, Emails, Chat, Members, Leave, Attendance, Accounting, Sales, Social media, Inventory and Stores.",
    ],
    next: "Still open: final approval of most modules, mobile versions beyond the five already drawn, the final palette and typeface, the assistant's name and its cost in a pilot, and the launch date.",
  },
};

const es: CaseStudy = {
  slug: "vaddar",
  title: "Vaddar",
  year: "2026",
  summary: "Una plataforma de gestión rediseñada módulo por módulo: 15 módulos, un sistema de diseño y un asistente de IA, en dos meses.",
  eyebrow: "Fedes Consultora · Rediseño de producto y sistema de diseño · 2026",
  headline: "15 módulos de una plataforma de gestión rediseñados en dos meses, sobre un único sistema de diseño",
  intro:
    "Vaddar es el SaaS multi-tenant de Fedes Consultora para gestionar una empresa: tareas, clientes, equipo, finanzas y operación en un solo lugar. Antes de su lanzamiento oficial, lideré el rediseño de toda la interfaz, módulo por módulo: más fácil de leer, sobre un único sistema de diseño y pensada IA first, con un asistente que propone pero nunca actúa sin confirmación.",
  cover: { src: "/videos/vaddar/dashboard-views.webp", video: "/videos/vaddar/dashboard-views.mp4", alt: "El Dashboard de Vaddar pasando por las vistas de empleado, dueño y líder, con datos de ejemplo", caption: "Un Dashboard, tres vistas asignadas por rol: el empleado ve su día, el dueño cómo está la empresa y el líder cómo está su equipo." },
  illustration: {
    kind: "vaddar-comex",
    caption: "Ilustración del expediente de importación rediseñado, con datos de ejemplo.",
  },
  metrics: [
    { label: "módulos rediseñados", value: "15" },
    { label: "del primer módulo al último", value: "2 meses" },
    { label: "hitos de importación convertidos en fases", value: "18 → 6" },
  ],
  facts: [
    { label: "Rol", value: "Responsable de diseño" },
    { label: "Duración", value: "Oct. – dic. 2026" },
    { label: "Sector", value: "SaaS B2B, gestión empresarial" },
    { label: "Hecho con", value: "Claude Design, GitHub" },
  ],
  glance: {
    problem:
      "La versión 9.4.1 tenía las funciones, pero era difícil de leer: demasiadas opciones y botones por todos lados, y pantallas que no decían qué hacer ni qué faltaba.",
    whatIDid:
      "Lideré el rediseño de 15 módulos y la navegación con las mismas reglas en todos, un sistema de diseño único en tema oscuro y claro, un asistente de IA transversal y guías de implementación para desarrollo.",
    result:
      "En dos meses el rediseño pasó de un módulo a 15, con prototipos navegables y guías. Vaddar todavía no se lanzó, así que no hay métricas de uso ni de negocio.",
  },
  problem: {
    heading: "«La información es muy compleja de leer: hay demasiadas opciones y botones por todos lados.»",
    body: [
      "Ese fue el primer comentario. Vaddar nació como el motor de eficiencia interna de Fedes y creció hasta ser una plataforma en la nube que la agencia quiere vender a cualquier empresa, con Odoo como competidor principal. La interfaz creció con ella: el producto tenía las funciones, pero la pantalla no decía qué hacer ni qué faltaba.",
      "Una misma interfaz tenía que servir a cuatro perfiles: el dueño que quiere ver la salud del negocio en segundos, la persona administradora que lleva tareas, clientes, ausencias y gastos, el líder que necesita ver qué está pendiente o vencido, y el trabajador que solo necesita saber qué hacer y para cuándo.",
    ],
  },
  findings: [
    {
      title: "Los controles antes que el contenido",
      body: "En Tareas, el contenido empezaba cerca del 40% de la altura de la pantalla, debajo de encabezado, pestañas, orden, avatares y chips.",
    },
    {
      title: "Color sin jerarquía",
      body: "Un mismo azul, fuera del manual de marca, marcaba la acción principal, la vista activa y los filtros. En el Kanban todo lo vencido iba en rojo, así que el rojo dejaba de priorizar.",
    },
    {
      title: "Una estructura pensada para una agencia",
      body: "Las tareas se agrupaban por cliente con códigos internos como «001 - 01», cuando el producto apunta a cualquier empresa.",
    },
    {
      title: "Flujos que necesitaban un manual",
      body: "COMEX (importaciones) tenía una guía de 20 capítulos para un recorrido lineal: 18 hitos, dos sistemas paralelos para subir archivos y jerga interna que llegaba hasta los correos al cliente.",
    },
  ],
  decisions: [
    {
      title: "Las mismas reglas en todos los módulos",
      body: "Una acción principal por pantalla, con un verbo concreto y, cuando aplica, el número o el importe («Pagar $ 1.450.000,00»). El botón apagado dice qué falta («Escribí el importe») en lugar de mostrar un error después. La barra lateral solo tiene módulos; las secciones van en una barra arriba del contenido. Los paneles tienen ancho fijo, cada acción deja un aviso con «Deshacer» y los estados se calculan a partir de lo que pasó en lugar de cargarse a mano.",
      why: "Con 15 módulos, las reglas que se repiten son lo que mantiene el producto coherente y legible sin manual. Simplificar fue reubicar, no borrar: las funciones se quedaron, cambió dónde viven y cuándo aparecen.",
      after: { src: "/images/vaddar/dashboard-owner.webp", alt: "El Dashboard del dueño con indicadores, 12 meses de facturación y salud de clientes, con datos de ejemplo", caption: "La vista del dueño: un resumen que dice qué atender primero y, después, facturación, actividad y salud de clientes." },
    },
    {
      title: "Tareas: de botones por todos lados a un campo",
      body: "El formulario de nueva tarea muestra solo el título. Responsable («Yo») y tipo («Estándar») vienen completos; el resto son chips punteados con «+». La vista por defecto son las tareas de la persona ordenadas por vencimiento, y eso no cuenta como filtro. El color queda para lo vencido y el tipo. Solo Tareas tiene 51 pantallas, en escritorio y móvil, oscuro y claro.",
      why: "Una tarea solo necesita un título y un responsable. Pedir todo de entrada era lo que hacía que el formulario se sintiera lleno de botones.",
      after: { src: "/images/vaddar/tasks-kanban.webp", alt: "El Kanban de Tareas rediseñado, con datos de ejemplo", caption: "El Kanban de Tareas: color solo para lo vencido y para el tipo de tarea." },
      gallery: [
        { src: "/images/vaddar/tasks-new.webp", alt: "Formulario de nueva tarea con solo el título y chips punteados", caption: "Nueva tarea: solo el título. Responsable y tipo vienen cargados; el resto son chips opcionales." },
        { src: "/videos/vaddar/assistant-task.webp", video: "/videos/vaddar/assistant-task.mp4", alt: "Crear una tarea con el asistente: un pedido en palabras simples se convierte en un borrador con sus supuestos", caption: "Un pedido en palabras simples se convierte en un borrador con lo que el asistente interpretó y un aviso de que la persona está de vacaciones. La tarea se crea recién al confirmar." },
      ],
    },
    {
      title: "COMEX: de una guía de 20 capítulos a un recorrido que se explica solo",
      body: "18 hitos en letra de 9 px pasaron a 6 fases, cada una con su color: Cotización, Compra, Fabricación, Viaje, Aduana y entrega, y Cierre. Cada documento tiene su renglón con «Subir» y «Elegir de Drive», los requisitos para avanzar están a la vista y el botón «Terminar» dice qué falta. Si un expediente está trabado, dice por quién y desde cuándo, con un botón para recordar. La jerga dio paso a nombres en español, iguales en todas las pantallas y en los correos. Un recorrido guiado de 25 pasos lleva un expediente de inicio a fin.",
      why: "Si un flujo necesita un manual, la pantalla no está diciendo algo. Cada capítulo de la guía anterior señalaba un dato que la interfaz tenía y no mostraba.",
      after: { src: "/images/vaddar/comex-board.webp", alt: "El tablero de importaciones rediseñado con 6 fases de color, con datos de ejemplo", caption: "El tablero de importaciones: 6 fases, cada una con su color, y en ámbar los expedientes que esperan a alguien." },
      gallery: [
        { src: "/images/vaddar/comex-waiting.webp", alt: "Un expediente con la barra de fases y un paso esperando a alguien, marcado en ámbar", caption: "Dentro de un expediente: la barra de fases, lo que falta para terminar Viaje y a quién se espera desde cuándo, con un botón Recordar." },
        { src: "/videos/vaddar/comex-file.webp", video: "/videos/vaddar/comex-file.mp4", alt: "Un expediente que pasa de Viaje a Aduana y entrega cuando se aprueba el BL y se registra el arribo", caption: "Llega la aprobación, se registra el arribo y el expediente pasa a Aduana y entrega. Cada paso deja un aviso con Deshacer." },
      ],
    },
    {
      title: "Clientes: un módulo que se adapta a cada empresa",
      body: "El mismo perfil de cliente sirve a una agencia, a una importadora y a una cadena de retail, porque sus tarjetas salen de los módulos que cada empresa tiene activos: tareas y redes para la agencia, cuenta corriente y expedientes para la importadora, pedidos para el retail. Cada objetivo del cliente se mide con datos del propio Vaddar y muestra avance, lo esperado a la fecha, ritmo y proyección.",
      why: "Un producto nacido en una agencia arrastra su forma de trabajar. Códigos de cliente, onboardings y roles propios de la agencia tuvieron que volverse configurables o salir.",
      after: { src: "/images/vaddar/clients-profiles.webp", alt: "Dos perfiles de cliente, uno de una agencia y otro de una importadora, con datos de ejemplo", caption: "El mismo perfil para una agencia, con un objetivo medido en Social media, y para una importadora, con un objetivo medido en expedientes y su cuenta corriente." },
    },
    {
      title: "Un sistema de diseño, con color solo para lo que importa",
      body: "Todos los módulos salen de un único sistema de diseño: tokens para tema oscuro y claro, 34 colores por tema, 10 estilos de texto, 14 componentes y 24 íconos de trazo. La interfaz es neutra; el color marca lo vencido, el tipo o la fase, y los estados, siempre con su texto al lado. La acción principal es blanca en tema oscuro y negra en tema claro. El foco es visible, el texto nunca baja de 12 px, los objetivos táctiles miden 44 px en móvil y todos los pares de texto superan 4,5:1. Los seis colores de gráficos y fases están validados para daltonismo en los dos temas.",
      why: "El azul anterior no estaba en el manual de marca y significaba tres cosas a la vez. Partí de tokens neutros y dejé abiertas la paleta y la tipografía finales, para que el sistema se sostenga mientras la marca decide.",
    },
    {
      title: "IA first: un asistente que propone y nunca actúa solo",
      body: "El asistente es una capa transversal, integrada con Claude. Resume el día en el Dashboard, convierte un mensaje de chat o un correo en un borrador de tarea («Parece una tarea»), sugiere un horario para un grupo en Calendario y propone respuestas en Tiendas y Social media. Todo lo que modifica datos pide una confirmación visible; si hay ambigüedad pregunta antes de actuar, respeta los permisos y, si Vaddar no tiene el dato, lo dice.",
      why: "«Nada se crea ni se modifica sin tu confirmación.» En una herramienta que maneja una empresa, la confianza importa más que la velocidad. La primera versión se limita a consultar y crear tareas; en los prototipos funciona con reglas simples, no con IA real.",
      after: { src: "/videos/vaddar/chat-task.webp", video: "/videos/vaddar/chat-task.mp4", alt: "Un mensaje de chat detectado como tarea, abierto como borrador con sus mensajes de origen y luego creado", caption: "En Chat, un mensaje que parece una tarea se convierte en un borrador con sus mensajes de origen y lo que el asistente interpretó. No se crea nada hasta que confirmás." },
    },
    {
      title: "Una entrega que desarrollo no puede perder",
      body: "Cada módulo termina con una guía de implementación cotejada con el repositorio y con tareas cargadas en el propio Vaddar, cada una con el enlace al prototipo y a la guía. Leer el código cambió las guías: aparecieron catálogos duplicados entre Comercial y Contabilidad, y diferencias de modelo de datos en COMEX.",
      why: "Una guía sin enlace no existe para desarrollo. Nombrar un archivo no alcanza.",
    },
  ],
  results: {
    heading: "De un módulo a 15 en dos meses, todavía sin métricas de uso: Vaddar no se lanzó.",
    body: [
      "Lo entregado: 15 módulos, cada uno con su prototipo navegable, más la navegación y la landing; 51 pantallas en Tareas; un recorrido guiado de 25 pasos, cuatro tandas de ajustes y una versión 2 en COMEX; el sistema de diseño 1.2, y guías de implementación de Tareas, Contabilidad, Clientes, Comercial, Social media, Inventario y Tiendas.",
      "El resto de los módulos sigue las mismas reglas: un Dashboard con tres vistas asignadas por rol, Calendario, Emails, Chat, Miembros, Ausencias, Asistencia, Contabilidad, Comercial, Social media, Inventario y Tiendas.",
    ],
    next: "Queda pendiente: la aprobación final de la mayoría de los módulos, las versiones móviles más allá de las cinco ya dibujadas, la paleta y la tipografía finales, el nombre del asistente y su costo en un piloto, y la fecha de lanzamiento.",
  },
};

export const vaddar: Localized<CaseStudy> = { en, es };
