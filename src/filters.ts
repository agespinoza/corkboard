import { PEOPLE, PRIORITIES, type Person, type Priority, type Request } from "./events";

export interface Filters {
  words: string;
  person: Person | "nobody" | "";
  priority: Priority | "";
}

export const NO_FILTERS: Filters = { words: "", person: "", priority: "" };

export function filterRequests(requests: Request[], filters: Filters, titleOf: (request: Request) => string) {
  const words = plain(filters.words).split(/\s+/);
  return requests.filter((request) => {
    const title = plain(titleOf(request));
    return (
      words.every((word) => title.includes(word)) &&
      (!filters.person || (request.person ?? "nobody") === filters.person) &&
      (!filters.priority || request.priority === filters.priority)
    );
  });
}

/** Without capitals or accents, so that "lampara" finds "Lámpara". */
const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

/** The filters live in the page's address, so a filtered board can be bookmarked or shared. */
export function readFilters(address: string): Filters {
  const params = new URLSearchParams(address);
  return {
    words: params.get("q") ?? "",
    person: oneOf([...PEOPLE, "nobody"], params.get("person")),
    priority: oneOf(PRIORITIES, params.get("priority")),
  };
}

export function writeFilters(address: string, filters: Filters): string {
  const params = new URLSearchParams(address);
  for (const [name, value] of [
    ["q", filters.words],
    ["person", filters.person],
    ["priority", filters.priority],
  ] as const) {
    if (value) params.set(name, value);
    else params.delete(name);
  }
  return params.size ? `?${params}` : "";
}

const oneOf = <T extends string>(options: readonly T[], value: string | null): T | "" =>
  options.find((option) => option === value) ?? "";
