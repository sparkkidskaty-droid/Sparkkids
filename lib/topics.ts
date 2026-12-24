// Kept in step with the check constraint in supabase/migrations/0003.
export const TOPICS = ["camp", "donate", "sponsor", "volunteer", "question"] as const;

/** Ages the camp sign-up takes. `form.errAge` in lib/copy says the same. */
export const CAMP_AGES = { min: 6, max: 12 };

export type Topic = (typeof TOPICS)[number];

export function isTopic(value: string | null): value is Topic {
  return (TOPICS as readonly (string | null)[]).includes(value);
}
