import type { GameState, World } from "../types.ts";
import type { Action, Feature } from "./feature.ts";
import { cloneState, segmentVisible } from "./state.ts";
import { movement } from "./movement.ts";

export { newGame } from "./state.ts";
export type { Action } from "./feature.ts";

export type Outcome = { state: GameState; messages: string[]; gameOver: boolean };

// Kolejność = kolejność w menu gracza.
const features: Feature[] = [movement];

export function describeLocation(world: World, state: GameState): string {
  const place = world.locations[state.location];
  if (!place) return `Nieznane miejsce: ${state.location}`;
  const text = place.description.filter((s) => segmentVisible(state, s)).map((s) => s.text).join(" ");
  return `== ${place.name} ==\n${text}`;
}

export function getActions(world: World, state: GameState): Action[] {
  return features.flatMap((f) => f.actions(world, state));
}

export function perform(world: World, state: GameState, actionId: string): Outcome {
  if (!getActions(world, state).some((a) => a.id === actionId)) {
    return { state, messages: ["Tej czynności nie można teraz wykonać."], gameOver: false };
  }
  const next = cloneState(state);
  for (const feature of features) {
    const result = feature.handle(world, next, actionId);
    if (result) return { state: next, messages: result.messages, gameOver: result.gameOver ?? false };
  }
  return { state, messages: ["Nieznana czynność."], gameOver: false };
}