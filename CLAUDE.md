# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

Spark Kids (sparkkids.org) is the English and Chinese site of a Katy, Texas nonprofit that runs low-cost sports and learning camps. Next.js App Router, Tailwind 4, Supabase, hosted on Vercel.

This repo is public. Keep names, contacts and photo-release answers of families out of it.

## Commands

```bash
npm run dev
npm run build
npm run lint
npx tsc --noEmit
```

There is no test suite. Check changes in a browser at phone (390px) and desktop widths, in both languages.

`npx -y impeccable@4.13.20 detect http://localhost:3000/` flags AI-looking design. Point it at a running page; on source files it finds very little.

## Architecture

**Two languages, all static.** There is no root `app/layout.tsx`. `app/(en)`, `app/(zh)/zh` and `app/admin` each have their own root layout, so `<html lang>` is right without reading a cookie. Reading cookies or headers in a public page would make it render on every visit again. Route files are thin: they pass `lang` to a shared page in `views/`. A new page needs a view, a route file in each language, an entry in `PATHS` (`lib/i18n.ts`), and copy in both files.

**Words live in `lib/copy/`.** `en.ts` defines the `Copy` type and `zh.ts` must match it, so a missing translation fails the type check. `nextCamp` in each file is the orange strip on Home and Programs: edit it when a camp is announced, along with `contact.campTitle`, `contact.campNote`, `about.closing`, `programs.intro`, `programs.winterFacts` and the camp email in `notify-signup` (redeploy it). `team.bios` holds the bios.

**Contact form.** `components/ContactForm.tsx` → `submitContact` in `app/actions.ts` → Supabase REST insert into `camp_interest` → database webhook → `supabase/functions/notify-signup` (emails through Resend, optional Google Sheet). `lib/topics.ts` lists the topics, and `?topic=donate` preselects one. **Camp sign-up is a Google form** (`lib/signup.ts`, opened in a new tab by `SignupLink`), so there is one list. The site no longer takes camp sign-ups; the `camp` rows, their email and the admin columns stay for old ones. The link is also in `notify-signup`. sparkkids.org cannot receive email, so replies go to `NOTIFY_EMAIL`. Adding a topic means changing `lib/topics.ts`, the check in the database, the copy, the admin table and the edge function.

**Admin.** `/admin` is protected by `ADMIN_PASSWORD` and refuses everyone when that is unset. It reads rows with the service role key.

**Migrations and the edge function are not deployed by Vercel.** Run and deploy them in Supabase by hand. Migrations 0001 to 0003 and the current `notify-signup` were live as of 2026-12-22. The project is on the free plan, which pauses after about a week without use; while paused, every form submission fails. If the form breaks, check that first.

## Design

- Goal: does not look AI-made. No card grids, pills, small labels above headings, gradients or filler text. Photos of real camps lead.
- It must also not look like NextVox, the owner's other site. An earlier version was rejected for that. Do not bring back: hand-drawn underline, four-point star, text-left/photo-right hero, filled and outline button pair, pale blue sections, navy footer with a tagline, scrolling strip.
- The idea is a real tennis court: green surround (header, page titles, footer), blue court, thick white painted lines, uppercase jersey page titles, camp-shirt orange for buttons.
- Signature piece: the camp morning drawn as a court with a net (`CampMorning`).
- Soft, not boxy (owner's request): sections are rounded panels (`PANEL`) with a gap around them, photos and buttons are rounded, and there are no heavy rules. Only the h1 is uppercase.
- Motion on every page, slow and noticeable, always the same tennis ball. Home: a big ball bounces off the court line and becomes the headline's full stop. Other pages: a big ball drops in beside the title (`PageHeading`). `.rise` eases blocks up on scroll and the net stretches across. CSS only, transform and opacity only, off under reduced motion. The owner disliked many small ball animations.
- Colors, type sizes and corners are only the tokens in `app/globals.css`; Tailwind's default colors and radii are switched off.
- Text on orange is navy. White on orange fails contrast.
- Chinese headings only break at punctuation. Put a `\u200b` in the copy where another break is wanted.

## Photos

Photos sit in `assets/photos/`, are registered in `lib/photos.ts`, and need alt text in both languages. Before adding one: remove its metadata (phone photos carry GPS), resize to 1920px or less, and check that every child shown has a photo release. Not all families gave one. Co-founder portraits go in `portraits` (square, head and shoulders) and show beside the bio.

## Facts and decisions

- Say "a registered nonprofit organization". 501(c)(3) status is not confirmed, so do not claim it or say gifts are tax-deductible.
- Coaches can be minors: first names only, no last name, grade, school or family ties. The owner gets the person's and a parent's OK before sending a team portrait, so don't ask again (2026-12-23).
- Five co-founders. Lincy and Lydia (art teachers, one shared entry) and Ryan (assistant teacher) are not co-founders.
- Donations are arranged by message. There is no payment link yet.
- Winter camp (confirmed): December 29 to 31, 2026, 9:00 AM to noon. Ages 8 to 12. $60 for all three days or $20 for one. Tennis and 9:00 drop-off at Beckendorff Junior High, 8200 S Fry Rd, Katy, TX 77494 (say "We'll email you if this changes"; do not say the courts are booked). Classes and noon pickup at Enrichminds, 26717 Westheimer Parkway, Suite 403, Katy, TX 77494. Plan: 9:00 to 10:00 tennis, 10:15 to 11:00 a class picked for each day, 11:00 to noon a group activity. The classes are Chinese, math, science and art, listed on Programs.
- Not final for winter camp, so not on the site: daily activities and how kids get from tennis to class.
- Two camps have run. Only publish camp dates, prices or places the owner has confirmed; planning documents are brainstorming.

## Still open

- After winter camp ends on 2026-12-31, change those texts back to "being planned" and stop the sign-up buttons from opening the winter form.
- Stop Supabase from pausing: a paid plan or a small daily check.
- Details for the next camp, a team photo.
- Old photos with GPS data remain in git history from before the redesign.
- WeChat group QR codes can expire: replace `assets/wechat-qr.png` when that happens.
