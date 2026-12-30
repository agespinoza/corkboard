import type { BoardEvent } from "./events";
import { PEOPLE, PRIORITIES, STATUSES } from "./events";
import { en } from "./messages/en";
import { sampleEvents } from "./samples";

const KEY = "corkboard-events";

/**
 * Keeps the events in the browser. Until the visitor changes something, nothing is saved.
 * React reads it with useSyncExternalStore, so `get` returns the same array until it changes.
 */
export function createStore(storage: Storage, now = Date.now) {
  const samples = sampleEvents(now());
  const listeners = new Set<() => void>();
  let text = storage.getItem(KEY);
  let events = parse(text) ?? samples;

  function refresh() {
    const saved = storage.getItem(KEY);
    if (saved === text) return;
    text = saved;
    events = parse(saved) ?? samples;
    for (const listener of listeners) listener();
  }

  return {
    get: () => events,
    isSample: () => events === samples,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    /** Another tab may have added events, so read what is saved before adding to it. */
    add(...added: BoardEvent[]) {
      refresh();
      storage.setItem(KEY, JSON.stringify([...events, ...added]));
      refresh();
    },
    reset() {
      storage.removeItem(KEY);
      refresh();
    },
    refresh,
  };
}

export type Store = ReturnType<typeof createStore>;

/** Saved data can be old or damaged. Anything that is not a list of valid events is ignored. */
function parse(text: string | null): BoardEvent[] | null {
  if (text === null) return null;
  try {
    const value: unknown = JSON.parse(text);
    return Array.isArray(value) && value.every(isEvent) ? value : null;
  } catch {
    return null;
  }
}

function isEvent(value: unknown): value is BoardEvent {
  if (typeof value !== "object" || value === null) return false;
  const event = value as Record<string, unknown>;
  if (typeof event.request !== "string" || typeof event.at !== "number") return false;
  switch (event.type) {
    case "created":
      return isWords(event.title) && isOneOf(PRIORITIES, event.priority);
    case "moved":
      return isOneOf(STATUSES, event.to);
    case "assigned":
      return event.person === null || isOneOf(PEOPLE, event.person);
    case "commented":
      return isWords(event.text);
    default:
      return false;
  }
}

const isOneOf = (options: readonly string[], value: unknown) => options.some((option) => option === value);

const isWords = (value: unknown) =>
  typeof value === "object" &&
  value !== null &&
  (("typed" in value && typeof value.typed === "string") ||
    ("sample" in value && typeof value.sample === "string" && Object.hasOwn(en.samples, value.sample)));
