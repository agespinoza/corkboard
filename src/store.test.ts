import { beforeEach, expect, test, vi } from "vitest";
import type { BoardEvent } from "./events";
import { createStore } from "./store";

const KEY = "corkboard-events";
const event: BoardEvent = { type: "commented", request: "door", at: 1, text: { typed: "Hello" } };

beforeEach(() => localStorage.clear());

test("nothing is saved until something changes", () => {
  const store = createStore(localStorage);
  expect(store.isSample()).toBe(true);
  expect(localStorage.length).toBe(0);
  store.add(event);
  expect(createStore(localStorage).get().at(-1)).toEqual(event);
  store.reset();
  expect(store.isSample()).toBe(true);
});

test("two tabs do not erase each other's changes", () => {
  const [first, second] = [createStore(localStorage), createStore(localStorage)];
  first.add(event);
  second.add({ ...event, at: 2 });
  first.refresh();
  expect(first.get().slice(-2)).toEqual([event, { ...event, at: 2 }]);
});

test("listeners hear about changes until they leave", () => {
  const store = createStore(localStorage);
  const listener = vi.fn();
  const leave = store.subscribe(listener);
  store.add(event);
  leave();
  store.add(event);
  expect(listener).toHaveBeenCalledOnce();
});

test.each([
  "not json",
  "{}",
  "[null]",
  '[{"type":"moved","request":"a","at":1,"to":"moon"}]',
  '[{"type":"commented","request":"a","at":1,"text":{"sample":"unknown"}}]',
])("damaged data is ignored: %s", (saved) => {
  localStorage.setItem(KEY, saved);
  expect(createStore(localStorage).isSample()).toBe(true);
});
