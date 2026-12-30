import type { Messages } from "./en";

export const es: Messages = {
  language: "Idioma",
  portfolio: "← Portafolio",
  title: "Solicitudes de la Biblioteca Maple Street",
  intro:
    "Lo que hay que arreglar en una biblioteca pública inventada. Arrastra una tarjeta o usa sus botones para moverla, y desliza el control para ver cómo estaba el tablero en cualquier momento.",
  note: "Esto es una demostración con datos inventados. Lo que cambies se queda en este navegador y no se envía a ninguna parte.",

  search: "Buscar",
  person: "Persona",
  priority: "Prioridad",
  anyone: "Cualquiera",
  nobody: "Nadie todavía",
  any: "Cualquiera",
  clear: "Quitar filtros",
  add: "Nueva solicitud",

  time: "Momento",
  now: "Ahora",
  backToNow: "Volver a ahora",
  readOnly: "Estás viendo el pasado, así que no se puede cambiar nada.",

  statuses: { new: "Nuevas", progress: "En curso", waiting: "En espera", done: "Terminadas" },
  priorities: { urgent: "Urgente", normal: "Normal", low: "Baja" },
  empty: "Nada por aquí",
  moveTo: "Mover a",
  move: "Mover «{title}» a: {status}",
  moved: "«{title}» ahora está en: {status}",
  notAllowed: "«{title}» no puede pasar directamente a: {status}",

  what: "¿Qué hay que hacer?",
  create: "Crear solicitud",
  created: "Se creó «{title}»",
  cancel: "Cancelar",
  close: "Cerrar",
  comment: "Comentario",
  addComment: "Agregar comentario",
  history: "Historial",
  events: {
    created: "Creada",
    moved: "Movida a: {status}",
    assigned: "Asignada a {person}",
    unassigned: "Sin persona asignada",
    commented: "Comentario: {text}",
  },

  reset: "Restaurar los datos de ejemplo",
  wasReset: "Se restauraron los datos de ejemplo",

  samples: {
    projector: "El proyector de la sala de juntas muestra la imagen rosada",
    lamp: "La lámpara de lectura junto a la ventana parpadea",
    door: "La puerta principal se cierra demasiado rápido",
    printer: "La impresora del segundo piso se atasca",
    chairs: "Cuatro sillas para el rincón infantil",
    leak: "Gotea agua cerca de los estantes de historia",
    signs: "Letreros nuevos para las máquinas de autopréstamo",
    wifi: "El wifi se corta en las salas de estudio",
    cart: "El carrito de libros tiene una rueda rota",
    clock: "El reloj del pasillo va diez minutos atrasado",
    plants: "Cambiar de maceta las plantas de la entrada",
    ramp: "El pasamanos de la rampa está flojo",
    part: "El cable nuevo llega el jueves.",
    roof: "El techador encontró una teja rota.",
    tested: "Se probó con cincuenta páginas y no se atascó.",
  },
};
