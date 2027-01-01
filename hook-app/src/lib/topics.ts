/** `id` is also the folder name inside /transcripts. */
export const TOPICS = [
  { id: "money", label: "Money & Business" },
  { id: "fitness", label: "Health & Fitness" },
  { id: "mindset", label: "Mindset & Productivity" },
  { id: "relationships", label: "Relationships" },
  { id: "faith", label: "Faith & Spirituality" },
  { id: "tech", label: "Tech & AI" },
  { id: "food", label: "Food & Cooking" },
  { id: "other", label: "Something else" },
] as const;

export const STYLES = [
  {
    id: "curiosity",
    label: "Curiosity Gap",
    brief: "Open a specific question the viewer can only close by watching. Hint at the answer, never give it away.",
  },
  {
    id: "contrarian",
    label: "Contrarian / Hot Take",
    brief: "Attack a belief the target viewer holds, with a claim the creator can defend. Bold, not rage bait.",
  },
  {
    id: "storytelling",
    label: "Storytelling",
    brief: "Drop into the most tense moment of a story, mid-action, with one concrete detail. No setup.",
  },
  {
    id: "deadpan",
    label: "Dark / Deadpan Humor",
    brief: "Say something absurd or bleak in a flat, matter-of-fact voice. The joke is the understatement. Never punch down.",
  },
  {
    id: "educational",
    label: "Educational",
    brief: "Promise one specific, useful outcome or name one costly mistake. Plain words, no lecture tone.",
  },
] as const;

export type TopicId = (typeof TOPICS)[number]["id"];
export type StyleId = (typeof STYLES)[number]["id"];
