import type { GameState, World } from "../types.ts";
import { hasFlag } from "./state.ts";

export function journalText(world: World, state: GameState): string {
  const ids = Object.keys(state.quests);
  if (ids.length === 0) return "Dziennik jest pusty.";
  const lines = ids.map((id) => {
    const quest = world.quests[id];
    if (!quest) return `- ${id}`;
    let status = "w toku";
    if (state.quests[id] === "claimed") status = "rozliczone, nagroda odebrana";
    else if (hasFlag(state, quest.goalFlag)) status = "wykonane, wróć po nagrodę do zleceniodawcy";
    return `- ${quest.title}: ${quest.description}\n  Status: ${status}`;
  });
  return ["Dziennik:", ...lines].join("\n");
}