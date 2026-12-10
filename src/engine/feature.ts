import type { GameState, World } from "../types.ts";

export type Action = { id: string; label: string };
export type Result = { messages: string[]; gameOver?: boolean };

export type Feature = {
  actions: (world: World, state: GameState) => Action[];
  handle: (world: World, state: GameState, actionId: string) => Result | undefined;
};