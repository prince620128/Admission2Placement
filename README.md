# Admission2Placement

Admission guidance from Class 10 to MBA: course pages, universities from UGC's list, compare and other tools, online applications, status tracking and a staff area.

Next.js 16, Tailwind CSS 4, Supabase, Cloudflare Workers.

## Run it on your computer

Needs Node.js 22.19 or newer.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. Without Supabase keys it runs in test mode: data stays in `.data/`, and http://localhost:3000/admin opens without a login. Test mode never runs in production.

## Change the business details

Phone, WhatsApp, email, address and registration number are in `src/config/site.ts`. Empty values are hidden on the website.

| To change | Edit |
|---|---|
| Course pages | `src/data/catalog/courses.ts` and `overviews.ts`. Class 10 and 12, BBA, MBA, BTech, MTech and medical also use `src/data/programs.ts` |
| University fees | `src/data/catalog/fees.ts` |
| Fake universities | `src/data/catalog/fake-universities.ts` |
| Questions, checklist, tools menu | `src/data/faqs.ts`, `checklist.ts`, `nav.ts` |
| Route map | `src/data/routes.ts` |
| NIOS and BOSSE facts | `src/data/boards.ts` |
| Verification links | `src/data/verify.ts` |

## How the course data fits together

| Table | File | Joins to |
|---|---|---|
| Categories | `courses.ts` | |
| Courses | `courses.ts` | a category, and UGC programmes by `degree` |
| Universities and their programmes | `universities.json` | courses by `course` |
| Fees | `fees.ts` | a university and a course |

A page such as `/university/<university>/<course>` appears by itself when UGC lists that pair. Search engines are told to index it only after a fee is added.

**Add a fee:** read it on the university's own website, then add a line to `fees.ts` with the link and the date.

**Update the universities each session:** save https://deb.ugc.ac.in/Home/HEI_Prog_List as an `.html` file, then run the import and change `checkedOn` in `universities.ts`.

```bash
node scripts/import-ugc.mjs saved-page.html 2027-28
```

## Set up Supabase

1. Create a project.
2. In SQL Editor, run `supabase/migrations/0001_init.sql` once.
3. In Authentication, turn off public sign-ups, then add each staff member as a user.
4. Edit and run `supabase/add-staff.sql` for each of them.
5. Copy `.env.example` to `.env.local` and fill in the project URL and the **publishable** key. The secret key is not needed.

## Deploy to Cloudflare

1. Copy `.env.example` to `.env.production.local`. Fill in the same Supabase values, and set `NEXT_PUBLIC_SITE_URL` to the public address. This file wins over `.env.local` in a build.
2. Run `npx wrangler login` once.
3. Run `npm run deploy`. Run it again after any change to the settings.

## Checks

```bash
npm run typecheck
```

```bash
npm test
```

The tests run the real database setup on a local Postgres engine and check that visitors cannot read student data.
