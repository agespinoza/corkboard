import { expect, test } from "vitest";
import { fill, LANGUAGES, pickLanguage } from "./language";

/** Every text of a language, as "events.moved": "Moved to: {status}". */
function flatten(value: object, path = ""): [string, string][] {
  return Object.entries(value).flatMap(([key, text]) =>
    typeof text === "string" ? [[path + key, text] as [string, string]] : flatten(text, `${path}${key}.`),
  );
}
const holes = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

// TypeScript already checks that no text is missing. This checks what types cannot see.
test.each(Object.entries(LANGUAGES))("%s fills the same holes as English", (_code, { messages }) => {
  const english = new Map(flatten(LANGUAGES.en.messages));
  for (const [key, text] of flatten(messages)) {
    expect(text.trim(), key).not.toBe("");
    expect(holes(text), key).toEqual(holes(english.get(key)!));
  }
});

test("the address wins, then the last choice, then English", () => {
  expect(pickLanguage("?lang=ja", "es")).toBe("ja");
  expect(pickLanguage("?lang=xx", "es")).toBe("es");
  expect(pickLanguage("", "toString")).toBe("en");
});

test("a value is put in as it is, even if it looks like a hole", () => {
  expect(fill("{title} → {status}", { title: "{status} $&", status: "Done" })).toBe("{status} $& → Done");
});
