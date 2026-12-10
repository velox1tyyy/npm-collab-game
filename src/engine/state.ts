import type { GameState, Segment, Thing, World } from "../types.ts";

export function newGame(world: World): GameState {
  return {
    location: world.start,
    hp: world.player.maxHp,
    xp: 0,
    inventory: [],
    flags: [],
    quests: {},
  };
}

export function cloneState(state: GameState): GameState {
  return structuredClone(state);
}

export function hasFlag(state: GameState, flag: string): boolean {
  return state.flags.includes(flag);
}

export function setFlag(state: GameState, flag: string): void {
  if (!hasFlag(state, flag)) state.flags.push(flag);
}

export const doneFlag = (id: string): string => `done:${id}`;
export const defeatedFlag = (id: string): string => `defeated:${id}`;

export function segmentVisible(state: GameState, seg: Segment): boolean {
  return (!seg.ifFlag || hasFlag(state, seg.ifFlag)) && (!seg.ifNotFlag || !hasFlag(state, seg.ifNotFlag));
}

export function thingsHere(world: World, state: GameState): Thing[] {
  return world.locations[state.location]?.things ?? [];
}

export function levelOf(world: World, state: GameState): number {
  return 1 + world.levels.filter((l) => state.xp >= l.xp).length;
}

export function attackOf(world: World, state: GameState): number {
  const fromItems = state.inventory.reduce((sum, id) => sum + (world.items[id]?.attackBonus ?? 0), 0);
  const fromLevels = world.levels.filter((l) => state.xp >= l.xp).reduce((sum, l) => sum + l.attackBonus, 0);
  return world.player.attack + fromItems + fromLevels;
}