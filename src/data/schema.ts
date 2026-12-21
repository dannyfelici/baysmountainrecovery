// Structured data (JSON-LD) for every page.
// BaseLayout prints one @graph per page: the organization, the website, the page itself,
// and any page-specific items (breadcrumbs, FAQs) passed in by the page.
import { site } from './site';

export const ids = {
  org: `${site.url}/#organization`,
  website: `${site.url}/#website`,
  logo: `${site.url}/#logo`,
};

// Services listed on the organization. Each links to its page on the site.
const services: { type: 'MedicalTherapy' | 'MedicalProcedure'; name: string; path: string }[] = [
  { type: 'MedicalTherapy', name: 'Medical Detox', path: '/detox/' },
  { type: 'MedicalTherapy', name: 'Alcohol Detox', path: '/detox/alcohol/' },
  { type: 'MedicalTherapy', name: 'Opioid Detox', path: '/detox/opioids/' },
  { type: 'MedicalTherapy', name: 'Benzodiazepine Detox', path: '/detox/benzodiazepine/' },
  { type: 'MedicalTherapy', name: 'Meth Detox', path: '/detox/meth/' },
  { type: 'MedicalTherapy', name: 'Residential Addiction Treatment', path: '/residential-treatment/' },
  { type: 'MedicalTherapy', name: 'Dual Diagnosis Treatment', path: '/co-occurring-disorders/dual-diagnosis-therapy/' },
  { type: 'MedicalTherapy', name: 'Evidence-Based Therapies', path: '/therapies/' },
];

export const organization = {
  '@type': ['MedicalClinic', 'MedicalOrganization'],
  '@id': ids.org,
  name: site.name,
  url: `${site.url}/`,
  description: site.tagline,
  telephone: '+1-423-214-1113',
  logo: {
    '@type': 'ImageObject',
    '@id': ids.logo,
    url: `${site.url}/images/bays-mountain-recovery-logo.png`,
    width: 512,
    height: 512,
    caption: site.name,
  },
  image: { '@id': ids.logo },
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: 'US',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-423-214-1113',
    contactType: 'admissions',
    areaServed: 'US',
    availableLanguage: 'English',
  },
  areaServed: [
    { '@type': 'City', name: 'Kingsport, TN' },
    { '@type': 'City', name: 'Johnson City, TN' },
    { '@type': 'City', name: 'Bristol, TN' },
    { '@type': 'City', name: 'Greeneville, TN' },
    { '@type': 'City', name: 'Church Hill, TN' },
    { '@type': 'State', name: 'Tennessee' },
  ],
  medicalSpecialty: 'https://schema.org/Psychiatric',
  // The facility opens in early 2027. Flip to true at opening.
  isAcceptingNewPatients: false,
  availableService: services.map((s) => ({
    '@type': s.type,
    name: s.name,
    url: `${site.url}${s.path}`,
  })),
  knowsAbout: [
    'Substance use disorder',
    'Alcohol use disorder',
    'Opioid use disorder',
    'Medical detox',
    'Medication-assisted treatment',
    'Co-occurring mental health disorders',
    'Trauma-informed care',
  ],
};

export const website = {
  '@type': 'WebSite',
  '@id': ids.website,
  url: `${site.url}/`,
  name: site.name,
  publisher: { '@id': ids.org },
  inLanguage: 'en-US',
};

export type PageKind = 'WebPage' | 'MedicalWebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';

interface PageInput {
  url: string;
  title: string;
  description: string;
  kind?: PageKind;
  image?: string; // absolute URL
  about?: object; // what the page is about (a condition or therapy)
  hasBreadcrumb?: boolean;
}

export function webPage(p: PageInput) {
  const page: Record<string, unknown> = {
    '@type': p.kind ?? 'WebPage',
    '@id': `${p.url}#webpage`,
    url: p.url,
    name: p.title,
    description: p.description,
    isPartOf: { '@id': ids.website },
    publisher: { '@id': ids.org },
    inLanguage: 'en-US',
  };
  if (p.image) page.primaryImageOfPage = { '@type': 'ImageObject', url: p.image };
  if (p.about) page.about = p.about;
  else page.about = { '@id': ids.org };
  if (p.hasBreadcrumb) page.breadcrumb = { '@id': `${p.url}#breadcrumb` };
  return page;
}

export function breadcrumb(url: string, crumbs: { name: string; href: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: new URL(c.href, site.url).href,
    })),
  };
}

export function faqPage(url: string, faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
    })),
  };
}

// What an interior page is about, by URL. Pages not listed are about the organization.
const aboutMap: Record<string, object> = {
  '/detox/': { '@type': 'MedicalTherapy', name: 'Medical detox (withdrawal management)' },
  '/detox/alcohol/': { '@type': 'MedicalTherapy', name: 'Alcohol detox' },
  '/detox/opioids/': { '@type': 'MedicalTherapy', name: 'Opioid detox' },
  '/detox/benzodiazepine/': { '@type': 'MedicalTherapy', name: 'Benzodiazepine detox' },
  '/detox/meth/': { '@type': 'MedicalTherapy', name: 'Methamphetamine detox' },
  '/residential-treatment/': { '@type': 'MedicalTherapy', name: 'Residential addiction treatment' },
  '/therapies/': { '@type': 'MedicalTherapy', name: 'Evidence-based addiction therapies' },
  '/addiction/': { '@type': 'MedicalCondition', name: 'Substance use disorder' },
  '/addiction/alcohol/': { '@type': 'MedicalCondition', name: 'Alcohol use disorder', alternateName: 'Alcohol addiction' },
  '/addiction/opioids/': { '@type': 'MedicalCondition', name: 'Opioid use disorder', alternateName: 'Opioid addiction' },
  '/addiction/heroin/': { '@type': 'MedicalCondition', name: 'Opioid use disorder', alternateName: 'Heroin addiction' },
  '/addiction/meth/': { '@type': 'MedicalCondition', name: 'Methamphetamine use disorder', alternateName: 'Meth addiction' },
  '/co-occurring-disorders/': { '@type': 'MedicalCondition', name: 'Co-occurring mental health and substance use disorders', alternateName: 'Dual diagnosis' },
  '/co-occurring-disorders/anxiety/': [
    { '@type': 'MedicalCondition', name: 'Anxiety disorders' },
    { '@type': 'MedicalCondition', name: 'Substance use disorder' },
  ] as unknown as object,
  '/co-occurring-disorders/depression/': [
    { '@type': 'MedicalCondition', name: 'Depression' },
    { '@type': 'MedicalCondition', name: 'Substance use disorder' },
  ] as unknown as object,
  '/co-occurring-disorders/dual-diagnosis-therapy/': { '@type': 'MedicalTherapy', name: 'Dual diagnosis therapy' },
};

export const aboutFor = (path: string) => aboutMap[path];
