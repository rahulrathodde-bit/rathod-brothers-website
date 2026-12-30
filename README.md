# Rathod Brothers website

Corporate website in English, Hindi and Kannada. Built with Next.js 16, React 19 and Tailwind CSS 4. It is a front-end only website: no database, no admin panel and no login. All text and photos are files in this repository.

## Put it online

Import this repository in Vercel and click **Deploy**. No settings, database or storage are needed. Every push to `main` updates the website.

When the domain is connected, set `SITE_URL` to `https://www.rathodbrothers.com` in the Vercel settings and deploy again, so that search results and link previews show it.

The free Vercel Hobby plan is for non-commercial use. A company website needs a paid plan, or other hosting that runs Node.js.

## Run it on your computer

Needs Node.js 22.18 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:3000

## Change text and photos

| What | Where |
| --- | --- |
| Phone, WhatsApp, email, social links, Google codes | `src/content/settings.ts` |
| Header and opening of the home page | `src/i18n/hero.ts`, pictures in `public/hero` |
| Page headings, text sections, offices, leadership, gallery, news | `src/content/pages.ts` |
| Destinations, cities, questions and answers | `src/content/destinations.ts`, `cities.ts` |
| Holiday packages, prices, hotel ideas | `src/content/packages.ts` |
| Travel services | `src/content/services.ts` |
| Courses and facilities | `src/content/courses.ts` |
| Ventures and products | `src/content/enterprises.ts` |
| Visa, passport and event help | `src/content/guides.ts` |
| Pop-up enquiry form (waiting time, pages without it) | `src/components/EnquiryPopup.tsx` |
| Policies | `src/content/legal.ts` |
| Buttons, labels and messages | `src/i18n/` |

Each text is written as `[English, Hindi, Kannada]`. An entry with `draft: true` is not shown.

**Replace a photo:** put a `.jpg`, `.png` or `.webp` with the same name in `public/media` and run `npm run photos`.
**Add a photo:** do the same with a new name, then add its description and credit in `src/content/images.ts`.

## How it works

- **Enquiry forms** check what was typed, then open WhatsApp with the details written as a message. The visitor presses send. The same message can go by email. The website stores nothing.
- **Addresses.** English has no prefix. Hindi and Kannada use `/hi/…` and `/kn/…` with a translated first word. `src/proxy.ts` maps them to the pages.
- **Pages** are built in advance, so they open fast.

## Tests

```sh
npm run typecheck
npm test
SITE_URL=http://localhost:3000 npm run build && npm start   # in one window
npm run test:site                                            # in another, needs Chrome
```

The earlier version with an admin panel and a database is kept in the history: commit `8679b12`.
