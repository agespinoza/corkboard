import type { Messages } from "./en";

export const it: Messages = {
  language: "Lingua",
  portfolio: "← Portfolio",
  title: "Richieste della biblioteca Maple Street",
  intro:
    "Che cosa c’è da sistemare in una biblioteca pubblica inventata. Trascina una scheda o usa i suoi pulsanti per spostarla, e muovi il cursore per vedere la bacheca com’era in qualsiasi momento.",
  note: "Questa è una dimostrazione con dati inventati. Le tue modifiche restano in questo browser e non vengono inviate da nessuna parte.",

  search: "Cerca",
  person: "Persona",
  priority: "Priorità",
  anyone: "Chiunque",
  nobody: "Ancora nessuno",
  any: "Tutte",
  clear: "Togli i filtri",
  add: "Nuova richiesta",

  time: "Momento",
  now: "Adesso",
  backToNow: "Torna ad adesso",
  readOnly: "Stai guardando il passato, quindi non si può cambiare nulla.",

  statuses: { new: "Nuove", progress: "In corso", waiting: "In attesa", done: "Concluse" },
  priorities: { urgent: "Urgente", normal: "Normale", low: "Bassa" },
  empty: "Niente qui",
  moveTo: "Sposta in",
  move: "Sposta «{title}» in: {status}",
  moved: "«{title}» ora è in: {status}",
  notAllowed: "«{title}» non può passare direttamente a: {status}",

  what: "Che cosa bisogna fare?",
  create: "Crea richiesta",
  created: "«{title}» è stata creata",
  cancel: "Annulla",
  close: "Chiudi",
  comment: "Commento",
  addComment: "Aggiungi commento",
  history: "Cronologia",
  events: {
    created: "Creata",
    moved: "Spostata in: {status}",
    assigned: "Assegnata a {person}",
    unassigned: "Assegnata a nessuno",
    commented: "Commento: {text}",
  },

  reset: "Ripristina i dati di esempio",
  wasReset: "I dati di esempio sono stati ripristinati",

  samples: {
    projector: "Il proiettore della sala riunioni mostra un’immagine rosa",
    lamp: "La lampada da lettura vicino alla finestra sfarfalla",
    door: "La porta d’ingresso si chiude troppo in fretta",
    printer: "La stampante del secondo piano si inceppa",
    chairs: "Quattro sedie per l’angolo dei bambini",
    leak: "Gocciola acqua vicino agli scaffali di storia",
    signs: "Nuovi cartelli per le macchine del prestito automatico",
    wifi: "Il Wi-Fi cade nelle sale studio",
    cart: "Il carrello dei libri ha una ruota rotta",
    clock: "L’orologio dell’atrio è indietro di dieci minuti",
    plants: "Rinvasare le piante dell’ingresso",
    ramp: "Il corrimano della rampa è allentato",
    part: "Il cavo nuovo arriva giovedì.",
    roof: "Chi ha controllato il tetto ha trovato una tegola crepata.",
    tested: "Provata con cinquanta pagine, nessun inceppamento.",
  },
};
