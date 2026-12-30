/**
 * The board is not stored anywhere. What is stored is the list of things that happened, and the
 * board is worked out from it. So the history can never disagree with the board, and the board of
 * any past moment is the same calculation with a shorter list.
 */
import type { SampleText } from "./messages/en";

export const STATUSES = ["new", "progress", "waiting", "done"] as const;
export const PRIORITIES = ["urgent", "normal", "low"] as const;
export const PEOPLE = ["Ines", "Omar", "Priya", "Tom"] as const;

export type Status = (typeof STATUSES)[number];
export type Priority = (typeof PRIORITIES)[number];
export type Person = (typeof PEOPLE)[number];

/** Words typed by the visitor, or the name of a sample text that exists in every language. */
export type Words = { typed: string } | { sample: SampleText };

export type BoardEvent = { request: string; at: number } & (
  | { type: "created"; title: Words; priority: Priority }
  | { type: "moved"; to: Status }
  | { type: "assigned"; person: Person | null }
  | { type: "commented"; text: Words }
);

export interface Request {
  id: string;
  title: Words;
  priority: Priority;
  status: Status;
  person: Person | null;
  createdAt: number;
}

/** Where a request may go from each status. Work must start before it can wait or be done. */
export const MOVES: Record<Status, readonly Status[]> = {
  new: ["progress"],
  progress: ["new", "waiting", "done"],
  waiting: ["progress"],
  done: ["progress"],
};

/** Work out the board from what happened. Events that break the rules are skipped. */
export function replay(events: readonly BoardEvent[]): Request[] {
  const requests = new Map<string, Request>();
  for (const event of events) {
    const request = requests.get(event.request);
    if (event.type === "created") {
      if (request) continue;
      const { title, priority, at } = event;
      requests.set(event.request, { id: event.request, title, priority, status: "new", person: null, createdAt: at });
    } else if (request) {
      requests.set(event.request, apply(request, event));
    }
  }
  return [...requests.values()].sort(byUrgencyThenAge);
}

function apply(request: Request, event: Exclude<BoardEvent, { type: "created" }>): Request {
  switch (event.type) {
    case "moved":
      return MOVES[request.status].includes(event.to) ? { ...request, status: event.to } : request;
    case "assigned":
      return { ...request, person: event.person };
    case "commented":
      return request;
  }
}

const byUrgencyThenAge = (a: Request, b: Request) =>
  PRIORITIES.indexOf(a.priority) - PRIORITIES.indexOf(b.priority) || a.createdAt - b.createdAt;
