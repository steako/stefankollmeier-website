import type { Lang } from './i18n';
import { getWorkshops, CONTACT_EMAIL } from './workshops';
import { getFaqItems } from './faq';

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
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/stefan-kollmeier-portrait.jpg`,
    email: CONTACT_EMAIL,
    jobTitle: isEn
      ? 'Corporate Leader, Systemic Organizational Developer, Applied Improvisation Practitioner & Science Communicator'
      : 'Führungskraft, systemischer Organisationsentwickler, Applied-Improvisation-Practitioner & Wissenschaftskommunikator',
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Technische Universität Darmstadt',
    },
    address: sharedAddress,
    sameAs: [
      'https://www.linkedin.com/in/stefan-kollmeier/',
      'https://www.youtube.com/@stefankollmeier3722',
      'https://ai-theatre.com/',
    ],
    knowsAbout: [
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
      'Organisationsentwicklung',
      'Angewandte Improvisation',
      'Wissenschaftskommunikation',
    ],
    description: isEn
      ? 'Industrial engineer (TU Darmstadt) and corporate leader with 15+ years of operations, controlling, strategy, and leadership experience — blending real-world transformation with applied improvisation, AI formats, and science communication.'
      : 'Wirtschaftsingenieur (TU Darmstadt) und Führungskraft mit über 15 Jahren Erfahrung in Operations, Controlling, Strategie und Leadership – verbindet Transformationserfahrung mit angewandter Improvisation, KI-Formaten und Wissenschaftskommunikation.',
  };
}

export function buildHomeSchema(lang: Lang = 'de'): Record<string, unknown> {
  const isEn = lang === 'en';
  const pageUrl = isEn ? `${SITE_URL}/en/` : `${SITE_URL}/`;
  const faqItems = getFaqItems(lang);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPerson(lang),
      {
        '@type': 'ProfessionalService',
        '@id': SERVICE_ID,
        name: 'Stefan Kollmeier — Leadership, Change, Improv & Science',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/images/logo-rational-verrueckt.png`,
        email: CONTACT_EMAIL,
        founder: { '@id': PERSON_ID },
        address: sharedAddress,
        contactPoint: {
          '@type': 'ContactPoint',
          email: CONTACT_EMAIL,
          contactType: 'customer service',
          availableLanguage: ['German', 'English'],
        },
        areaServed: [
          { '@type': 'Country', name: 'Deutschland' },
          { '@type': 'Country', name: 'Österreich' },
          { '@type': 'Country', name: 'Schweiz' },
          { '@type': 'Place', name: 'DACH' },
          { '@type': 'Place', name: 'Europe' },
        ],
        knowsAbout: [
          'Organizational Change',
          'Leadership & Team Development',
          'Executive Conversation Simulations',
          'Forum Theatre',
          'Cooperative Serious Games',
          'AI Immersion',
          'Science Stories',
          'Conference Hosting',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: isEn ? 'Services & Formats' : 'Formate & Leistungen',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: isEn
                  ? 'Organizational Change & Transformation'
                  : 'Organisationsentwicklung & Transformation',
                description: isEn
                  ? 'Accompaniment for reorganizations, role clarity, leadership workshops, conversation simulations, and large-group formats (50–300 people).'
                  : 'Begleitung von Reorganisationen, Rollenklärung, Führungskräfte-Workshops, Gesprächssimulationen sowie Großgruppenformaten (50–300 Personen).',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: isEn
                  ? 'Applied Improvisation & Serious Games'
                  : 'Angewandte Improvisation & Serious Games',
                description: isEn
                  ? 'Forum theatre, cooperative serious games (e.g., Space Ship Challenge), interactive mysteries, and conference walking acts.'
                  : 'Forumtheater, kooperative Serious Games (z. B. Space Ship Challenge), interaktive Mysteries und Konferenz-Walking-Acts.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: isEn
                  ? 'Science & Tech Communication'
                  : 'Wissenschafts- & Tech-Kommunikation',
                description: isEn
                  ? 'AI Immersion, Science Stories, conference and panel moderation, and transfer formats bridging R&D, industry, and public audiences.'
                  : 'AI Immersion, Science Stories, Konferenz- und Panelmoderation sowie Transferformate zwischen Forschung, Industrie und Öffentlichkeit.',
              },
            },
          ],
        },
        description: isEn
          ? 'Advisory, facilitation, and experiential formats for organizations, leadership teams, research institutions, and live audiences.'
          : 'Beratung, Moderation und erlebnisorientierte Formate für Organisationen, Führungsteams, Wissenschaft und Kultur.',
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: 'Stefan Kollmeier',
        inLanguage: ['de', 'en'],
        publisher: { '@id': PERSON_ID },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        inLanguage: isEn ? 'en' : 'de',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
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
        name: 'Workshops & Training 2027 in Darmstadt — Stefan Kollmeier',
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
