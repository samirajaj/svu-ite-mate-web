import { test } from "node:test";
import assert from "node:assert/strict";
import { examTarget } from "../src/lib/grades.ts";

test("a missing mark differs from zero and from invalid text", () => {
  assert.equal(examTarget("", "30").state, "empty");
  assert.equal(examTarget("80", " ").state, "empty");
  for (const input of ["0", "٠", "39.99"])
    assert.equal(examTarget(input, "30").state, "below-minimum");
  for (const input of [
    "-2",
    "100.01",
    "7e1",
    "45.678",
    "80.",
    "90%",
    "٠٫٥٫٥",
    "NaN",
  ])
    assert.equal(examTarget(input, "30").state, "invalid");
  for (const weight of ["0", "30.01", "100", "ten", "-1"])
    assert.equal(examTarget("80", weight).state, "invalid");
});

test("read Arabic, Persian and Latin marks without rounding down", () => {
  for (const input of ["80", " ٨٠٫٠٠ ", "۸۰,۰", "80.00", "٨٠،٠"]) {
    assert.deepEqual(examTarget(input, "٣٠"), {
      state: "ready",
      exam: 51.43,
      whole: 52,
      examWeight: 70,
      coursework: 24,
    });
  }
  assert.equal(examTarget("۸۵٫۵", "٢٠").state, "ready");
});

test("the target meets both minima before any course rounding", () => {
  for (const [mark, weight, answer] of [
    [40, 30, 68.58],
    [100, 30, 42.86],
    [60, 30, 60],
    [80, 20, 55],
    [80, 25, 53.34],
    [85.5, 20, 53.63],
    [60, 12.5, 60],
  ] as const) {
    const result = examTarget(String(mark), String(weight));
    assert.equal(result.state, "ready");
    assert.equal(result.exam, answer);
  }
});

test("each target is the first sufficient hundredth across representative weights", () => {
  for (const weight of [1, 1250, 2000, 2500, 3000]) {
    for (let mark = 4000; mark <= 10000; mark += 1) {
      const result = examTarget(String(mark / 100), String(weight / 100));
      assert.equal(result.state, "ready");
      const needed = Math.round(result.exam * 100);
      const total = mark * weight + needed * (10000 - weight);
      assert.ok(needed >= 4000 && needed <= 10000);
      assert.ok(total >= 60000000);
      assert.ok(total - (10000 - weight) < 60000000);
    }
  }
});
