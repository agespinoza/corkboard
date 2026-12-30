import axe from "axe-core";
import { beforeEach, expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { App } from "./App";
import { LANGUAGES } from "./language";
import { createStore } from "./store";
import "./styles.css";

const DOOR = "Front door closes too fast";
const column = (name: string) => page.getByRole("region", { name });
const cards = (name: string) => column(name).getByRole("listitem");
const card = (title: string) => page.getByRole("button", { name: title, exact: true });
const slider = () => page.getByRole("slider");

const param = (name: string) => new URLSearchParams(location.search).get(name);

/** Change only our own part of the address: the test runner keeps its data there too. */
function setAddress(values: Record<string, string>) {
  const address = new URL(location.href);
  for (const name of ["lang", "q", "person", "priority"]) address.searchParams.delete(name);
  for (const [name, value] of Object.entries(values)) address.searchParams.set(name, value);
  history.replaceState(null, "", address);
}

beforeEach(() => {
  localStorage.clear();
  setAddress({});
});
const start = () => render(<App store={createStore(localStorage)} />);

async function expectAccessible() {
  const { violations } = await axe.run(document.body);
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((node) => node.target).join(", ")}`)).toEqual([]);
}

test("move a card with only the keyboard, without losing the place", async () => {
  await start();
  (card(DOOR).element() as HTMLElement).focus();
  await userEvent.keyboard("{Tab}{Enter}");
  await expect.element(column("In progress").getByText(DOOR)).toBeVisible();
  await expect.element(page.getByRole("status")).toHaveTextContent(`“${DOOR}” is now in: In progress`);
  await expect.element(card(DOOR)).toHaveFocus();
});

test("moving from the dialog closes it and goes to the card", async () => {
  await start();
  await card(DOOR).click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: `Move “${DOOR}” to: In progress` })
    .click();
  await expect.element(page.getByRole("dialog")).not.toBeInTheDocument();
  await expect.element(column("In progress").getByText(DOOR)).toHaveFocus();
});

test("drag a card, and explain a move that is not allowed", async () => {
  await start();
  await card(DOOR).dropTo(column("Done"));
  await expect.element(page.getByRole("status")).toHaveTextContent(`“${DOOR}” cannot go straight to: Done`);
  await expect.element(column("New").getByText(DOOR)).toBeVisible();
  await card(DOOR).dropTo(column("In progress"));
  await expect.element(column("In progress").getByText(DOOR)).toBeVisible();
});

test("the slider shows the past, where nothing can be changed", async () => {
  await start();
  const before = cards("Done").elements().length;
  expect(before).toBeGreaterThan(0);
  (slider().element() as HTMLElement).focus();
  await userEvent.keyboard("{Home}");
  await expect
    .element(page.getByRole("status"))
    .toHaveTextContent("You are looking at the past, so nothing can be changed.");
  expect(page.getByRole("listitem").elements()).toHaveLength(1);
  await expect.element(page.getByRole("button", { name: "New request" })).toBeDisabled();
  for (const button of document.querySelectorAll<HTMLButtonElement>(".moves button"))
    expect(button.disabled).toBe(true);

  await page.getByRole("button", { name: "Back to now" }).click();
  expect(cards("Done").elements()).toHaveLength(before);
  await expect.element(page.getByRole("button", { name: "New request" })).toBeEnabled();
});

test("create a request, assign it, comment, and read its history", async () => {
  await start();
  await page.getByRole("searchbox").fill("zzz");
  await page.getByRole("button", { name: "New request" }).click();
  await page.getByRole("textbox", { name: "What needs to be done?" }).fill("  Oil the <b>gate</b>  ");
  await page.getByRole("button", { name: "Create request" }).click();

  await expect.element(card("Oil the <b>gate</b>")).toHaveFocus(); // the filter no longer hides it
  await userEvent.keyboard("{Enter}");
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("combobox").selectOptions("Tom");
  await dialog.getByRole("textbox").fill("Bought the oil");
  await dialog.getByRole("button", { name: "Add comment" }).click();
  await expect.element(dialog.getByRole("textbox")).toHaveValue("");
  const history = dialog
    .getByRole("listitem")
    .elements()
    .map((item) => item.firstChild?.textContent);
  expect(history).toEqual(["Comment: Bought the oil", "Assigned to Tom", "Created"]);
  await userEvent.keyboard("{Escape}");
  await expect.element(card("Oil the <b>gate</b>")).toHaveFocus();
});

test("a title made of spaces is not accepted", async () => {
  await start();
  await page.getByRole("button", { name: "New request" }).click();
  await page.getByRole("textbox").fill("   ");
  await page.getByRole("button", { name: "Create request" }).click();
  await expect.element(page.getByRole("dialog")).toBeVisible();
  expect(localStorage.getItem("corkboard-events")).toBeNull();
});

test("filters are kept in the address and can be cleared", async () => {
  const screen = await start();
  await page.getByRole("combobox", { name: "Person" }).selectOptions("Omar");
  expect(page.getByRole("listitem").elements()).toHaveLength(2);
  expect(param("person")).toBe("Omar");
  await screen.unmount();
  await start();
  expect(page.getByRole("listitem").elements()).toHaveLength(2);
  await page.getByRole("button", { name: "Clear filters" }).click();
  expect(param("person")).toBeNull();
  await expect.element(page.getByRole("button", { name: "Clear filters" })).toBeDisabled();
});

test("restoring the sample data undoes everything", async () => {
  await start();
  const reset = page.getByRole("button", { name: "Restore the sample data" });
  await expect.element(reset).toBeDisabled();
  await page.getByRole("button", { name: `Move “${DOOR}” to: In progress` }).click();
  await reset.click();
  await expect.element(column("New").getByText(DOOR)).toBeVisible();
  await expect.element(reset).toBeDisabled();
});

test.each(Object.keys(LANGUAGES))("%s: accessible, and it fits on a phone", async (code) => {
  setAddress({ lang: code });
  await page.viewport(360, 800);
  await start();
  await expectAccessible();
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(360);
  document.querySelector<HTMLElement>(".card .open")!.click();
  await expect.element(page.getByRole("dialog")).toBeVisible();
  await expectAccessible();
  await page.viewport(1200, 1400);
});
