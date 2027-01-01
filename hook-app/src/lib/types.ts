export type Hook = { text: string; pattern: string; score: number; why: string };

export type HooksResponse = { hooks: Hook[]; remaining: number };
export type HooksError = { error: "limit" | "invalid" | "setup" | "failed"; message: string };
