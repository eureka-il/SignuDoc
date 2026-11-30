import assert from "node:assert/strict";
import test from "node:test";

import { resolveLocale, trFor } from "./index.ts";
import { HE } from "./he.ts";

function placeholders(text: string): string[] {
  return [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]!).sort();
}

test("every Hebrew string keeps the placeholders of its English source", () => {
  for (const [english, hebrew] of Object.entries(HE)) {
    assert.deepEqual(
      placeholders(hebrew),
      placeholders(english),
      `placeholders differ for: ${english}`,
    );
    assert.ok(hebrew.trim().length > 0, `empty translation for: ${english}`);
  }
});

test("Hebrew text carries no HTML entities the English did not have", () => {
  for (const [english, hebrew] of Object.entries(HE)) {
    assert.equal(
      (hebrew.match(/&\w+;/g) ?? []).join(),
      (english.match(/&\w+;/g) ?? []).join(),
      `entities differ for: ${english}`,
    );
  }
});

test("trFor fills placeholders in both languages", () => {
  assert.equal(trFor("en", "Hi {name},", { name: "Dana" }), "Hi Dana,");
  assert.equal(trFor("he", "Hi {name},", { name: "דנה" }), "שלום דנה,");
});

test("a string with no translation is shown as written", () => {
  assert.equal(
    trFor("he", "Not in the table {x}", { x: 1 }),
    "Not in the table 1",
  );
});

test("the locale is Hebrew unless English is asked for", () => {
  assert.equal(resolveLocale(undefined), "he");
  assert.equal(resolveLocale("en"), "en");
  assert.equal(resolveLocale(" EN "), "en");
  assert.equal(resolveLocale("fr"), "he");
});

test("HE_UI keeps the same {placeholders} as its English key", async () => {
  const { HE_UI } = await import("./he-ui.ts");
  const names = (s: string) =>
    [...s.matchAll(/\{(\w+)\}/g)]
      .map((m) => m[1])
      .sort()
      .join(",");
  for (const [en, he] of Object.entries(HE_UI)) {
    assert.equal(names(he), names(en), en);
  }
});
