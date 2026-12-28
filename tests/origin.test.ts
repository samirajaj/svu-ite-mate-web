import { test } from "node:test";
import assert from "node:assert/strict";
import { publicOrigin } from "../src/lib/origin.ts";

test("omit indexing URLs for an unconfigured deployment", () => {
  assert.equal(publicOrigin(undefined), undefined);
  assert.equal(publicOrigin("  "), undefined);
});

test("use one HTTPS origin for every localized page", () => {
  assert.equal(publicOrigin("https://EXAMPLE.org/"), "https://example.org");
  for (const input of [
    "http://example.org",
    "https://example.org/ar",
    "https://example.org/?preview=1",
    "https://example.org/#demo",
    "https://example@example.org",
    "invalid",
  ])
    assert.throws(() => publicOrigin(input));
});
