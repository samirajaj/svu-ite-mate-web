import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveLocalTime } from "../src/shared/time.ts";
test("converts confirmed Syrian time across a calendar year", () => {
  assert.equal(
    resolveLocalTime("2025-01-01T01:30", "Asia/Damascus"),
    Date.UTC(2024, 11, 31, 22, 30),
  );
});
test("preserves seconds and rejects malformed values or missing years", () => {
  assert.equal(
    resolveLocalTime("2024-02-29T02:01:03", "UTC"),
    Date.UTC(2024, 1, 29, 2, 1, 3),
  );
  for (const value of [
    "2025-02-29T12:15",
    "01/03 10:00",
    "2025-04-31T00:00",
    "2025-05-01T24:00",
    "",
  ])
    assert.equal(resolveLocalTime(value, "UTC"), null);
  assert.equal(resolveLocalTime("2025-01-01T10:00", "Invalid/City"), null);
});
test("does not silently choose a DST gap or fold", () => {
  for (const value of ["2025-03-09T02:30", "2025-11-02T01:30"])
    assert.equal(resolveLocalTime(value, "America/New_York"), null);
});
