import { readFileSync } from "node:fs";
import type { World } from "./types.ts";

export const defaultWorldUrl = new URL("../data/world.json", import.meta.url);

export function validateWorld(world: World): string[] {
  const errors: string[] = [];
  if (!world.locations[world.start]) errors.push(`Brak lokacji startowej: ${world.start}`);
  for (const [id, place] of Object.entries(world.locations)) {
    for (const exit of place.exits) {
      if (!world.locations[exit.to]) errors.push(`${id}: wyjście do nieznanej lokacji ${exit.to}`);
    }
    for (const npcId of place.npcs) {
      if (!world.npcs[npcId]) errors.push(`${id}: nieznany NPC ${npcId}`);
    }
    for (const thing of place.things) {
      if ("item" in thing && !world.items[thing.item]) errors.push(`${id}/${thing.id}: nieznany przedmiot ${thing.item}`);
      if (thing.kind === "use" && !world.items[thing.requiresItem]) errors.push(`${id}/${thing.id}: nieznany przedmiot ${thing.requiresItem}`);
      if (thing.kind === "enemy" && !world.locations[thing.fleeTo]) errors.push(`${id}/${thing.id}: ucieczka do nieznanej lokacji ${thing.fleeTo}`);
    }
  }
  for (const [id, npc] of Object.entries(world.npcs)) {
    for (const q of npc.giver?.quests ?? []) {
      if (!world.quests[q]) errors.push(`${id}: nieznane zlecenie ${q}`);
    }
  }
  return errors;
}

export function parseWorld(text: string): World {
  const world = JSON.parse(text) as World;
  const errors = validateWorld(world);
  if (errors.length > 0) throw new Error(`Niepoprawny świat:\n${errors.join("\n")}`);
  return world;
}

export function loadWorld(path: string | URL): World {
  return parseWorld(readFileSync(path, "utf8"));
}