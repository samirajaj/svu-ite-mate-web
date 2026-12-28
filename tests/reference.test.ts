import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import manifest from "../reference-manifest.json" with { type: "json" };
import { checkedOn, findCenter } from "../src/shared/centers.ts";

test("reviewed reference copies match the pinned mobile revision", () => {
  assert.equal(manifest.schema, 1);
  assert.match(manifest.revision, /^[a-f0-9]{40}$/);
  assert.equal(manifest.timeContract, "1.0.0");
  assert.deepEqual(manifest.files.map((entry) => entry.copy).sort(), [
    "src/shared/centers.ts",
    "src/shared/time.ts",
    "tests/time.test.ts",
  ]);
  for (const file of manifest.files) {
    assert.equal(
      createHash("sha256").update(readFileSync(file.copy)).digest("hex"),
      file.sha256,
      file.copy,
    );
  }
});

test("published center examples have a unique, bilingual directory match", () => {
  assert.equal(checkedOn, manifest.centers.checkedOn);
  const codes = new Set();
  for (const key of manifest.centers.keys) {
    const center = findCenter(key);
    assert.ok(center);
    assert.match(center.ar, /[\u0600-\u06FF]/);
    assert.match(center.en, /[A-Za-z]/);
    assert.match(
      center.source,
      /^https:\/\/svuonline\.org\/ar\/telecenters\/[a-z]+$/,
    );
    assert.ok(!codes.has(center.code));
    codes.add(center.code);
  }
  assert.ok(codes.size > 0);
});
