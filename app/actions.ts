"use server";

import { createHmac, timingSafeEqual } from "crypto";
import { headers } from "next/headers";
import { z } from "zod";
import { copy, type Lang } from "@/lib/i18n";
import { CAMP_AGES, isTopic, type Topic } from "@/lib/topics";

// Spam protection, invisible to real parents:
// - form_token: server-signed issue time; humans take >3s to fill the form, bots don't
// - website: honeypot field hidden from humans (CSS + off tab-order); bots fill everything
// - per-IP cap: 5 submissions/hour, far above any real family's usage

const MIN_FILL_MS = 3_000;
const TOKEN_MAX_AGE_MS = 12 * 60 * 60 * 1000;
const MAX_PER_HOUR = 5;

// Stable across server instances so tokens verify on any one of them.
const FORM_SECRET =
  process.env.ADMIN_PASSWORD ||
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  "spark-kids-dev-fallback";

function sign(payload: string): string {
  return createHmac("sha256", FORM_SECRET).update(payload).digest("hex");
}

export async function issueFormToken(): Promise<string> {
  const issuedAt = String(Date.now());
  return `${issuedAt}.${sign(issuedAt)}`;
}

function checkToken(raw: string, now: number): "ok" | "too-fast" | "reissue" {
  const dot = raw.lastIndexOf(".");
  if (dot <= 0) return "reissue";
  const issuedAtRaw = raw.slice(0, dot);
  const sig = raw.slice(dot + 1);
  if (sig.length !== 64) return "reissue";
  let ok = false;
  try {
    ok = timingSafeEqual(Buffer.from(sig, "hex"), Buffer.from(sign(issuedAtRaw), "hex"));
  } catch {
    return "reissue";
  }
  if (!ok) return "reissue";
  const age = now - Number(issuedAtRaw);
  if (!Number.isFinite(age) || age > TOKEN_MAX_AGE_MS) return "reissue";
  return age < MIN_FILL_MS ? "too-fast" : "ok";
}

const attempts = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (attempts.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (hits.length >= MAX_PER_HOUR) return true;
  hits.push(now);
  attempts.set(ip, hits);
  if (attempts.size > 1000) {
    for (const [key, times] of attempts) {
      if (times.every((t) => now - t >= 3_600_000)) attempts.delete(key);
    }
  }
  return false;
}

async function clientIp(): Promise<string> {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown"
  );
}

function contactSchema(lang: Lang) {
  const t = copy[lang].form;
  return {
    person: z.object({
      parent_name: z.string().trim().min(1, t.errName).max(100),
      parent_email: z.string().trim().email(t.errEmail).max(200),
      parent_phone: z.string().trim().max(30),
    }),
    camp: z.object({
      camper_name: z.string().trim().min(1, t.errCamperName).max(100),
      camper_age: z.coerce
        .number(t.errAge)
        .int(t.errAge)
        .min(CAMP_AGES.min, t.errAge)
        .max(CAMP_AGES.max, t.errAge),
      notes: z.string().trim().max(1000),
    }),
    message: z.object({
      notes: z.string().trim().min(1, t.errMessage).max(1000),
    }),
  };
}

export type ContactState = {
  error?: string;
  success?: Topic;
  token?: string;
} | null;

export async function submitContact(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const text = (name: string) => {
    const value = formData.get(name);
    return typeof value === "string" ? value : "";
  };
  const lang: Lang = text("lang") === "zh" ? "zh" : "en";
  const topic: Topic = isTopic(text("topic")) ? (text("topic") as Topic) : "camp";
  const t = copy[lang].form;

  // 1. Honeypot: humans never see the field, so anything that fills it is a bot.
  //    Fake success so bots don't adapt; nothing is stored or emailed.
  if (text("website").trim()) {
    return { success: topic };
  }

  // 2. Timing token: instant posts are bots. "reissue" hands back a fresh token
  //    so a human with a stale page is never stuck.
  const verdict = checkToken(text("form_token"), Date.now());
  if (verdict === "too-fast") {
    return { error: t.errTooFast };
  }
  if (verdict === "reissue") {
    return { error: t.errTooFast, token: await issueFormToken() };
  }

  // 3. Validate. Done before the hourly cap so typos don't use up a family's tries.
  const fields = Object.fromEntries(
    ["parent_name", "parent_email", "parent_phone", "camper_name", "camper_age", "notes"].map(
      (name) => [name, text(name)]
    )
  );
  const schema = contactSchema(lang);
  const person = schema.person.safeParse(fields);
  const rest = (topic === "camp" ? schema.camp : schema.message).safeParse(fields);
  if (!person.success || !rest.success) {
    const issue = (person.error ?? rest.error)?.issues[0];
    // zod's own messages (e.g. for max length) are English and technical.
    const known: string[] = [t.errName, t.errEmail, t.errCamperName, t.errAge, t.errMessage];
    return {
      error: issue && known.includes(issue.message) ? issue.message : t.errGeneric,
    };
  }

  // 4. Per-IP hourly cap.
  if (rateLimited(await clientIp())) {
    return { error: t.errLimit };
  }

  const row = {
    ...person.data,
    parent_phone: person.data.parent_phone || null,
    ...rest.data,
    notes: rest.data.notes || null,
    lang,
    // Camp signups rely on the column default, so they work with or without
    // migration 0003. Every other topic needs it.
    ...(topic === "camp" ? {} : { topic }),
  };

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/camp_interest`,
      {
        method: "POST",
        headers: {
          apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(row),
      }
    );
    if (!res.ok) throw new Error(`Supabase REST ${res.status}: ${await res.text()}`);
  } catch (err) {
    console.error("[contact] camp_interest insert failed", err);
    return { error: t.errServer };
  }

  return { success: topic };
}
