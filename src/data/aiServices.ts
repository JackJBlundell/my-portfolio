// AI Services: custom AI automation for businesses. Paid consultations are requested through the main
// contact form (see AI_CONSULTATION_CONTACT_PATH), which sends them through backend/contact-form.

export const AI_SERVICES_PATH = '/ai-services';
// Local landing page for "AI consultant Cardiff / South Wales" searches, where we visit on site
export const AI_CARDIFF_PATH = '/ai-consultant-cardiff';

// Where on-site consultations are offered; listed on the Cardiff page and in its structured data
export const AI_VISIT_TOWNS = [
  'Cardiff',
  'Newport',
  'Swansea',
  'Caerphilly',
  'Bridgend',
  'Pontypridd',
  'Barry',
  'Penarth',
  'Cwmbran',
];

// AI we have shipped in real products, shown as proof on the AI pages (slugs from projects.json)
export const AI_PROJECTS = [
  {
    slug: 'safentia',
    label: 'AI report drafting',
    text: 'Fire risk assessors record their findings and the platform drafts the written narrative with OpenAI, ready to edit. Built for Firerite in Caerphilly.',
  },
  {
    slug: '4kmatch',
    label: 'AI image generation',
    text: 'Phone photos become 4K football player cards and matchday graphics, generated with Google Gemini and checked with Google Cloud Vision.',
  },
  {
    slug: 'betblock',
    label: 'AI support chatbot',
    text: 'A gambling recovery app with an AI-powered support chatbot alongside progress tracking and financial awareness tools.',
  },
  {
    slug: 'alzheimers-smart-speaker',
    label: 'Voice AI',
    text: 'A smart speaker prototype that holds check-in conversations, gives reminders and raises SOS alerts for people living with dementia.',
  },
];

// Our estimate of what basic automation saves a typical small business, from doing it in our own
// business. Keep the wording an estimate. Every figure on the page is worked out from these numbers.
export const HOURLY_COST = 25; // £ per hour of staff time, including employer costs
export const WORKING_WEEKS = 52;

export const SAVING_BREAKDOWN = [
  { task: 'Email and inbox admin', hoursPerWeek: 6 },
  { task: 'Data entry between systems', hoursPerWeek: 5 },
  { task: 'Quotes, invoices and chasing payments', hoursPerWeek: 4 },
  { task: 'Scheduling and follow-ups', hoursPerWeek: 3 },
  { task: 'Weekly reporting', hoursPerWeek: 2 },
].map((item) => ({ ...item, perYear: item.hoursPerWeek * HOURLY_COST * WORKING_WEEKS }));

export const HOURS_SAVED_PER_WEEK = SAVING_BREAKDOWN.reduce((sum, item) => sum + item.hoursPerWeek, 0);
export const HOURS_SAVED_PER_YEAR = HOURS_SAVED_PER_WEEK * WORKING_WEEKS;
export const ANNUAL_SAVING = HOURS_SAVED_PER_YEAR * HOURLY_COST;

export const formatPounds = (amount: number): string => `£${amount.toLocaleString('en-GB')}`;

// "£26,000"
export const AI_SAVING_LABEL = formatPounds(ANNUAL_SAVING);

export const AI_TAGLINE =
  'Custom AI built around how your business actually works, taking the repetitive tasks off your team so they can get on with the work that matters.';

// The paid consultation: we visit the business (or meet online) and document every option for saving
// money with AI. Paid upfront by invoice before the session.
export const AI_CONSULTATION_AMOUNT = '£299.99';
export const AI_CONSULTATION_PRICE = `${AI_CONSULTATION_AMOUNT} + VAT`;
export const AI_CONSULTATION_AREA = 'South Wales';

export const AI_CONSULTATION_FORMATS = [
  `On-site visit (${AI_CONSULTATION_AREA} only)`,
  'Virtual session',
];

// How booking and payment work, in order
export const AI_CONSULTATION_PAYMENT_NOTE = `Payment is taken upfront. When you request a consultation we send you an invoice for ${AI_CONSULTATION_PRICE}, and your session goes ahead once it is paid.`;

export const AI_CONSULTATION_INCLUDES = [
  `An on-site visit anywhere in ${AI_CONSULTATION_AREA}, or a virtual session if you are further afield or prefer it`,
  'A review of the tasks, tools and processes taking up your team’s time',
  'Full written documentation of every option to save money with automation and AI',
  'Estimated savings for each option, so you can see where the money is',
  'A clear plan for implementing AI in your business, whoever you choose to build it',
];

export interface AiCapability {
  title: string;
  text: string;
  examples: string[];
}

export const AI_CAPABILITIES: AiCapability[] = [
  {
    title: 'Documents & Email',
    text: 'AI that reads what lands in your inbox and files, pulls out what matters and puts it where it belongs.',
    examples: [
      'Invoices, receipts and purchase orders read and entered automatically',
      'Inbox triage that sorts, tags and drafts replies',
      'Forms and PDFs turned into clean, structured data',
    ],
  },
  {
    title: 'AI Assistants',
    text: 'Assistants trained on your own documents, processes and products, for your staff or your customers.',
    examples: [
      'Internal helpdesk that answers from your policies and manuals',
      'Customer-facing chat that knows your products and prices',
      'Handover to a person whenever the AI is unsure',
    ],
  },
  {
    title: 'Admin & Operations',
    text: 'The quoting, booking and chasing that eats into every week, handled in the background.',
    examples: [
      'Quotes and proposals drafted from an enquiry',
      'Scheduling, reminders and follow-ups sent automatically',
      'Chasing unpaid invoices and missing paperwork',
    ],
  },
  {
    title: 'Data Entry & Syncing',
    text: 'No more copying the same details between systems. Your tools talk to each other, with AI filling the gaps.',
    examples: [
      'CRM, accounts and spreadsheets kept in sync',
      'Messy data cleaned, matched and de-duplicated',
      'Connections to the software you already use',
    ],
  },
  {
    title: 'Reporting & Insight',
    text: 'Plain-English summaries of what is happening in your business, delivered without anyone building a report.',
    examples: [
      'Weekly performance summaries sent to your inbox',
      'Alerts when something looks out of the ordinary',
      'Ask questions of your data in everyday language',
    ],
  },
  {
    title: 'Voice & Phone',
    text: 'Calls answered, messages taken and bookings made, even when nobody is free to pick up.',
    examples: [
      'AI receptionist for out-of-hours and busy periods',
      'Call summaries and actions logged automatically',
      'Appointment booking over the phone',
    ],
  },
];

export const AI_PROCESS = [
  {
    title: 'Request your consultation',
    text: 'Pick a day and whether you would like us to visit or meet online. We follow up on that day.',
  },
  {
    title: 'Pay your invoice',
    text: `We send you an invoice for ${AI_CONSULTATION_PRICE} when you request. Payment is upfront: your session goes ahead once it is paid.`,
  },
  {
    title: 'We come in, or meet online',
    text: `We visit businesses anywhere in ${AI_CONSULTATION_AREA}, or run a virtual session. We spend time with your team, see how the business really runs and find where time and money are being lost.`,
  },
  {
    title: 'Your options, documented',
    text: 'You get full written documentation of every option to save money and implement AI, with the savings we expect from each.',
  },
  {
    title: 'Build, rollout and support',
    text: 'If you want us to build it, we quote separately, build around your existing tools, train your team and keep tuning it as your business changes.',
  },
];

export const AI_FAQS = [
  {
    question: 'What happens in the consultation?',
    answer: `We send your invoice when you request, and follow up on the day you choose to arrange your session. Once the invoice is paid, we visit your business (anywhere in ${AI_CONSULTATION_AREA}) or meet you in a virtual session, spend time with your team and look at the tasks, tools and processes taking up their time. Afterwards you get full written documentation of every option to save money with automation and AI, with the savings we expect from each and a plan for implementing it.`,
  },
  {
    question: 'Is the documentation ours to keep?',
    answer:
      'Yes. It is yours to keep and act on, whether you ask us to build it, do it in-house or work with someone else.',
  },
  {
    question: 'How much does the consultation cost?',
    answer: `The consultation is ${AI_CONSULTATION_PRICE}. That covers the session, on-site or virtual, and full written documentation of your options to save money and implement AI. If you then want us to build any of it, we quote for that separately, so you can weigh the cost against the savings in the documentation.`,
  },
  {
    question: 'How do I pay?',
    answer: AI_CONSULTATION_PAYMENT_NOTE,
  },
  {
    question: 'Do you come to us?',
    answer: `We visit businesses anywhere in ${AI_CONSULTATION_AREA}. If you are outside ${AI_CONSULTATION_AREA}, or would simply rather meet online, we run the consultation as a virtual session instead. The price and the documentation you receive are the same either way.`,
  },
  {
    question: `How did you arrive at ${AI_SAVING_LABEL} a year?`,
    answer: `It is our estimate of what basic automation saves a typical small business, based on doing it in our own business. Automating email, data entry, invoicing, scheduling and reporting takes around ${HOURS_SAVED_PER_WEEK} hours a week of admin off a team. At £${HOURLY_COST} an hour over ${WORKING_WEEKS} weeks, that is ${HOURS_SAVED_PER_YEAR.toLocaleString('en-GB')} hours and ${AI_SAVING_LABEL} a year. Every business is different, so the consultation works out your own figure.`,
  },
  {
    question: 'Do I need to change the software I already use?',
    answer:
      'Usually not. We build around the tools you already have, such as your email, CRM, accounting software and spreadsheets, and connect them together rather than replacing them.',
  },
  {
    question: 'Is my data safe?',
    answer:
      'Yes. We design every system to be UK GDPR compliant, keep your data within the services you approve, and never use it to train public AI models. Anything sensitive can stay on infrastructure you control.',
  },
  {
    question: 'How long until we see results?',
    answer:
      'Simple automations can be live within a couple of weeks. Larger projects are delivered in stages, so you start saving time from the first one rather than waiting for everything.',
  },
];

// Consultations go through the main contact form for now. This link opens it with AI Consultation selected.
export const AI_CONSULTATION_SERVICE = 'AI Consultation';
export const AI_CONSULTATION_QUERY = 'ai-consultation';
export const AI_CONSULTATION_CONTACT_PATH = `/contact?service=${AI_CONSULTATION_QUERY}`;

export const SLOT_OPTIONS = [
  { value: 'morning', label: 'Morning (9am to 12pm)' },
  { value: 'afternoon', label: 'Afternoon (1pm to 5pm)' },
];

// Follow-ups can be requested from the next weekday up to this many days ahead
export const BOOKING_WINDOW_DAYS = 28;

// yyyy-mm-dd in the visitor's local time, as <input type="date"> expects
export const toDateInputValue = (date: Date): string => {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

export const isWeekend = (isoDate: string): boolean => {
  const day = new Date(`${isoDate}T12:00:00`).getDay();
  return day === 0 || day === 6;
};

// The first bookable day: tomorrow, moved on to Monday if it falls on a weekend
export const earliestBookingDate = (now = new Date()): string => {
  const date = new Date(now);
  date.setDate(date.getDate() + 1);
  while (date.getDay() === 0 || date.getDay() === 6) {
    date.setDate(date.getDate() + 1);
  }
  return toDateInputValue(date);
};

export const latestBookingDate = (now = new Date()): string => {
  const date = new Date(now);
  date.setDate(date.getDate() + BOOKING_WINDOW_DAYS);
  return toDateInputValue(date);
};
