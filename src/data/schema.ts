import type { Lang } from './i18n';
import { getWorkshops, CONTACT_EMAIL } from './workshops';

const SITE_URL = 'https://stefankollmeier.de';
const PERSON_ID = `${SITE_URL}/#stefan-kollmeier`;
const SERVICE_ID = `${SITE_URL}/#professional-service`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const sharedAddress = {
  '@type': 'PostalAddress',
  streetAddress: 'Trierer Str. 7c',
  postalCode: '64293',
  addressLocality: 'Darmstadt',
  addressCountry: 'DE',
};

function buildPerson(lang: Lang) {
  const isEn = lang === 'en';
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Stefan Kollmeier',
    url: isEn ? `${SITE_URL}/en/` : `${SITE_URL}/`,
    image: `${SITE_URL}/images/stefan-kollmeier-portrait.jpg`,
    email: CONTACT_EMAIL,
    jobTitle: isEn
      ? 'Corporate Leader, Systemic Organizational Developer, Applied Improvisation Practitioner & Science Communicator'
      : 'Führungskraft, Systemischer Organisationsentwickler, Applied Improvisation Practitioner & Science-Kommunikator',
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Technische Universität Darmstadt',
    },
    address: sharedAddress,
    sameAs: [
      'https://www.linkedin.com/in/stefan-kollmeier/',
      'https://ai-theatre.com/',
    ],
    knowsAbout: isEn
      ? [
          'Corporate Leadership',
          'Organizational Change & Transformation',
          'Enterprise AI Adoption',
          'Systemic Organizational Development',
          'Executive Coaching & Conversation Simulations',
          'Large-Group Facilitation',
          'Applied Improvisation',
          'Forum Theatre',
          'Serious Games',
          'Science & Technology Communication',
          'AI Immersion',
          'Conference Hosting',
        ]
      : [
          'Führung & Leadership',
          'Organisationsveränderung & Transformation',
          'KI im Unternehmen (Enterprise AI Adoption)',
          'Systemische Organisationsentwicklung',
          'Führungskräfteentwicklung & Gesprächssimulationen',
          'Großgruppenmoderation',
          'Applied Improvisation',
          'Forumtheater',
          'Serious Games',
          'Science- & Technik-Kommunikation',
          'AI Immersion',
          'Konferenzmoderation',
        ],
    description: isEn
      ? 'Industrial engineer (TU Darmstadt) and corporate leader with 15+ years of operations, controlling, strategy, and leadership experience. Has accompanied many real-world organizational transformations and blends sound experience with playful lightness across applied improvisation, AI exploration formats, and science communication.'
      : 'Dipl.-Wirtschaftsingenieur (TU Darmstadt) und Führungskraft mit über 15 Jahren Konzern-, Operations-, Controlling- und Strategieerfahrung. Hat viele reale Organisationsveränderungen begleitet und verbindet fundierte Erfahrung mit spielerischer Leichtigkeit in Applied Improvisation, KI-Erlebnisformaten und Science-Kommunikation.',
  };
}

export function buildHomeSchema(lang: Lang = 'de'): Record<string, unknown> {
  const isEn = lang === 'en';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPerson(lang),
      {
        '@type': 'ProfessionalService',
        '@id': SERVICE_ID,
        name: isEn
          ? 'Stefan Kollmeier — Leadership, Organizational Change, Applied Improvisation & Science Communication'
          : 'Stefan Kollmeier — Führung, Organisationswandel, Applied Improvisation & Science-Kommunikation',
        url: isEn ? `${SITE_URL}/en/` : `${SITE_URL}/`,
        email: CONTACT_EMAIL,
        founder: { '@id': PERSON_ID },
        address: sharedAddress,
        areaServed: [
          { '@type': 'Country', name: 'Deutschland' },
          { '@type': 'Country', name: 'Österreich' },
          { '@type': 'Country', name: 'Schweiz' },
          { '@type': 'Place', name: 'DACH' },
          { '@type': 'Place', name: 'Europe' },
        ],
        availableLanguage: ['de', 'en'],
        description: isEn
          ? 'Advisory, facilitation, and experiential formats for organizations, leadership teams, and research institutions: organizational change, forum theatre, applied improvisation, AI immersion, and science communication.'
          : 'Beratung, Moderation und erlebnisbasierte Formate für Unternehmen, Führungsteams und Wissenschaftsinstitutionen: Organisationsveränderungen, Forumtheater, Applied Improvisation, AI Immersion und Science- & Technik-Kommunikation.',
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: 'Stefan Kollmeier',
        inLanguage: ['de', 'en'],
        publisher: { '@id': PERSON_ID },
      },
    ],
  };
}

export function buildWorkshopsSchema(lang: Lang = 'de'): Record<string, unknown> {
  const isEn = lang === 'en';
  const pageUrl = isEn ? `${SITE_URL}/en/workshops` : `${SITE_URL}/workshops`;
  const list = getWorkshops(lang);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPerson(lang),
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#page`,
        url: pageUrl,
        name: isEn
          ? 'Workshops & Training 2027 in Darmstadt — Stefan Kollmeier'
          : 'Workshops & Training 2027 in Darmstadt — Stefan Kollmeier',
        inLanguage: isEn ? 'en' : 'de',
        description: isEn
          ? 'Open 2027 workshop program in Darmstadt covering Applied Improvisation, facilitation & stage hosting, and the AI Theatre Lab.'
          : 'Offenes Workshop-Programm 2027 in Darmstadt zu Applied Improvisation, Event- & Bühnenmoderation und AI Theatre Lab.',
        about: { '@id': PERSON_ID },
      },
      ...list.map((workshop) => ({
        '@type': ['EducationEvent', 'Event'],
        '@id': `${pageUrl}#${workshop.id}`,
        name: workshop.title,
        description: workshop.summary,
        inLanguage: 'de',
        startDate: workshop.isoStartDate,
        endDate: workshop.isoEndDate,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        url: `${pageUrl}#${workshop.id}`,
        location: {
          '@type': 'Place',
          name: workshop.location,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Darmstadt',
            addressCountry: 'DE',
          },
        },
        organizer: { '@id': PERSON_ID },
        performer: { '@id': PERSON_ID },
        offers: [
          {
            '@type': 'Offer',
            name: isEn ? 'Private / self-funded (incl. VAT)' : 'Privat / Selbstzahler (inkl. MwSt.)',
            price: workshop.privatePrice,
            priceCurrency: 'EUR',
            availability: 'https://schema.org/InStock',
            url: workshop.bookingUrl ?? `${pageUrl}#${workshop.id}`,
          },
          {
            '@type': 'Offer',
            name: isEn ? 'Company / business (excl. VAT)' : 'Unternehmen / Business (zzgl. MwSt.)',
            price: workshop.businessPrice,
            priceCurrency: 'EUR',
            availability: 'https://schema.org/InStock',
            url: workshop.bookingUrl ?? `${pageUrl}#${workshop.id}`,
          },
        ],
      })),
      ...list.map((workshop) => ({
        '@type': 'Course',
        '@id': `${pageUrl}#course-${workshop.id}`,
        name: workshop.title,
        description: workshop.summary,
        inLanguage: 'de',
        provider: {
          '@type': 'Person',
          name: 'Stefan Kollmeier',
          sameAs: `${SITE_URL}/`,
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'onsite',
          startDate: workshop.isoStartDate,
          endDate: workshop.isoEndDate,
          location: {
            '@type': 'Place',
            name: workshop.location,
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Darmstadt',
              addressCountry: 'DE',
            },
          },
        },
      })),
    ],
  };
}
