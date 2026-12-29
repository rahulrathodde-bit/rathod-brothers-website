# Handover and launch guide

## Before launch: needed from the owner

- [ ] Hosting account and access to the DNS of rathodbrothers.com
- [ ] A mailbox for sending notifications, with its SMTP server name, user and password
- [x] Logo. The site uses the badge supplied by the owner. The site does not claim trademark registration. A larger original file would print and zoom more sharply
- [ ] Division and CSR head names (five draft profiles are waiting in the dashboard, not shown on the website)
- [ ] Consent of every person shown in portraits and team photos, and the right to use each photo taken from the content PDF
- [ ] Trade Wings franchise document, and the opening date of the institute. The site calls it "planned" and the courses "proposed" until then
- [ ] Four remaining course titles, and duration, eligibility, curriculum and outcomes for all courses
- [ ] Own photographs of the offices and products
- [ ] Amul authorisation document, before any wording about authorised status
- [ ] Legal review of the five policies: privacy, terms, disclaimer, refunds, cookies
- [ ] Hindi and Kannada read through by fluent speakers
- [ ] Phone, addresses and map positions checked

## Option A: one server (recommended)

A small VPS with 2 GB of memory, for example from Hostinger, running Ubuntu with Docker. This gives you the website, database, HTTPS and daily backups together.

1. Point the domain at the server. Add `A` records for `@` and `www` with the server's IP address. **Leave the existing MX and TXT records as they are, or company email will stop working.**
2. Open ports 80 and 443. Copy the source code to the server.
3. Fill in the settings:
   ```sh
   cp deploy/.env.example deploy/.env
   nano deploy/.env
   ```
4. Start it. The first start creates the database and loads the content.
   ```sh
   docker compose -f deploy/docker-compose.yml up -d --build
   ```
5. Create the first administrator. The password is shown once.
   ```sh
   docker compose -f deploy/docker-compose.yml exec web node scripts/create-admin.ts you@example.com "Your Name"
   ```

**SSL.** Caddy obtains and renews the certificate by itself once the domain points at the server.

> The Docker files have not been run yet, because Docker was not available where the site was built. The steps inside them (build, database setup, first content load, start, backup and restore) were each run and passed. Allow time for a trial run before moving the domain.

## Option B: Vercel with a hosted database

Use a paid Vercel plan: the free Hobby plan is for non-commercial use. Create a PostgreSQL database with any provider, import the source from a Git repository, and set the variables listed in `.env.example`. The build sets up the database and loads the starting content by itself. For the first dashboard login, add `ADMIN_EMAIL` and `ADMIN_PASSWORD` (12 characters or more) in the Vercel settings and deploy again; delete both afterwards. Vercel provides SSL. Two limits: photo uploads must be under 4.5 MB, and backups must be set up with the database provider.

## Email

Enter the SMTP details in `deploy/.env`, then run the start command again. Send one test enquiry with each form. To keep messages out of spam, the domain needs the SPF and DKIM records that your email provider gives you.

## Google

1. **Search Console:** add the property, choose "HTML tag", and paste only the code into Settings in the dashboard. Verify, then submit `https://www.rathodbrothers.com/sitemap.xml`.
2. **Analytics:** paste the ID that starts with `G-` into Settings. Visitors are then asked for consent before it loads.

Indexing can take days or weeks. No one can promise a ranking.

## Backup and recovery

- Option A saves everything daily to `backups/`: text, photos, enquiries and users. Files are kept for 30 days.
- Copy that folder to another place every week. A backup on the same server does not help if the server is lost. The files hold customer details, so keep them private.
- Extra backup at any time:
  ```sh
  docker compose -f deploy/docker-compose.yml exec backup sh /backup.sh
  ```
- To restore. This replaces everything now in the database:
  ```sh
  docker compose -f deploy/docker-compose.yml run --rm --entrypoint sh -v "$PWD/deploy/restore.sh:/restore.sh:ro" backup /restore.sh /backups/rathod-DATE.dump
  docker compose -f deploy/docker-compose.yml up -d --force-recreate web
  ```
- Practise a restore every three months.

## Updates

Back up, copy the new source over the old and run the start command again. Update the packages about once a month with `npm update`, then run the tests in the README.

## After launch: check these

- [ ] `https://www.rathodbrothers.com` opens with a padlock, and the address without www goes to it
- [ ] Company email still works
- [ ] All five forms arrive in the dashboard and by email, from a phone and a computer
- [ ] WhatsApp opens the right number
- [ ] Both maps and directions show the right places
- [ ] A backup file exists the next day
- [ ] An uptime monitor watches the home page

## Checked before handover

Every internal link in three languages, all five forms (mistakes, saving, email, spam, limits, without JavaScript), dashboard functions and roles, seven screen widths from 320 to 1920 pixels, automatic accessibility rules, and backup and restore. Tests ran in Chrome. Check Safari and Firefox once the site is on a test address. Google Maps and external links could not be opened from the build environment.

## How the site behaves by design

- Travel is by enquiry. No tickets are issued and no payments are taken.
- Forms do not ask for identity documents or card details.
- Stock photographs are licensed from Unsplash and credited on the Image credits page. The others were supplied by the owner.
