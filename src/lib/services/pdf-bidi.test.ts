import assert from "node:assert/strict";
import test from "node:test";

import {
  hasRightToLeftText,
  isRightToLeftCodePoint,
  toVisualOrder,
} from "./pdf-bidi.ts";

function drawn(value: string, baseDirection?: "ltr" | "rtl") {
  const { rtl, text } = toVisualOrder(value, baseDirection);

  return { rtl, text };
}

// Hebrew written with escapes so the tests do not depend on how an editor
// shows right-to-left text.
const SHALOM = "שלום"; // שלום
const SHALOM_VISUAL = "םולש";
const ISRAEL = "ישראל"; // ישראל
const ISRAEL_VISUAL = "לארשי";

test("text with no right-to-left characters is left alone", () => {
  assert.deepEqual(drawn("Ada Lovelace 2026 (draft)"), {
    rtl: false,
    text: "Ada Lovelace 2026 (draft)",
  });
  assert.equal(hasRightToLeftText("Zażółć"), false);
  assert.equal(isRightToLeftCodePoint(0x5d0), true);
});

test("a Hebrew word is reversed", () => {
  assert.deepEqual(drawn(SHALOM), { rtl: true, text: SHALOM_VISUAL });
});

test("words of a right-to-left line run from right to left", () => {
  assert.deepEqual(drawn(`${SHALOM} ${ISRAEL}`), {
    rtl: true,
    text: `${ISRAEL_VISUAL} ${SHALOM_VISUAL}`,
  });
});

test("a number inside Hebrew keeps its digits in order", () => {
  assert.deepEqual(drawn(`${SHALOM} 2026 ${ISRAEL}`), {
    rtl: true,
    text: `${ISRAEL_VISUAL} 2026 ${SHALOM_VISUAL}`,
  });
  assert.equal(toVisualOrder(`${SHALOM} 12.5%`).text, `12.5% ${SHALOM_VISUAL}`);
});

test("a Latin word inside Hebrew stays in reading order", () => {
  assert.equal(
    toVisualOrder(`${SHALOM} Ada Lovelace ${ISRAEL}`).text,
    `${ISRAEL_VISUAL} Ada Lovelace ${SHALOM_VISUAL}`,
  );
});

test("a line that starts in Latin stays a left-to-right line", () => {
  assert.deepEqual(drawn(`Name: ${ISRAEL}`), {
    rtl: false,
    text: `Name: ${ISRAEL_VISUAL}`,
  });
  assert.equal(
    toVisualOrder(`Signer: ${SHALOM} ${ISRAEL} (2026)`).text,
    `Signer: (2026) ${ISRAEL_VISUAL} ${SHALOM_VISUAL}`,
  );
});

test("brackets around Hebrew face the right way", () => {
  assert.equal(toVisualOrder(`(${SHALOM})`).text, `(${SHALOM_VISUAL})`);
});

test("vowel points stay on their letter", () => {
  const withPoint = "שׁלום"; // שׁלום
  const visual = "םולשׁ";

  assert.equal(toVisualOrder(withPoint).text, visual);
});

test("the base direction can be set", () => {
  assert.deepEqual(drawn("2026", "rtl"), { rtl: true, text: "2026" });
  assert.deepEqual(drawn(`Ada ${SHALOM}`, "rtl"), {
    rtl: true,
    text: `${SHALOM_VISUAL} Ada`,
  });
});

test("segments give right-to-left pieces in reading order, the rest as drawn", () => {
  const { segments, text } = toVisualOrder(
    `Signer: ${SHALOM} ${ISRAEL} (2026) 12.5% \u20aa`,
  );

  // Left to right on the page: a left-to-right piece, then numbers, then
  // the Hebrew with its bracket in reading order.
  assert.deepEqual(segments, [
    { rtl: false, text: "Signer: 12.5%" },
    { rtl: false, text: " (" },
    { rtl: false, text: "2026" },
    { rtl: true, text: `${SHALOM} ${ISRAEL} )` },
    { rtl: false, text: " \u20aa" },
  ]);
  assert.equal(
    text,
    `Signer: 12.5% (2026) ${ISRAEL_VISUAL} ${SHALOM_VISUAL} \u20aa`,
  );
});

test("a right-to-left piece with no letter in it is not reversed again", () => {
  const { segments } = toVisualOrder("1) 2)", "rtl");

  assert.ok(segments.every((segment) => !segment.rtl));
});
