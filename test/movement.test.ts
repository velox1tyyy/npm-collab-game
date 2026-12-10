import { test } from "node:test";
import assert from "node:assert/strict";
import { describeLocation, newGame, perform } from "../src/engine/engine.ts";
import { has, run, step, world } from "./helpers.ts";

test("start na nabrzeżu z opisem i listą działań", () => {
  const s = newGame(world);
  assert.equal(s.location, "nabrzeze");
  assert.match(describeLocation(world, s), /ciemna latarnia/);
  assert.ok(has(world, s, "magazynu"));
  assert.ok(has(world, s, "ścieżką"));
});

test("można wejść do magazynu i wrócić", () => {
  const inside = step(world, newGame(world), "magazynu").state;
  assert.equal(inside.location, "magazyn");
  assert.equal(step(world, inside, "Wróć na nabrzeże").state.location, "nabrzeze");
});

test("z każdej odwiedzonej lokacji da się wrócić", () => {
  const s = run(world, newGame(world), "ścieżką", "szczyt");
  assert.equal(s.location, "szczyt");
  assert.equal(run(world, s, "podnóża", "portu").location, "nabrzeze");
});

test("niedostępna akcja nic nie zmienia", () => {
  const s = newGame(world);
  const out = perform(world, s, "go:szczyt");
  assert.equal(out.state.location, "nabrzeze");
  assert.match(out.messages[0] ?? "", /nie można/);
});