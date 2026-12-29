import { workshops, CONTACT_EMAIL } from './workshops';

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

const sharedPerson = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Stefan Kollmeier',
  url: `${SITE_URL}/`,
  email: CONTACT_EMAIL,
  jobTitle:
    'Systemischer Organisationsentwickler, Applied Improvisation Practitioner & Science-Kommunikator',
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Technische Universität Darmstadt',
  },
  address: sharedAddress,
  sameAs: [
    'https://www.linkedin.com/in/stefan-kollmeier/',
    'https://ai-theatre.com/',
    'https://rent-a-persona.de/',
  ],
  knowsAbout: [
    'Systemische Organisationsentwicklung',
    'Führungskräfteentwicklung & Coaching',
    'Großgruppenmoderation',
    'Applied Improvisation',
    'Forumtheater',
    'Serious Games',
    'Science-Kommunikation',
    'Technik-Kommunikation',
    'AI Immersion',
    'Human-AI Collaboration',
    'Rent-A-Persona',
    'Konferenzmoderation',
  ],
  description:
    'Dipl.-Wirtschaftsingenieur (TU Darmstadt) mit über 15 Jahren Konzern-, Operations-, Controlling- und Strategieerfahrung. Verbindet systemische Organisationsentwicklung, Applied Improvisation und erlebnisbasierte Science- & Technik-Kommunikation.',
};

export function buildHomeSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      sharedPerson,
      {
        '@type': 'ProfessionalService',
        '@id': SERVICE_ID,
        name: 'Stefan Kollmeier — Organisationsentwicklung, Applied Improvisation & Science-Kommunikation',
        url: `${SITE_URL}/`,
        email: CONTACT_EMAIL,
        founder: { '@id': PERSON_ID },
        address: sharedAddress,
        areaServed: [
          { '@type': 'Country', name: 'Deutschland' },
          { '@type': 'Country', name: 'Österreich' },
          { '@type': 'Country', name: 'Schweiz' },
          { '@type': 'Place', name: 'DACH' },
        ],
        availableLanguage: ['de', 'en'],
        description:
          'Beratung, Begleitung und erlebnisbasierte Formate für Unternehmen, Führungsteams und Wissenschaftsinstitutionen: Systemische Organisationsentwicklung, Applied Improvisation & Serious Games sowie Science- und Technik-Kommunikation.',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Leistungsfelder',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Systemische Organisationsentwicklung & Führung',
                description:
                  'Team- & Führungsteamentwicklung, Coaching, Live-Gesprächssimulationen sowie Konzeption & Moderation von Großgruppenformaten (50–300 Teilnehmende).',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Applied Improvisation & Serious Games',
                description:
                  'Erlebnisbasierte Workshops, Forumtheater für Change & Konflikt, kooperative Spiele, interaktive Krimis, Walking Acts und Rent-A-Persona.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Science- & Technik-Kommunikation',
                description:
                  'Science Stories, AI Immersion („Wir bauen eine KI“), B2B & Corporate Tech, Business-to-Science sowie Konferenz- und Wissenschaftsmoderation.',
              },
            },
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: 'Stefan Kollmeier',
        inLanguage: 'de',
        publisher: { '@id': PERSON_ID },
      },
    ],
  };
}

export function buildWorkshopsSchema(): Record<string, unknown> {
  const pageUrl = `${SITE_URL}/workshops`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      sharedPerson,
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#page`,
        url: pageUrl,
        name: 'Workshops & Training 2027 in Darmstadt — Stefan Kollmeier',
        inLanguage: 'de',
        description:
          'Offenes Workshop-Programm 2027 in Darmstadt zu Applied Improvisation, Event- & Bühnenmoderation und AI Theatre Lab.',
        about: { '@id': PERSON_ID },
      },
      ...workshops.map((workshop) => ({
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
            name: 'Privat / Selbstzahler (inkl. MwSt.)',
            price: workshop.privatePrice,
            priceCurrency: 'EUR',
            availability: 'https://schema.org/InStock',
            url: workshop.bookingUrl ?? `${pageUrl}#${workshop.id}`,
          },
          {
            '@type': 'Offer',
            name: 'Unternehmen / Business (zzgl. MwSt.)',
            price: workshop.businessPrice,
            priceCurrency: 'EUR',
            availability: 'https://schema.org/InStock',
            url: workshop.bookingUrl ?? `${pageUrl}#${workshop.id}`,
          },
        ],
      })),
      ...workshops.map((workshop) => ({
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
