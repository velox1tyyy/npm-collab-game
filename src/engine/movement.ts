import type { Feature } from "./feature.ts";

export const movement: Feature = {
  actions(world, state) {
    const place = world.locations[state.location];
    return (place?.exits ?? []).map((e) => ({ id: `go:${e.to}`, label: e.label }));
  },
  handle(_world, state, actionId) {
    if (!actionId.startsWith("go:")) return undefined;
    state.location = actionId.slice(3);
    return { messages: [] };
  },
};