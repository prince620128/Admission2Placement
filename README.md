# Admission2Placement

Admission guidance from Class 10 to MBA: a route finder, course pages, online applications, status tracking and a staff area.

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
| Course pages | `src/data/programs.ts` |
| Route map | `src/data/routes.ts` |
| NIOS and BOSSE facts | `src/data/boards.ts` |
| Verification links | `src/data/verify.ts` |

## Set up Supabase

1. Create a project.
2. In SQL Editor, run `supabase/migrations/0001_init.sql` once.
3. In Authentication, turn off public sign-ups, then add each staff member as a user.
4. Edit and run `supabase/add-staff.sql` for each of them.
5. Copy `.env.example` to `.env.local` and fill in the project URL and the **publishable** key. The secret key is not needed.

## Deploy to Cloudflare

1. Set `NEXT_PUBLIC_SITE_URL` in `.env.production` to the public address.
2. Run `npm run deploy`.
3. In the Worker's settings, add `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` as variables.

## Checks

```bash
npm run typecheck
```

```bash
npm test
```

The tests run the real database setup on a local Postgres engine and check that visitors cannot read student data.
