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

test("use the public Vercel domain in production and keep preview URLs private", () => {
  const origin = "https://svu-ite-mate.vercel.app";
  assert.equal(publicOrigin(undefined, "production"), origin);
  assert.equal(publicOrigin("  ", "production"), origin);
  assert.equal(
    publicOrigin("https://example.org/", "production"),
    "https://example.org",
  );
  for (const env of ["preview", "development", "staging"]) {
    assert.equal(publicOrigin(undefined, env), undefined);
    assert.equal(publicOrigin(origin, env), undefined);
  }
});
