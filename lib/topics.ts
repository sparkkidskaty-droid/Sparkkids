// Kept in step with the check constraint in supabase/migrations/0003.
export const TOPICS = ["camp", "donate", "sponsor", "volunteer", "question"] as const;

export type Topic = (typeof TOPICS)[number];

export function isTopic(value: string | null): value is Topic {
  return (TOPICS as readonly (string | null)[]).includes(value);
}
