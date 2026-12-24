// What the contact form can be about. The database also allows "camp", for
// sign-ups made on this site before they moved to the Google form.
export const TOPICS = ["question", "donate", "sponsor", "volunteer"] as const;

export type Topic = (typeof TOPICS)[number];

export function isTopic(value: string | null): value is Topic {
  return (TOPICS as readonly (string | null)[]).includes(value);
}
