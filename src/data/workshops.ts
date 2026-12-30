import type { Lang } from './i18n';

export type WorkshopTrack = 'applied-improv' | 'moderation' | 'ai-theatre';
export type WorkshopFormat = 'samstag' | 'after-work';

export interface WorkshopItem {
  id: string;
  title: string;
  track: WorkshopTrack;
  trackLabel: string;
  format: WorkshopFormat;
  formatLabel: string;
  dayMonth: string;
  year: string;
  weekdayTime: string;
  dateLabel: string;
  timeLabel: string;
  isoStartDate: string;
  isoEndDate: string;
  location: string;
  summary: string;
  highlights: string[];
  privatePrice: number;
  businessPrice: number;
  maxParticipants: string;
  /** Optional: Externer Buchungslink. Falls leer, öffnet „Platz anfragen“ eine vorausgefüllte E-Mail. */
  bookingUrl?: string;
  isTentative: boolean;
}

export const CONTACT_EMAIL = 'kontakt@stefankollmeier.de';

export function getTrackFilters(lang: Lang): { id: 'all' | WorkshopTrack; label: string }[] {
  return lang === 'en'
    ? [
        { id: 'all', label: 'All themes' },
        { id: 'applied-improv', label: 'Applied Improv' },
        { id: 'moderation', label: 'Facilitation & Hosting' },
        { id: 'ai-theatre', label: 'AI Theatre' },
      ]
    : [
        { id: 'all', label: 'Alle Themen' },
        { id: 'applied-improv', label: 'Applied Improv' },
        { id: 'moderation', label: 'Moderation' },
        { id: 'ai-theatre', label: 'AI Theatre' },
      ];
}

export function getFormatFilters(lang: Lang): { id: 'all' | WorkshopFormat; label: string }[] {
  return lang === 'en'
    ? [
        { id: 'all', label: 'All formats' },
        { id: 'samstag', label: 'Saturday workshop' },
        { id: 'after-work', label: 'After-work' },
      ]
    : [
        { id: 'all', label: 'Alle Formate' },
        { id: 'samstag', label: 'Samstags-Workshop' },
        { id: 'after-work', label: 'After-Work' },
      ];
}

export function getWorkshops(lang: Lang = 'de'): WorkshopItem[] {
  if (lang === 'en') {
    return [
      {
        id: 'applied-improv-praesenz-2027-03',
        title: 'Presence, Status & Calm Spontaneity at Work',
        track: 'applied-improv',
        trackLabel: 'Applied Improv',
        format: 'samstag',
        formatLabel: 'Saturday workshop',
        dayMonth: '13 March',
        year: '2027',
        weekdayTime: 'Saturday · 09:30–17:00',
        dateLabel: 'Sat, 13 March 2027',
        timeLabel: '09:30–17:00',
        isoStartDate: '2027-03-13T09:30:00+01:00',
        isoEndDate: '2027-03-13T17:00:00+01:00',
        location: 'Atelier Kultur einer Digitalstadt, Darmstadt',
        summary:
          'An intensive practice day for leaders, project leads, and independent professionals (held in German). Sharpen your presence, read status dynamics in meetings, and stay composed and resourceful under pressure.',
        highlights: ['Status & body language', 'Spontaneity under pressure', 'Constructive collaboration'],
        privatePrice: 240,
        businessPrice: 420,
        maxParticipants: 'max. 14 participants',
        isTentative: true,
      },
      {
        id: 'ai-theatre-lab-afterwork-2027-05',
        title: 'AI Theatre Lab: Live Sparring with AI Agents',
        track: 'ai-theatre',
        trackLabel: 'AI Theatre',
        format: 'after-work',
        formatLabel: 'After-work',
        dayMonth: '13 May',
        year: '2027',
        weekdayTime: 'Thursday · 17:30–20:30',
        dateLabel: 'Thu, 13 May 2027',
        timeLabel: '17:30–20:30',
        isoStartDate: '2027-05-13T17:30:00+02:00',
        isoEndDate: '2027-05-13T20:30:00+02:00',
        location: 'Atelier Kultur einer Digitalstadt, Darmstadt',
        summary:
          'A compact evening lab centered around our live AI stage agent (held in German). Together we test how AI agents shift meetings, creative work, and leadership moments — critically, playfully, and close to real work.',
        highlights: ['Live dialogue with an AI agent', 'Spotting automation bias', 'Takeaways for your team'],
        privatePrice: 85,
        businessPrice: 150,
        maxParticipants: 'max. 16 participants',
        isTentative: true,
      },
      {
        id: 'event-buehnenmoderation-2027-06',
        title: 'Stage, Panel & Large-Group Facilitation',
        track: 'moderation',
        trackLabel: 'Facilitation & Hosting',
        format: 'samstag',
        formatLabel: 'Saturday workshop',
        dayMonth: '19 June',
        year: '2027',
        weekdayTime: 'Saturday · 09:30–17:00',
        dateLabel: 'Sat, 19 June 2027',
        timeLabel: '09:30–17:00',
        isoStartDate: '2027-06-19T09:30:00+02:00',
        isoEndDate: '2027-06-19T17:00:00+02:00',
        location: 'Atelier Kultur einer Digitalstadt, Darmstadt',
        summary:
          'Whether hosting a conference, panel debate, or internal offsite (held in German): learn to structure conversations dramaturgically, sharpen complex content, and handle unexpected moments with ease.',
        highlights: ['Dramaturgy & timing', 'Interviewing panels', 'Handling disruptions gracefully'],
        privatePrice: 240,
        businessPrice: 420,
        maxParticipants: 'max. 12 participants',
        isTentative: true,
      },
      {
        id: 'ai-theatre-leadership-2027-10',
        title: 'Human-AI Collaboration & Leadership in Practice',
        track: 'ai-theatre',
        trackLabel: 'AI Theatre',
        format: 'samstag',
        formatLabel: 'Saturday workshop',
        dayMonth: '16 October',
        year: '2027',
        weekdayTime: 'Saturday · 09:30–17:00',
        dateLabel: 'Sat, 16 October 2027',
        timeLabel: '09:30–17:00',
        isoStartDate: '2027-10-16T09:30:00+02:00',
        isoEndDate: '2027-10-16T17:00:00+02:00',
        location: 'Atelier Kultur einer Digitalstadt, Darmstadt',
        summary:
          'A full studio day at the intersection of organizational change, improvisation, and AI (held in German). We simulate real leadership and decision situations with AI in the room — grounded AI literacy beyond the hype.',
        highlights: ['Decision-making with AI', 'Experiencing AI Immersion live', 'Transfer into team routines'],
        privatePrice: 260,
        businessPrice: 460,
        maxParticipants: 'max. 14 participants',
        isTentative: true,
      },
    ];
  }

  return [
    {
      id: 'applied-improv-praesenz-2027-03',
      title: 'Präsenz, Status & souveräne Spontaneität im Beruf',
      track: 'applied-improv',
      trackLabel: 'Applied Improv',
      format: 'samstag',
      formatLabel: 'Samstags-Workshop',
      dayMonth: '13. März',
      year: '2027',
      weekdayTime: 'Samstag · 09:30–17:00 Uhr',
      dateLabel: 'Sa, 13. März 2027',
      timeLabel: '09:30–17:00 Uhr',
      isoStartDate: '2027-03-13T09:30:00+01:00',
      isoEndDate: '2027-03-13T17:00:00+01:00',
      location: 'Atelier Kultur einer Digitalstadt, Darmstadt',
      summary:
        'Ein intensiver Praxistag für Führungskräfte, Projektleitungen und Selbstständige. Sie stärken Ihren persönlichen Auftritt, lesen Statusdynamiken in Meetings präziser und bleiben auch bei Gegenwind handlungsfähig und schlagfertig.',
      highlights: ['Status & Körpersprache', 'Spontaneität unter Druck', 'Konstruktive Zusammenarbeit'],
      privatePrice: 240,
      businessPrice: 420,
      maxParticipants: 'max. 14 Teilnehmende',
      isTentative: true,
    },
    {
      id: 'ai-theatre-lab-afterwork-2027-05',
      title: 'AI Theatre Lab: Live-Sparring mit KI-Agenten',
      track: 'ai-theatre',
      trackLabel: 'AI Theatre',
      format: 'after-work',
      formatLabel: 'After-Work',
      dayMonth: '13. Mai',
      year: '2027',
      weekdayTime: 'Donnerstag · 17:30–20:30 Uhr',
      dateLabel: 'Do, 13. Mai 2027',
      timeLabel: '17:30–20:30 Uhr',
      isoStartDate: '2027-05-13T17:30:00+02:00',
      isoEndDate: '2027-05-13T20:30:00+02:00',
      location: 'Atelier Kultur einer Digitalstadt, Darmstadt',
      summary:
        'Kompaktes Abend-Lab rund um unseren Live-KI-Bühnenagenten: Wir testen gemeinsam, wie KI-Agenten Meetings, Kreativprozesse und Führungssituationen verändern — kritisch, spielerisch und direkt auf eigene Arbeitskontexte übertragbar.',
      highlights: ['Live-Interaktion mit KI-Agent', 'Automation Bias erkennen', 'Impulse fürs eigene Team'],
      privatePrice: 85,
      businessPrice: 150,
      maxParticipants: 'max. 16 Teilnehmende',
      isTentative: true,
    },
    {
      id: 'event-buehnenmoderation-2027-06',
      title: 'Bühne, Panel & Großgruppe – Souverän moderieren',
      track: 'moderation',
      trackLabel: 'Moderation',
      format: 'samstag',
      formatLabel: 'Samstags-Workshop',
      dayMonth: '19. Juni',
      year: '2027',
      weekdayTime: 'Samstag · 09:30–17:00 Uhr',
      dateLabel: 'Sa, 19. Juni 2027',
      timeLabel: '09:30–17:00 Uhr',
      isoStartDate: '2027-06-19T09:30:00+02:00',
      isoEndDate: '2027-06-19T17:00:00+02:00',
      location: 'Atelier Kultur einer Digitalstadt, Darmstadt',
      summary:
        'Ob Fachkonferenz, Podiumsdiskussion oder internes Offsite: Lernen Sie, Gesprächsrunden dramaturgisch zu führen, komplexe Inhalte für das Publikum zuzuspitzen und souverän auf unvorhergesehene Situationen auf der Bühne zu reagieren.',
      highlights: ['Dramaturgie & Timing', 'Fragetechnik für Panels', 'Umgang mit Störungen'],
      privatePrice: 240,
      businessPrice: 420,
      maxParticipants: 'max. 12 Teilnehmende',
      isTentative: true,
    },
    {
      id: 'ai-theatre-leadership-2027-10',
      title: 'Human-AI Collaboration & Führung in der Praxis',
      track: 'ai-theatre',
      trackLabel: 'AI Theatre',
      format: 'samstag',
      formatLabel: 'Samstags-Workshop',
      dayMonth: '16. Oktober',
      year: '2027',
      weekdayTime: 'Samstag · 09:30–17:00 Uhr',
      dateLabel: 'Sa, 16. Oktober 2027',
      timeLabel: '09:30–17:00 Uhr',
      isoStartDate: '2027-10-16T09:30:00+02:00',
      isoEndDate: '2027-10-16T17:00:00+02:00',
      location: 'Atelier Kultur einer Digitalstadt, Darmstadt',
      summary:
        'Ein ganzer Werkstatt-Tag an der Schnittstelle von Organisationsentwicklung, Improvisation und Künstlicher Intelligenz. Wir simulieren reale Entscheidungs- und Führungssituationen mit KI im Raum — für fundierte AI Literacy jenseits des Hypes.',
      highlights: ['Entscheidungsfindung mit KI', 'AI Immersion live erleben', 'Transfer in Team-Routinen'],
      privatePrice: 260,
      businessPrice: 460,
      maxParticipants: 'max. 14 Teilnehmende',
      isTentative: true,
    },
  ];
}

export function buildWorkshopMailto(workshop: WorkshopItem, lang: Lang = 'de'): string {
  const isEn = lang === 'en';
  const subject = isEn
    ? `Spot request Workshop 2027: ${workshop.title} (${workshop.dateLabel})`
    : `Platzanfrage Workshop 2027: ${workshop.title} (${workshop.dateLabel})`;
  const body = isEn
    ? [
        'Hello Stefan,',
        '',
        'I would like to request a spot / details for the following workshop in Darmstadt:',
        `– Title: ${workshop.title}`,
        `– Date: ${workshop.dateLabel}, ${workshop.timeLabel}`,
        `– Venue: ${workshop.location}`,
        '',
        'Rate: [ ] Private / self-funded   [ ] Company / invoice',
        'Number of seats:',
        '',
        'Best regards,',
      ].join('\n')
    : [
        'Hallo Stefan,',
        '',
        'ich möchte gerne einen Platz bzw. weitere Infos für den folgenden Workshop anfragen:',
        `– Titel: ${workshop.title}`,
        `– Termin: ${workshop.dateLabel}, ${workshop.timeLabel}`,
        `– Ort: ${workshop.location}`,
        '',
        'Buchungstarif: [ ] Privat / Selbstzahler   [ ] Unternehmen / Rechnung',
        'Anzahl Personen:',
        '',
        'Viele Grüße',
      ].join('\n');

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildWaitlistMailto(lang: Lang = 'de'): string {
  const isEn = lang === 'en';
  const subject = isEn
    ? 'Waitlist & updates: Workshops 2027 in Darmstadt'
    : 'Warteliste & Info-Service: Workshops 2027 in Darmstadt';
  const body = isEn
    ? [
        'Hello Stefan,',
        '',
        'Please keep me posted on confirmed dates and new workshops in Darmstadt in 2027.',
        '',
        'Most interesting to me: [ ] Applied Improv  [ ] Facilitation  [ ] AI Theatre Lab  [ ] In-house (EN/DE)',
        '',
        'Best regards,',
      ].join('\n')
    : [
        'Hallo Stefan,',
        '',
        'bitte halte mich zu den bestätigten Terminen und neuen Workshop-Formaten 2027 in Darmstadt auf dem Laufenden.',
        '',
        'Besonders spannend für mich: [ ] Applied Improv  [ ] Moderation  [ ] AI Theatre Lab  [ ] Inhouse-Workshop',
        '',
        'Viele Grüße',
      ].join('\n');

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
