import { expect, test } from "vitest";
import { MOVES, replay, STATUSES, type BoardEvent } from "./events";
import { sampleEvents } from "./samples";

const created = (request: string, at = 0, priority: "urgent" | "normal" = "normal"): BoardEvent => ({
  type: "created",
  request,
  at,
  title: { typed: request },
  priority,
});
const moved = (request: string, to: (typeof STATUSES)[number]): BoardEvent => ({ type: "moved", request, at: 1, to });

test("the board is what happened, in order", () => {
  const events: BoardEvent[] = [
    created("a"),
    moved("a", "progress"),
    { type: "assigned", request: "a", at: 2, person: "Ines" },
    moved("a", "done"),
  ];
  expect(replay(events)).toMatchObject([{ id: "a", status: "done", person: "Ines" }]);
  expect(replay(events.slice(0, 2))).toMatchObject([{ status: "progress", person: null }]);
});

test("a move that the rules forbid changes nothing", () => {
  expect(replay([created("a"), moved("a", "done")])).toMatchObject([{ status: "new" }]);
});

test("events about unknown requests, or a second creation, are skipped", () => {
  expect(replay([moved("ghost", "progress"), created("a", 0, "urgent"), created("a", 5)])).toMatchObject([
    { id: "a", priority: "urgent", createdAt: 0 },
  ]);
});

test("urgent first, then the oldest", () => {
  const requests = replay([created("new", 9), created("old", 1), created("hot", 10, "urgent")]);
  expect(requests.map((request) => request.id)).toEqual(["hot", "old", "new"]);
});

test("every move can be taken back", () => {
  for (const from of STATUSES) {
    for (const to of MOVES[from]) {
      const canReturn = MOVES[to].includes(from) || MOVES[to].some((step) => MOVES[step].includes(from));
      expect(canReturn, `${from} → ${to}`).toBe(true);
    }
  }
});

test("the sample history follows the rules, in order and in the past", () => {
  const events = sampleEvents(1_000_000_000);
  expect(events.every((event, i) => event.at <= (events[i + 1]?.at ?? 1_000_000_000))).toBe(true);
  for (const [i, event] of events.entries()) {
    if (event.type !== "moved") continue;
    const after = replay(events.slice(0, i + 1)).find((request) => request.id === event.request);
    expect(after?.status).toBe(event.to);
  }
});
