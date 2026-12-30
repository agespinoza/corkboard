import { expect, test } from "vitest";
import type { Request } from "./events";
import { filterRequests, NO_FILTERS, readFilters, writeFilters } from "./filters";

const request = (id: string, title: string, rest: Partial<Request> = {}): Request => ({
  id,
  title: { typed: title },
  priority: "normal",
  status: "new",
  person: null,
  createdAt: 0,
  ...rest,
});
const requests = [
  request("1", "Fix the lámpara", { person: "Ines", priority: "urgent" }),
  request("2", "Paint the door", { person: "Omar" }),
  request("3", "Fix the door", { priority: "low" }),
];
const titleOf = (r: Request) => ("typed" in r.title ? r.title.typed : "");
const found = (filters: Partial<typeof NO_FILTERS>) =>
  filterRequests(requests, { ...NO_FILTERS, ...filters }, titleOf).map((r) => r.id);

test("no filters show everything", () => expect(found({})).toEqual(["1", "2", "3"]));
test("every word must be in the title, in any order", () => expect(found({ words: "door fix" })).toEqual(["3"]));
test("capitals and accents do not matter", () => expect(found({ words: "  LAMPARA " })).toEqual(["1"]));
test("by person, or by nobody", () => {
  expect(found({ person: "Omar" })).toEqual(["2"]);
  expect(found({ person: "nobody" })).toEqual(["3"]);
});
test("filters add up", () => expect(found({ words: "fix", priority: "urgent" })).toEqual(["1"]));

test("filters survive a trip through the address, next to other values", () => {
  const filters = { words: "a & b", person: "Omar", priority: "low" } as const;
  const address = writeFilters("?lang=es", filters);
  expect(readFilters(address)).toEqual(filters);
  expect(address).toContain("lang=es");
  expect(writeFilters(address, NO_FILTERS)).toBe("?lang=es");
});
test("unknown values in the address are ignored", () => {
  expect(readFilters("?person=Zoe&priority=huge")).toEqual(NO_FILTERS);
});
