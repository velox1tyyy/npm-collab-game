import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultWorldUrl, loadWorld, parseWorld, validateWorld } from "../src/world.ts";

test("świat Latarni jest spójny", () => {
  assert.deepEqual(validateWorld(loadWorld(defaultWorldUrl)), []);
});

test("walidacja wykrywa zepsute odwołania", () => {
  const broken = loadWorld(defaultWorldUrl);
  broken.locations["nabrzeze"].exits.push({ label: "x", to: "nigdzie" });
  assert.ok(validateWorld(broken).length > 0);
  assert.throws(() => parseWorld(JSON.stringify(broken)), /nigdzie/);
});