/** The English texts. Their shape is the type of every other language, so none can miss one. */
export const en = {
  language: "Language",
  portfolio: "← Portfolio",
  title: "Requests at Maple Street Library",
  intro:
    "What needs fixing in an invented public library. Drag a card or use its buttons to move it, and drag the slider to see the board as it was at any moment.",
  note: "This is a demo with invented data. What you change stays in this browser and is not sent anywhere.",

  search: "Search",
  person: "Person",
  priority: "Priority",
  anyone: "Anyone",
  nobody: "Nobody yet",
  any: "Any",
  clear: "Clear filters",
  add: "New request",

  time: "Moment",
  now: "Now",
  backToNow: "Back to now",
  readOnly: "You are looking at the past, so nothing can be changed.",

  statuses: { new: "New", progress: "In progress", waiting: "Waiting", done: "Done" },
  priorities: { urgent: "Urgent", normal: "Normal", low: "Low" },
  empty: "Nothing here",
  moveTo: "Move to",
  move: "Move “{title}” to: {status}",
  moved: "“{title}” is now in: {status}",
  notAllowed: "“{title}” cannot go straight to: {status}",

  what: "What needs to be done?",
  create: "Create request",
  created: "“{title}” was created",
  cancel: "Cancel",
  close: "Close",
  comment: "Comment",
  addComment: "Add comment",
  history: "History",
  events: {
    created: "Created",
    moved: "Moved to: {status}",
    assigned: "Assigned to {person}",
    unassigned: "Assigned to nobody",
    commented: "Comment: {text}",
  },

  reset: "Restore the sample data",
  wasReset: "The sample data is back",

  samples: {
    projector: "Projector in the meeting room shows a pink image",
    lamp: "Reading lamp by the window flickers",
    door: "Front door closes too fast",
    printer: "Printer on the second floor jams",
    chairs: "Four chairs for the children’s corner",
    leak: "Water drips near the history shelves",
    signs: "New signs for the self-checkout machines",
    wifi: "Wi-Fi drops in the study rooms",
    cart: "Book cart has a broken wheel",
    clock: "Clock in the hall is ten minutes slow",
    plants: "Repot the plants at the entrance",
    ramp: "Handrail of the ramp is loose",
    part: "The new cable arrives on Thursday.",
    roof: "The roofer found a cracked tile.",
    tested: "Tested with fifty pages, no jams.",
  },
};

export type Messages = typeof en;
export type SampleText = keyof Messages["samples"];
