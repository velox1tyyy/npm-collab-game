import type { GameState, Giver, World } from "../types.ts";
import type { Feature, Result } from "./feature.ts";
import { segmentVisible } from "./state.ts";

function talkToGiver(world: World, state: GameState, giver: Giver): Result {
  const fresh = giver.quests.filter((id) => !state.quests[id]);
  if (fresh.length === 0) return { messages: [giver.remind] };
  for (const id of fresh) state.quests[id] = "active";
  const added = fresh.map((id) => `Nowe zlecenie w dzienniku: ${world.quests[id]?.title ?? id}.`);
  return { messages: [giver.offer, ...added] };
}

export const talk: Feature = {
  actions(world, state) {
    const place = world.locations[state.location];
    return (place?.npcs ?? []).map((id) => ({ id: `talk:${id}`, label: world.npcs[id]?.label ?? id }));
  },
  handle(world, state, actionId) {
    if (!actionId.startsWith("talk:")) return undefined;
    const npc = world.npcs[actionId.slice(5)];
    if (!npc) return undefined;
    if (npc.giver) return talkToGiver(world, state, npc.giver);
    const lines = (npc.talk ?? []).filter((s) => segmentVisible(state, s)).map((s) => s.text);
    return { messages: lines.length > 0 ? lines : [`${npc.name} milczy.`] };
  },
};