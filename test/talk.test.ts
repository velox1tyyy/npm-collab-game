import { test } from "node:test";
import assert from "node:assert/strict";
import { newGame } from "../src/engine/engine.ts";
import { journalText } from "../src/engine/views.ts";
import { parseWorld, validateWorld } from "../src/world.ts";
import type { World } from "../src/types.ts";
import { run, step, world } from "./helpers.ts";

test("rozmowa dodaje dwa zlecenia, ponowna ich nie dubluje", () => {
  const first = step(world, newGame(world), "latarnikiem");
  assert.deepEqual(Object.keys(first.state.quests).sort(), ["krab", "lampa"]);
  assert.match(first.messages.join("\n"), /dwie prośby/);
  const second = step(world, first.state, "latarnikiem");
  assert.deepEqual(Object.keys(second.state.quests).sort(), ["krab", "lampa"]);
  assert.match(second.messages.join("\n"), /Wciąż czekam/);
});

test("dziennik pokazuje cele i status", () => {
  assert.equal(journalText(world, newGame(world)), "Dziennik jest pusty.");
  const s = run(world, newGame(world), "latarnikiem");
  const text = journalText(world, s);
  assert.match(text, /Pozbądź się kraba/);
  assert.match(text, /Uruchom lampę/);
  assert.match(text, /w toku/);
});

test("rozbudowa świata tylko w danych: Pomost i rybak", () => {
  const extended: World = structuredClone(world);
  extended.locations["nabrzeze"].exits.push({ label: "Wejdź na pomost", to: "pomost" });
  extended.locations["pomost"] = {
    name: "Pomost",
    description: [{ text: "Deski skrzypią pod stopami, a woda chlupocze między palami." }],
    exits: [{ label: "Wróć na nabrzeże", to: "nabrzeze" }],
    npcs: ["rybak"],
    things: [],
  };
  extended.npcs["rybak"] = {
    name: "Rybak",
    label: "Porozmawiaj z rybakiem",
    talk: [{ text: "„Przypływ wróci jeszcze przed świtem.”" }],
  };
  const reloaded = parseWorld(JSON.stringify(extended));
  assert.deepEqual(validateWorld(reloaded), []);

  const onPier = run(reloaded, newGame(reloaded), "pomost");
  assert.equal(onPier.location, "pomost");
  assert.match(step(reloaded, onPier, "rybakiem").messages.join(" "), /Przypływ wróci jeszcze przed świtem/);
  assert.equal(run(reloaded, onPier, "nabrzeże").location, "nabrzeze");
});