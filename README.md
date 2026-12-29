# Arun Dev K V: portfolio

The portfolio of a senior React Native engineer. Built with Next.js App Router, React, TypeScript, and plain responsive CSS. The homepage stays static. The résumé download runs as a server route on Netlify.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content updates

All professional content is in:

```text
src/data/portfolio.ts
```

The types in `src/types/portfolio.ts` describe the profile, headline facts, work experience, capabilities, field notes and education. Keep outcomes concrete and in step with the résumé in `content/resume/`; leave out anything that can't be published or verified.

## Design system

`src/app/globals.css` starts with the design tokens: colour for the light and dark themes, a fluid type scale, spacing and radii. Components only use those variables, so change a token to change it everywhere. The font is Hanken Grotesk, loaded with `next/font`.

## Update the portrait

The original is `content/images/arun-dev-original.png`. Export a WebP about 1000 px wide to `public/images/arun-dev.webp`. The social preview is `src/app/opengraph-image.png` (1200 × 630).

## Download resume

The public button asks for an email and tells the visitor it is saved. `RESUME_OWNER_EMAIL` can choose a Word or PDF file, and that address is not stored. Any other valid email is saved, then the PDF downloads immediately.

Both files are the uploaded résumé in `content/resume/`. The route replaces only the footer token `{{DOWNLOAD_DATE}}` with the current date in Asia/Kolkata. Do not put those templates in `public/`.

Create a free Supabase project and run [`supabase/migrations/20261031140000_resume_downloads.sql`](supabase/migrations/20261031140000_resume_downloads.sql) in the SQL editor. Then set these variables in Netlify and in `.env.local`:

```text
RESUME_OWNER_EMAIL=arundevkv1@gmail.com
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

The service-role key stays on the server. Row-level security is enabled and no public policies are granted, so the saved emails are visible in the Supabase table only. Until those Supabase variables are set, `npm run dev` appends other people's emails to `.data/resume-downloads.jsonl`. A production deploy without them refuses the public download instead of skipping the save.

## Build and deploy

```bash
npm run typecheck
npm run build
```

Connect the repository to Netlify. The included `netlify.toml` publishes `.next` and uses the Next.js runtime, which serves the static page and the download route. A drag-and-drop of a static `out/` folder cannot run the download.

## Structure

```text
src/
  app/          metadata, page composition, global visual system, résumé route
  components/   server-rendered sections, theme toggle, résumé dialog
  data/         editable portfolio content
  lib/resume/   date stamp, Word and PDF copies, download log
  types/        portfolio content contracts
content/resume/ private résumé templates
content/images/ original portrait
supabase/       saved-email table
```

The page is server-rendered by default. Only the theme toggle and résumé dialog are client components.
