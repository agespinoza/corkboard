import { createContext, useContext } from "react";
import type { Status, Words } from "./events";
import { en, type Messages } from "./messages/en";
import { es } from "./messages/es";
import { fr } from "./messages/fr";
import { it } from "./messages/it";
import { ja } from "./messages/ja";
import { pt } from "./messages/pt";
import { zh } from "./messages/zh";

export const LANGUAGES = {
  en: { name: "English", messages: en },
  es: { name: "Español", messages: es },
  fr: { name: "Français", messages: fr },
  it: { name: "Italiano", messages: it },
  pt: { name: "Português", messages: pt },
  ja: { name: "日本語", messages: ja },
  zh: { name: "中文", messages: zh },
} satisfies Record<string, { name: string; messages: Messages }>;

export type Language = keyof typeof LANGUAGES;

export const isLanguage = (value: string | null): value is Language =>
  value !== null && Object.hasOwn(LANGUAGES, value);

/** The address wins, then the last choice, then English. */
export function pickLanguage(address: string, saved: string | null): Language {
  const asked = new URLSearchParams(address).get("lang");
  return isLanguage(asked) ? asked : isLanguage(saved) ? saved : "en";
}

/** Put values in a text: fill("Hello {name}", { name: "Ana" }). */
export const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (hole, name: string) => values[name] ?? hole);

export function translator(language: Language) {
  const messages: Messages = LANGUAGES[language].messages;
  const locale = language === "zh" ? "zh-Hans" : language;
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" });
  return {
    ...messages,
    locale,
    words: (words: Words) => ("typed" in words ? words.typed : messages.samples[words.sample]),
    status: (status: Status) => messages.statuses[status],
    date: (time: number) => date.format(time),
  };
}

export const LanguageContext = createContext(translator("en"));
export const useText = () => useContext(LanguageContext);
