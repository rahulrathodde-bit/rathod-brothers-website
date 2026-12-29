/** What can be edited in the dashboard. The admin screens are generated from this file. */
export type Field = {
  key: string;
  label: string;
  kind: 'text' | 'textarea' | 'list' | 'select' | 'url' | 'date';
  /** Shared fields have one value. All others have one value per language. */
  shared?: boolean;
  options?: [value: string, label: string][];
  help?: string;
};
export type ContentType = {
  label: string;
  one: string;
  fields: Field[];
  image?: boolean;
  /** Fixed sets belong to the site structure: their entries can be edited but not added or deleted. */
  fixed?: boolean;
  path?: (slug: string, shared?: Record<string, string>) => string | undefined;
};

const text = (key: string, label: string, help?: string): Field => ({ key, label, kind: 'text', help });
const area = (key: string, label: string, help?: string): Field => ({ key, label, kind: 'textarea', help });
const list = (key: string, label: string): Field => ({ key, label, kind: 'list', help: 'One item per line' });
const pick = (key: string, label: string, options: [string, string][]): Field => ({ key, label, kind: 'select', shared: true, options });
const shared = (key: string, label: string, help?: string): Field => ({ key, label, kind: 'text', shared: true, help });
const kindWords = 'beach adventure luxury culture wildlife honeymoon family';
const name = text('name', 'Name');
const summary = area('summary', 'Short description');
const body = area('body', 'Main text', 'Leave a blank line between paragraphs. Start a line with ## for a heading or - for a list item.');
const seo = [text('seoTitle', 'Search title', 'Shown in Google results. About 60 characters.'), area('seoDescription', 'Search description', 'About 155 characters.')];
const area3: [string, string][] = [['travel', 'Travel'], ['education', 'Education'], ['enterprises', 'Enterprises']];

export const contentTypes: Record<string, ContentType> = {
  page: { label: 'Pages', one: 'page', fixed: true, image: true, fields: [text('name', 'Heading'), summary, ...seo] },
  block: { label: 'Text sections', one: 'section', fixed: true, image: true, fields: [text('name', 'Heading'), body] },
  destination: { label: 'Destinations', one: 'destination', image: true, path: (s, shared) => (shared?.region ? `/businesses/holidays/${s}` : undefined), fields: [name, text('summary', 'Short line under the name'), pick('group', 'Where it appears on the home page', [['hero', 'City card in the opening panel, and in the row of cities'], ['world', 'Row of cities, International tab'], ['india', 'Row of cities, India tab'], ['city', 'Row of cities, International or India by the choice below'], ['theme', 'Kind of holiday, on the travel page'], ['finder', 'Not on the home page, only in the travel section']]),
    list('see', 'Places to see'), pick('region', 'Travel section: India or International', [['world', 'International'], ['india', 'India']]), pick('season', 'Travel section: good months', [['1', 'November to February'], ['2', 'March to June'], ['3', 'July to October']]),
    { key: 'kinds', label: 'Travel section: kinds of trip', kind: 'text', shared: true, help: 'Any of these words with a space between: ' + kindWords }] },
  faq: { label: 'Questions and answers', one: 'question', fields: [text('name', 'Question'), area('body', 'Answer')] },
  guide: {
    label: 'Visa, passport and event help', one: 'item', image: true,
    fields: [name, summary, pick('group', 'Where it appears', [['trip-step', 'Holidays: how it works'], ['visa-type', 'Visas: kinds'], ['visa-help', 'Visas: other help'], ['visa-step', 'Visas: steps'], ['visa-doc', 'Visas: documents'], ['visa-question', 'Visas: questions'], ['passport-type', 'Passports: kinds'], ['passport-step', 'Passports: steps'], ['passport-doc', 'Passports: documents'], ['passport-question', 'Passports: questions'], ['event-service', 'Events: services'], ['event-help', 'Events: extra help'], ['event-type', 'Events: photo cards'], ['event-question', 'Events: questions']])],
  },
  package: {
    label: 'Holiday packages', one: 'package', image: true,
    fields: [name, summary, list('highlights', 'Places in this package'), list('days', 'Plan, one line for each day'), list('includes', 'Also included'), list('excludes', 'Also not included'),
      shared('price', 'Price per person in rupees', 'Numbers only, for example 24999. Empty shows “Price on request”.'), shared('oldPrice', 'Earlier price, shown crossed out', 'Only if you really charged it before. Leave empty otherwise.'),
      pick('badge', 'Label on the photo', [['', 'No label'], ['best', 'Best seller'], ['hot', 'Hot deal'], ['sale', 'Sale'], ['new', 'New'], ['popular', 'Popular'], ['curated', 'Specially planned']]),
      shared('place', 'Destination (web name)', 'For example kashmir or hong-kong'), shared('nights', 'Nights'),
      shared('kinds', 'Kinds of trip', `Any of these words with a space between: ${kindWords}`), pick('stay', 'Kind of stay', [['hotel', 'Hotel'], ['resort', 'Resort'], ['villa', 'Villa'], ['houseboat', 'Houseboat'], ['camp', 'Camp']]),
      shared('features', 'What it includes', 'Any of these words with a space between: stay breakfast dinner meals transfers sightseeing activity boat flights visa')],
  },
  offer: {
    label: 'Travel offers', one: 'offer', image: true,
    fields: [text('name', 'Offer title'), area('summary', 'What the traveller gets'), shared('code', 'Offer code (optional)'), { key: 'until', label: 'Last day of the offer', kind: 'date', shared: true, help: 'The offer disappears after this day' }, shared('place', 'Destination (web name)', 'Empty shows it on every travel page')],
  },
  stay: {
    label: 'Hotel ideas', one: 'hotel idea', image: true,
    fields: [name, summary, list('points', 'Short facts'), shared('place', 'Destination (web name)', 'For example goa'), pick('region', 'India or International', [['india', 'India'], ['world', 'International']]),
      pick('style', 'Kind of hotel', [['city', 'City hotel'], ['beach', 'Beach resort'], ['resort', 'Resort'], ['heritage', 'Palace or heritage'], ['camp', 'Safari or desert camp'], ['houseboat', 'Houseboat']]),
      pick('board', 'Meals', [['breakfast', 'Breakfast'], ['all', 'All meals'], ['room', 'Room only']]), shared('price', 'Price per night in rupees', 'Numbers only. Empty shows “Price on request”.')],
  },
  service: {
    label: 'Travel services', one: 'service', image: true, path: (s) => `/travel/${s}`,
    fields: [name, summary, body, list('helps', 'How we help'), ...seo,
      pick('group', 'Group', [['air', 'Flights'], ['holidays', 'Holidays and stays'], ['business', 'Business and groups'], ['documents', 'Travel documents'], ['ground', 'By road and rail']]),
      pick('category', 'Category preselected on the form', ['air', 'holiday', 'hotel', 'corporate', 'visa', 'passport', 'bus', 'train', 'car', 'destination', 'insurance'].map((v) => [v, v]))],
  },
  course: {
    label: 'Courses', one: 'course', image: true, path: (s) => `/education/${s}`,
    fields: [name, summary, area('body', 'Overview'), area('eligibility', 'Eligibility'), text('duration', 'Duration'), list('curriculum', 'Curriculum'), list('outcomes', 'Learning outcomes'), list('careers', 'Career opportunities'), ...seo,
      pick('group', 'Group', [['diploma', 'Diploma programmes'], ['certificate', 'Specialist courses']])],
  },
  facility: { label: 'Institute facilities', one: 'facility', image: true, fields: [name, summary] },
  venture: {
    label: 'Enterprise ventures', one: 'venture', image: true, path: (s) => `/enterprises/${s}`,
    fields: [name, summary, body, list('points', 'What we do'), ...seo, pick('form', 'Enquiry form on the page', [['partnership', 'Business partnership'], ['distribution', 'Product and distribution']])],
  },
  product: { label: 'Products', one: 'product', image: true, fields: [name, summary, { key: 'group', label: 'Venture page (web name)', kind: 'text', shared: true, help: 'For example agricultural-products or amul-distribution-retail' }] },
  leader: {
    label: 'Leadership', one: 'profile', image: true,
    fields: [text('name', 'Name', 'Leave empty to show “To be announced”'), text('designation', 'Designation'), area('body', 'Biography'), list('responsibilities', 'Responsibilities'), list('achievements', 'Professional achievements'), pick('group', 'Shown under', [['group', 'Group leadership'], ['division', 'Division leadership'], ['team', 'Our team']])],
  },
  news: { label: 'News', one: 'announcement', image: true, path: (s) => `/news/${s}`, fields: [text('name', 'Headline'), summary, body, { key: 'date', label: 'Date', kind: 'date', shared: true }, ...seo] },
  gallery: { label: 'Gallery photos', one: 'photo', image: true, fields: [text('name', 'Caption'), pick('group', 'Section', area3)] },
  video: { label: 'Videos', one: 'video', image: true, fields: [text('name', 'Title'), { key: 'url', label: 'YouTube link', kind: 'url', shared: true }, pick('group', 'Section', area3)] },
  office: {
    label: 'Offices', one: 'office',
    fields: [name, area('body', 'Address'), ...([['mapQuery', 'Map search text'], ['mapLink', 'Google Maps link for directions (optional)'], ['locality', 'City'], ['region', 'State'], ['postalCode', 'PIN code']] as const).map(([key, label]): Field => ({ key, label, kind: 'text', shared: true }))],
  },
  legal: { label: 'Policies', one: 'policy', fixed: true, path: (s) => `/legal/${s}`, fields: [name, summary, body] },
};

export const settingFields: { key: string; label: string; help?: string }[] = [
  { key: 'phone', label: 'Business phone', help: 'With country code, for example +91 98673 39454' },
  { key: 'whatsapp', label: 'WhatsApp number', help: 'With country code' },
  { key: 'email', label: 'Public email address' },
  { key: 'mail_general', label: 'General enquiries go to', help: 'Separate several addresses with commas' },
  { key: 'mail_travel', label: 'Travel, visa, passport and event enquiries go to' },
  { key: 'mail_admission', label: 'Admission enquiries go to' },
  { key: 'mail_partnership', label: 'Partnership enquiries go to' },
  { key: 'mail_distribution', label: 'Distribution enquiries go to' },
  { key: 'facebook', label: 'Facebook page link' },
  { key: 'instagram', label: 'Instagram link' },
  { key: 'linkedin', label: 'LinkedIn link' },
  { key: 'youtube', label: 'YouTube channel link' },
  { key: 'ga_id', label: 'Google Analytics measurement ID', help: 'Starts with G-. Visitors are asked before it loads.' },
  { key: 'gsc_token', label: 'Google Search Console verification code', help: 'Only the content value of the HTML tag' },
];
