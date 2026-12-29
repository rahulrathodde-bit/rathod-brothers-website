# Rathod Brothers website

Corporate website with a content dashboard, in English, Hindi and Kannada. Built with Next.js 16, React 19, Tailwind CSS 4 and PostgreSQL.

- [Handover and launch guide](docs/HANDOVER.md): hosting, domain, email, backups, what still needs the owner
- [Administrator guide](docs/ADMIN_GUIDE.md): using the dashboard

## Run it on your computer

Needs Node.js 22.18 or newer and PostgreSQL 14 or newer.

```sh
npm install
cp .env.example .env        # set SITE_URL=http://localhost:3000, DATABASE_URL and APP_SECRET
npm run db:migrate          # creates the tables
npm run db:seed             # loads the starting text and photos, once
npm run admin:create -- you@example.com "Your Name"   # prints a password
npm run dev
```

Website: http://localhost:3000. Dashboard: http://localhost:3000/admin

## Where things are

| Path | What it holds |
| --- | --- |
| `src/app/(site)/[locale]` | Public pages |
| `src/app/(admin)/admin` | Dashboard |
| `src/app/actions.ts` | Receives every enquiry form |
| `src/cms/schema.ts` | Content types and settings. Dashboard screens are generated from it |
| `src/lib/forms.ts` | Fields and validation of the five forms |
| `src/i18n/routes.ts` | Translated page addresses |
| `src/i18n/ui.ts` | Buttons, labels and messages in three languages |
| `src/components/Logo.tsx` | Badge logo and group name (image files: `public/logo.png`, `logo-192.webp`, `icon.png`, `apple-icon.png`, `favicon.ico`, `og.png`) |
| `db/*.sql` | Database changes, applied in name order |
| `seed/` | Starting content and photos |
| `deploy/` | Server setup, backup and restore |

## How it works

- **Addresses.** English has no prefix. Hindi and Kannada use `/hi/…` and `/kn/…` with a translated first word. `src/proxy.ts` maps them to the pages.
- **Content.** Everything editable is a row in `entries`, with one set of fields per language. An empty translation shows the English text.
- **Caching.** Pages are built on first visit and kept. Saving in the dashboard clears them, so edits show at once. After changing the database directly, recreate the website process.
- **Photos** are stored in the database, so one backup covers everything. Uploads are re-encoded, which removes location data.
- **Enquiries** are saved first and emailed second. A failed email never loses an enquiry.
- **Spam.** Hidden field, minimum time, link count and six enquiries per visitor per hour. Suspicious ones are filed under Spam, not deleted.
- **Sign-in.** scrypt password hashes, 12-hour sessions stored as hashes, limited attempts, two roles.

## Common changes

- **New field on a content type:** add it in `src/cms/schema.ts`, then show it on the page with `entry.text('key')` or `entry.list('key')`.
- **New form field:** add it in `src/lib/forms.ts` and its label in `src/i18n/ui.ts`.
- **Database change:** add `db/002_….sql` and run `npm run db:migrate`.

## Tests

```sh
npm run typecheck
npm test                 # rules: validation, addresses, passwords
npm run build
ADMIN_EMAIL=… ADMIN_PASSWORD=… npm run test:site   # needs Chrome and a running local copy, see the top of the file
```

`test:site` checks every link in all languages, all forms, the dashboard, seven screen widths and WCAG 2.2 AA rules that can be checked automatically. It only runs against localhost because it writes to the database.
