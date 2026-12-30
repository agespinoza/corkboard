import type { Messages } from "./en";

export const fr: Messages = {
  language: "Langue",
  portfolio: "← Portfolio",
  title: "Demandes de la bibliothèque Maple Street",
  intro:
    "Ce qu’il faut réparer dans une bibliothèque publique imaginaire. Faites glisser une carte ou utilisez ses boutons pour la déplacer, et bougez le curseur pour voir le tableau tel qu’il était à tout moment.",
  note: "Ceci est une démonstration avec des données inventées. Vos changements restent dans ce navigateur et ne sont envoyés nulle part.",

  search: "Rechercher",
  person: "Personne",
  priority: "Priorité",
  anyone: "Tout le monde",
  nobody: "Personne pour l’instant",
  any: "Toutes",
  clear: "Effacer les filtres",
  add: "Nouvelle demande",

  time: "Moment",
  now: "Maintenant",
  backToNow: "Revenir à maintenant",
  readOnly: "Vous regardez le passé : rien ne peut être modifié.",

  statuses: { new: "Nouvelles", progress: "En cours", waiting: "En attente", done: "Terminées" },
  priorities: { urgent: "Urgente", normal: "Normale", low: "Basse" },
  empty: "Rien ici",
  moveTo: "Déplacer vers",
  move: "Déplacer « {title} » vers : {status}",
  moved: "« {title} » est maintenant dans : {status}",
  notAllowed: "« {title} » ne peut pas passer directement à : {status}",

  what: "Que faut-il faire ?",
  create: "Créer la demande",
  created: "« {title} » a été créée",
  cancel: "Annuler",
  close: "Fermer",
  comment: "Commentaire",
  addComment: "Ajouter un commentaire",
  history: "Historique",
  events: {
    created: "Créée",
    moved: "Déplacée vers : {status}",
    assigned: "Attribuée à {person}",
    unassigned: "Attribuée à personne",
    commented: "Commentaire : {text}",
  },

  reset: "Rétablir les données d’exemple",
  wasReset: "Les données d’exemple sont rétablies",

  samples: {
    projector: "Le projecteur de la salle de réunion affiche une image rose",
    lamp: "La lampe de lecture près de la fenêtre clignote",
    door: "La porte d’entrée se ferme trop vite",
    printer: "L’imprimante du deuxième étage fait des bourrages",
    chairs: "Quatre chaises pour le coin des enfants",
    leak: "De l’eau goutte près des rayons d’histoire",
    signs: "Nouveaux panneaux pour les bornes de prêt",
    wifi: "Le Wi-Fi coupe dans les salles d’étude",
    cart: "Le chariot à livres a une roue cassée",
    clock: "L’horloge du hall retarde de dix minutes",
    plants: "Rempoter les plantes de l’entrée",
    ramp: "La main courante de la rampe est desserrée",
    part: "Le nouveau câble arrive jeudi.",
    roof: "Le couvreur a trouvé une tuile fendue.",
    tested: "Testée avec cinquante pages, aucun bourrage.",
  },
};
