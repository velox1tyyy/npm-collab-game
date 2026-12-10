import { defaultWorldUrl, loadWorld } from "../src/world.ts";
import { getActions, perform } from "../src/engine/engine.ts";
import type { Outcome } from "../src/engine/engine.ts";
import type { GameState, World } from "../src/types.ts";

export const world: World = loadWorld(defaultWorldUrl);

export function actionId(w: World, s: GameState, fragment: string): string {
  const found = getActions(w, s).find((a) => a.label.includes(fragment));
  if (!found) {
    const all = getActions(w, s).map((a) => a.label).join(" | ");
    throw new Error(`Brak akcji "${fragment}". Dostępne: ${all}`);
  }
  return found.id;
}

export function has(w: World, s: GameState, fragment: string): boolean {
  return getActions(w, s).some((a) => a.label.includes(fragment));
}

export function step(w: World, s: GameState, fragment: string): Outcome {
  return perform(w, s, actionId(w, s, fragment));
}

export function run(w: World, s: GameState, ...fragments: string[]): GameState {
  let current = s;
  for (const f of fragments) current = step(w, current, f).state;
  return current;
}