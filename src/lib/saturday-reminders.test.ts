import assert from "node:assert/strict";
import test from "node:test";

import { isSaturdayInIsrael } from "./reminders.ts";

test("Saturday in Israel is detected, other days are not", () => {
  // 2026-11-28 is a Saturday, 2026-11-29 a Sunday, 2026-11-27 a Friday.
  assert.equal(isSaturdayInIsrael(Date.UTC(2026, 10, 28, 10, 0) / 1000), true);
  assert.equal(isSaturdayInIsrael(Date.UTC(2026, 10, 27, 10, 0) / 1000), false);
  assert.equal(isSaturdayInIsrael(Date.UTC(2026, 10, 29, 10, 0) / 1000), false);
});

test("Friday evening UTC that is already Saturday in Israel counts as Saturday", () => {
  // 2026-11-27 22:30 UTC = 2026-11-28 00:30 in Israel (UTC+2).
  assert.equal(isSaturdayInIsrael(Date.UTC(2026, 10, 27, 22, 30) / 1000), true);
});
