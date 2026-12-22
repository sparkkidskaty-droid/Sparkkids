"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type FormEvent,
} from "react";
import { issueFormToken, submitContact, type ContactState } from "@/app/actions";
import type { Copy, Lang } from "@/lib/i18n";
import { isTopic, TOPICS, type Topic } from "@/lib/topics";
import { Ball, buttonPrimary } from "./ui";

const inputClass =
  "mt-1.5 block min-h-12 w-full rounded-control border border-ink/50 bg-white px-3.5 py-2.5 text-lg";

const noSubscription = () => () => {};

/** Reads ?topic= so links like /contact?topic=donate open on the right choice. */
function useTopicFromUrl(): Topic | null {
  const raw = useSyncExternalStore(
    noSubscription,
    () => new URLSearchParams(window.location.search).get("topic"),
    () => null
  );
  return isTopic(raw) ? raw : null;
}

export default function ContactForm({ lang, t }: { lang: Lang; t: Copy["form"] }) {
  const [state, send, pending] = useActionState<ContactState, FormData>(submitContact, null);
  const [picked, setPicked] = useState<Topic | null>(null);
  const fromUrl = useTopicFromUrl();
  const topic = picked ?? fromUrl ?? "camp";
  const isCamp = topic === "camp";

  // Server-signed issue time; bots that post instantly get bounced, humans never notice.
  const token = useRef("");
  useEffect(() => {
    issueFormToken().then(
      (issued) => {
        token.current ||= issued;
      },
      () => {} // The server hands out a new token on submit if this one never arrives.
    );
  }, []);
  useEffect(() => {
    if (state?.token) token.current = state.token;
  }, [state]);

  // Submitting by hand (not <form action>) keeps what people typed when there's an error.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    data.set("lang", lang);
    data.set("form_token", token.current);
    startTransition(() => send(data));
  }

  if (state?.success) {
    const camp = state.success === "camp";
    return (
      <div role="status" className="border-t-4 border-spark pt-6">
        <Ball className="ball-land mb-4 size-10" />
        <h2 className="text-section">{camp ? t.successCampTitle : t.successMessageTitle}</h2>
        <p className="mt-2 text-lede text-ink-soft">
          {camp ? t.successCampBody : t.successMessageBody}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* Honeypot: hidden from humans, irresistible to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset>
        <legend className="font-display text-2xl font-extrabold">{t.topicLabel}</legend>
        <div className="mt-2 grid gap-x-6 sm:grid-cols-2">
          {TOPICS.map((value) => (
            <label
              key={value}
              className="flex min-h-11 cursor-pointer items-center gap-3 text-lg"
            >
              <input
                type="radio"
                name="topic"
                value={value}
                checked={topic === value}
                onChange={() => setPicked(value)}
                className="size-5 flex-none"
              />
              {t.topics[value]}
            </label>
          ))}
        </div>
      </fieldset>

      {isCamp ? <p className="max-w-[60ch] text-lg text-ink-soft">{t.campNote}</p> : null}

      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <Field label={t.yourName} name="parent_name" autoComplete="name" maxLength={100} required />
        <Field
          label={t.yourEmail}
          name="parent_email"
          type="email"
          autoComplete="email"
          maxLength={200}
          required
        />
        {isCamp ? (
          <>
            <Field label={t.camperName} name="camper_name" maxLength={100} required />
            <Field
              label={t.camperAge}
              name="camper_age"
              type="number"
              inputMode="numeric"
              min={3}
              max={18}
              required
            />
          </>
        ) : null}
        <Field
          label={t.phone}
          hint={t.optional}
          name="parent_phone"
          type="tel"
          autoComplete="tel"
          maxLength={30}
        />
      </div>

      <label className="block text-lg font-bold">
        {isCamp ? t.notes : t.message}
        {isCamp ? <span className="font-normal text-ink-soft"> {t.optional}</span> : null}
        <textarea
          name="notes"
          rows={isCamp ? 3 : 5}
          maxLength={1000}
          required={!isCamp}
          className={`${inputClass} font-normal`}
        />
      </label>

      {state?.error ? (
        <p role="alert" className="text-lg font-bold text-error">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className={`${buttonPrimary} w-full disabled:opacity-60 sm:w-auto sm:min-w-64`}
      >
        {pending ? t.sending : isCamp ? t.submitCamp : t.submitMessage}
      </button>
    </form>
  );
}

function Field({
  label,
  hint,
  ...input
}: { label: string; hint?: string } & ComponentProps<"input">) {
  return (
    <label className="block text-lg font-bold">
      {label}
      {hint ? <span className="font-normal text-ink-soft"> {hint}</span> : null}
      <input {...input} className={`${inputClass} font-normal`} />
    </label>
  );
}
