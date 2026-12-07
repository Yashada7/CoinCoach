import test from "node:test";
import assert from "node:assert/strict";
import { verifyAgeAccess } from "../src/app/api/middleware/ageVerification.js";

test("denies access when age is not set", async () => {
  for (const age of [undefined, null]) {
    const result = await verifyAgeAccess(age, "above18");
    assert.equal(result.hasAccess, false);
    assert.equal(result.reason, "Age not set");
  }
});

test("treats age 0 as a valid age, not as missing", async () => {
  const result = await verifyAgeAccess(0);
  assert.equal(result.hasAccess, true);
});

test("allows access when no age group is requested", async () => {
  assert.deepEqual(await verifyAgeAccess(25), { hasAccess: true });
  assert.deepEqual(await verifyAgeAccess(12), { hasAccess: true });
});

test("17 is under18 and 18 is above18", async () => {
  assert.equal((await verifyAgeAccess(17, "under18")).hasAccess, true);
  assert.equal((await verifyAgeAccess(17, "above18")).hasAccess, false);
  assert.equal((await verifyAgeAccess(18, "above18")).hasAccess, true);
  assert.equal((await verifyAgeAccess(18, "under18")).hasAccess, false);
});

test("age mismatch returns a restriction reason and suggested action", async () => {
  const result = await verifyAgeAccess(30, "under18");
  assert.equal(result.hasAccess, false);
  assert.equal(result.reason, "Age restriction");
  assert.match(result.suggestedAction, /above18/);
});
