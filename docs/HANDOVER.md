# Launch guide

## Needed from the owner

- [ ] Access to the DNS of rathodbrothers.com
- [ ] Division and CSR head names (five draft profiles in `src/content/pages.ts` are not shown)
- [ ] Consent of every person shown in portraits and team photos, and the right to use each photo taken from the content PDF
- [ ] Trade Wings franchise document, and the opening date of the institute. The site calls it "planned" and the courses "proposed" until then
- [ ] Four remaining course titles, and duration, eligibility, curriculum and outcomes for all courses
- [ ] Own photographs of the offices and products
- [ ] Amul authorisation document, before any wording about authorised status
- [ ] Legal review of the five policies: privacy, terms, disclaimer, refunds, cookies
- [ ] Hindi and Kannada read through by fluent speakers
- [ ] Phone, addresses and map positions checked

## Connect the domain

1. In the Vercel project, open **Settings, Domains** and add `www.rathodbrothers.com` and `rathodbrothers.com`. Vercel shows the DNS records to add.
2. **Leave the existing MX and TXT records as they are, or company email will stop working.**
3. Set `SITE_URL` to `https://www.rathodbrothers.com` under **Settings, Environment Variables** and deploy again.

## Google

1. **Search Console:** add the property, choose "HTML tag", and put only the code in `gsc_token` in `src/content/settings.ts`. After it is online, verify and submit `https://www.rathodbrothers.com/sitemap.xml`.
2. **Analytics:** put the ID that starts with `G-` in `ga_id` in the same file. Visitors are asked for consent before it loads.

Indexing can take days or weeks. No one can promise a ranking.

## After launch: check these

- [ ] The address opens with a padlock, with and without www
- [ ] Company email still works
- [ ] Every form opens WhatsApp with the details, from a phone and a computer
- [ ] Both maps and directions show the right places

## How the site behaves by design

- Enquiries arrive as WhatsApp messages, or by email if the visitor chooses that. The website keeps no copy, so an enquiry the visitor does not send cannot be recovered.
- Travel is by enquiry. No tickets are issued and no payments are taken.
- Forms do not ask for identity documents or card details.
- Stock photographs are licensed from Unsplash and credited on the Image credits page. The others were supplied by the owner.
