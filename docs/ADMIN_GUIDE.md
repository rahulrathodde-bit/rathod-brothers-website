# Administrator guide

For the people who answer enquiries and keep the website up to date. No technical knowledge is needed.

## Sign in

1. Open `https://www.rathodbrothers.com/admin`.
2. Enter your email and password. You stay signed in for 12 hours.
3. On your first visit, open **My password** and choose your own, at least 12 characters long.

If you forget your password, an administrator removes your account and adds you again.

## Answer enquiries

New enquiries are counted beside **Enquiries** in the menu.

1. Open an enquiry by its reference, for example RB-1001.
2. Use **Call**, **WhatsApp** or **Email** to reply.
3. Set the status to **In progress** or **Closed**, add a note for the team and save.

- **Download for Excel** gives a file of all enquiries except spam.
- Look in **Spam** once a week. Choose the status Spam and press Show. If one is genuine, change its status to New.
- When a customer asks for their details to be removed, an administrator can delete the enquiry.

## Change text or photos

1. Choose the kind of content in the menu, for example **Courses**.
2. Open the item and edit the English, Hindi and Kannada boxes. An empty Hindi or Kannada box shows the English text on the website.
3. Press **Save**. The website changes at once.

**Draft** hides an item. **Published** shows it. Use Draft when you are not sure.

In the main text, leave a blank line between paragraphs. Start a line with `## ` for a heading, or `- ` for a list item.

| To do this | Go to |
| --- | --- |
| Name the four remaining courses | Courses, Course 9 to Course 12. Fill in, then set to Published |
| Add course duration, eligibility or curriculum | Courses. Each part appears on the page once it is filled in |
| Add or change a person's name, portrait and biography | Leadership. "Shown under" chooses group leadership, division leadership or our team |
| Post news | News, Add announcement |
| Add your own photos to the gallery | Gallery photos, Add photo |
| Add a YouTube video | Videos, Add video. Paste the full link |
| Change homepage or About text | Text sections |
| Change a page heading or its Google description | Pages |
| Change the row of cities on the home page | Destinations. "Where it appears" chooses the opening panel or the row of cities; the region chooses the International or India tab |
| Change the large Bali and Thailand panels on the home page | Text sections, "Slow days, Bali evenings", "Bali honeymoon" and "Thailand". In a heading, the words after the sign \| are shown in gold |
| Change the home page cards for Europe, India and the attractions | They take their name, photo and nights from Destinations and Holiday packages. Which places are shown is set in the code, in `src/app/(site)/[locale]/page.tsx`. A hidden place drops out |
| Change the kinds of holiday on the Travel Management page | Destinations, with "Kind of holiday" chosen |
| Add your price to a holiday package | Holiday packages, open the package, Price per person in rupees. Until then the website shows "Price on request". Fill in the earlier price too if you want it crossed out. The budget filter and the sorting by price appear once prices exist |
| Change, add or hide a holiday package | Holiday packages. The sample plans came with the website: check each one against what you really sell, and set those you do not offer to Draft |
| Show an offer with a code and a last day | Offers, Add offer. It appears on the travel pages and disappears by itself after its last day |
| Change the destinations on Our Businesses | Destinations. A place with "India" or "International" chosen as its region has its own page with its packages |
| Change the hotel ideas or add a rate | Hotel ideas |
| Change the visa, passport and event help on Our Businesses | Visa, passport and event help. "Where it appears" chooses the tab and the part |
| Change the questions and answers on the Travel Management page | Questions and answers |
| Change the name, text or photo of one of the four divisions | Text sections, the entries that start with "division-". They appear on the home, About Us and Our Businesses pages, in the menu and in the footer |
| Change the words "Explore the World" | Text sections, "Explore the World" |
| Change an office address | Offices. Also update the map search text, and the Google Maps link if there is one (it opens when visitors press Get directions) |
| Change a policy | Policies. Have changes reviewed first |

## Photos

- Use JPG, PNG or WebP up to 10 MB. Landscape photos of at least 1600 pixels wide look best.
- Describe each photo in one sentence. People who cannot see it, and Google, rely on this.
- Only upload photos you own or have permission to use. For photos of students or staff, get their consent.
- Photos marked **Stock photo** came with the website. Replace them with your own over time.

## Settings (administrators)

Phone, WhatsApp number, public email, the address each form is sent to, social media links, Google Analytics and Google Search Console.

If the overview says that no email was sent, enquiries are still safe in the dashboard. Open Settings to see whether outgoing email is set up, and tell your developer.

## Users (administrators)

- **Editor**: answers enquiries and edits content.
- **Administrator**: also changes settings, manages users and deletes enquiries.

Give each person their own account. Remove it when they leave. **Activity** shows who changed what.

## Please do not publish

- Claims that cannot be proved: numbers of customers, awards, placement rates, accreditations.
- "Authorised Amul dealer" or similar, until the official document is in hand.
- Course fees, durations or job promises that the institute has not confirmed.
- Passport, Aadhaar or card details, in any field.

## Half-hour training plan

1. Sign in and change the password.
2. Send a test enquiry from the website, find it, reply on WhatsApp and close it.
3. Edit a course in all three languages and look at the result.
4. Add an announcement as a draft, publish it, then delete it.
5. Upload a photo and add it to the gallery.
6. Add an editor, then look at Activity.

The opening scene with the landmarks and aircraft is part of the design, in `public/hero`. A developer changes it; it is not in the dashboard.
