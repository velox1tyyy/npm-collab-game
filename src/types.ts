export type Segment = { text: string; ifFlag?: string; ifNotFlag?: string };
export type Exit = { label: string; to: string };

export type Chest = { kind: "chest"; id: string; label: string; item: string; text: string };
export type Pickup = {
  kind: "pickup"; id: string; label: string; item: string; text: string; requiresFlag?: string;
};
export type Enemy = {
  kind: "enemy"; id: string; name: string; label: string; fleeLabel: string; fleeTo: string;
  hp: number; attack: number; xp: number; intro: string; winText: string; fleeText: string;
};
export type UseThing = {
  kind: "use"; id: string; label: string; requiresItem: string; setsFlag: string;
  hint: string; text: string;
};
export type Thing = Chest | Pickup | Enemy | UseThing;

export type Place = {
  name: string; description: Segment[]; exits: Exit[]; npcs: string[]; things: Thing[];
};
export type Giver = { quests: string[]; offer: string; remind: string; thanks: string; ending: string };
export type Npc = { name: string; label: string; talk?: Segment[]; giver?: Giver };
export type Quest = {
  title: string; description: string; goalFlag: string; rewardXp: number; claimText: string;
};
export type Item = { name: string; attackBonus: number };
export type Level = { xp: number; attackBonus: number };

export type World = {
  start: string;
  player: { maxHp: number; attack: number };
  levels: Level[];
  items: Record<string, Item>;
  quests: Record<string, Quest>;
  npcs: Record<string, Npc>;
  locations: Record<string, Place>;
};

export type QuestStatus = "active" | "claimed";
export type GameState = {
  location: string;
  hp: number;
  xp: number;
  inventory: string[];
  flags: string[];
  quests: Record<string, QuestStatus>;
};