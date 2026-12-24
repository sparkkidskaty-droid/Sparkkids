# Spark Kids

The website for Spark Kids, a nonprofit running low-cost sports and learning
camps in Katy, Texas. English is at `/`, Chinese at `/zh`.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Common edits

- **Announce the next camp:** `nextCamp`, `form.campNote` and the other texts listed in `CLAUDE.md`, in `lib/copy/en.ts` and `lib/copy/zh.ts`.
- **Any other wording:** the same two files.
- **Photos:** `assets/photos/` and `lib/photos.ts`. Remove location data first and check photo releases.

## Supabase setup (contact form and admin)

1. Create a project at [supabase.com](https://supabase.com).
2. Run the files in `supabase/migrations/` in order (SQL Editor or CLI).
3. Copy `.env.local.example` to `.env.local` and fill it in (Project Settings → API).
   `ADMIN_PASSWORD` is the password for `/admin`; pick your own.
4. For email alerts, see `supabase/functions/notify-signup/README.md`.

Without these the form shows an error and `/admin` stays locked. The rest of
the site works.
