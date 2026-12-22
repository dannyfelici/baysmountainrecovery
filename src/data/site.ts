// Single source of truth for business info (NAP), navigation, and staging status.

export const site = {
  name: 'Bays Mountain Recovery',
  url: 'https://baysmountainrecovery.com',
  tagline: 'Compassionate detox and residential care for addiction and co-occurring mental health conditions in Tennessee.',
  phone: '(423) 214-1113',
  phoneHref: 'tel:+14232141113',
  address: {
    street: '2000 Greenway Street',
    city: 'Kingsport',
    state: 'TN',
    zip: '37660',
  },
  beds: 14,
  // While true, every page is noindex and robots.txt blocks crawling.
  // Set to false at launch.
  staging: false,
  // Banner under the main nav. Set to '' to remove it.
  announcement: 'Coming in the beginning of 2027',
  // Google Tag Manager container
  gtmId: 'GTM-W4TTKVHJ',
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const nav: NavItem[] = [
  // Our Team and Our Facility are hidden for now (hidden: true in their .md files).
  // To bring them back, remove that flag and restore these children:
  // { label: 'Our Team', href: '/about/our-team/' },
  // { label: 'Our Facility', href: '/about/facility/' },
  { label: 'About', href: '/about/', children: [{ label: 'Careers', href: '/careers/' }] },
  {
    label: 'Detox',
    href: '/detox/',
    children: [
      { label: 'Alcohol Detox', href: '/detox/alcohol/' },
      { label: 'Opioid Detox', href: '/detox/opioids/' },
      { label: 'Benzodiazepine Detox', href: '/detox/benzodiazepine/' },
      { label: 'Meth Detox', href: '/detox/meth/' },
    ],
  },
  { label: 'Residential Treatment', href: '/residential-treatment/' },
  {
    label: 'Addiction Treatment',
    href: '/addiction/',
    children: [
      { label: 'Alcohol Addiction', href: '/addiction/alcohol/' },
      { label: 'Opioid Addiction', href: '/addiction/opioids/' },
      { label: 'Heroin Addiction', href: '/addiction/heroin/' },
      { label: 'Meth Addiction', href: '/addiction/meth/' },
    ],
  },
  {
    label: 'Co-Occurring Disorders',
    href: '/co-occurring-disorders/',
    children: [
      { label: 'Depression and Addiction', href: '/co-occurring-disorders/depression/' },
      { label: 'Anxiety and Addiction', href: '/co-occurring-disorders/anxiety/' },
      { label: 'Dual Diagnosis Therapy', href: '/co-occurring-disorders/dual-diagnosis-therapy/' },
    ],
  },
  { label: 'Therapies', href: '/therapies/' },
  {
    label: 'Contact',
    href: '/contact/',
    children: [{ label: 'Insurance Verification', href: '/insurance-verification/' }],
  },
];

export const footerLinks = [
  { label: 'About', href: '/about/' },
  { label: 'Detox', href: '/detox/' },
  { label: 'Residential Treatment', href: '/residential-treatment/' },
  { label: 'Addiction Treatment', href: '/addiction/' },
  { label: 'Co-Occurring Disorders', href: '/co-occurring-disorders/' },
  { label: 'Therapies', href: '/therapies/' },
  { label: 'Areas We Serve', href: '/areas-we-serve/' },
  { label: 'Insurance Verification', href: '/insurance-verification/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Careers', href: '/careers/' },
];

// Breadcrumb labels for section roots
export const sectionLabels: Record<string, string> = {
  about: 'About',
  detox: 'Detox',
  'residential-treatment': 'Residential Treatment',
  addiction: 'Addiction Treatment',
  therapies: 'Therapies',
  'co-occurring-disorders': 'Co-Occurring Disorders',
  'areas-we-serve': 'Areas We Serve',
  'insurance-verification': 'Insurance Verification',
  blog: 'Blog',
  contact: 'Contact',
};

// Insurance providers, shown as text only. The client can't use the carriers' logos.
export const payers = [
  { name: 'Blue Cross Blue Shield' },
  { name: 'Aetna' },
  { name: 'Cigna Healthcare' },
  { name: 'UnitedHealthcare' },
  { name: 'Humana' },
];

// Not used right now: maps are off until the Google Business Profile is live.
export const mapEmbed =
  'https://www.google.com/maps?q=2000+Greenway+Street,+Kingsport,+TN+37660&output=embed';

export const imageAlt: Record<string, string> = {
  'reservoir-reflection': 'The reservoir at Bays Mountain Park reflecting the autumn tree line',
  'reservoir-calm': 'Still water and forested ridges at Bays Mountain Park in Kingsport, Tennessee',
  'reservoir-shoreline': 'Grassy shoreline of the reservoir at Bays Mountain Park',
  'reservoir-leaning-pine': 'A leaning pine over the reservoir at Bays Mountain Park',
  'boardwalk-gazebo': 'Wooden boardwalk and gazebo along the water at Bays Mountain Park',
  'gazebo-wide': 'Timber-frame gazebo beside the reservoir at Bays Mountain Park',
  'gazebo-lakeside': 'Lakeside gazebo at Bays Mountain Park in Kingsport, Tennessee',
  'sun-through-trees': 'Sunlight through bare hardwoods in the East Tennessee woods',
  'autumn-treetops': 'Autumn treetops under a blue sky near Kingsport, Tennessee',
  'forest-canopy': 'Tall hardwoods and evergreens in the forest at Bays Mountain',
  'tall-hardwoods': 'Looking up at tall hardwood trees in late autumn',
  'forest-hillside': 'A wooded hillside above the water at Bays Mountain Park',
  'lily-pads': 'Lily pads on dark, still water at Bays Mountain Park',
  'stone-steps': 'Stone steps and a small cascade at the Bays Mountain dam',
  'bays-mountain-kingsport-ridge': 'Bays Mountain rising above the rooftops of Kingsport, Tennessee',
  'forest-path-sunbeams': 'Sunbeams through morning mist on a dirt path in a green forest',
  'mountain-laurel-closeup': 'Mountain laurel blooming in the woods of Northeast Tennessee',
  'blue-ridge-sunrise-laurel': 'Sunrise over layered mountain ridges with mountain laurel in bloom in the foreground',
};
