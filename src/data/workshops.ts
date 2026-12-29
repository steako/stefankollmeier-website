export type WorkshopTrack = 'applied-improv' | 'moderation' | 'ai-theatre';
export type WorkshopFormat = 'samstag' | 'after-work';

export interface WorkshopItem {
  id: string;
  title: string;
  track: WorkshopTrack;
  trackLabel: string;
  format: WorkshopFormat;
  formatBadge: 'SAMSTAG' | 'AFTER-WORK';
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
  /** Optional: Externer Buchungslink (z. B. Eventbrite / Pretix / Calendly). Falls leer, wird ein vorausgefülltes mailto: genutzt. */
  bookingUrl?: string;
  /** Kennzeichnet anpassbare Mustertermine für die Programmplanung 2027 */
  isSampleDate: boolean;
}

export const CONTACT_EMAIL = 'kontakt@stefankollmeier.de';

export const trackFilters: { id: 'all' | WorkshopTrack; label: string }[] = [
  { id: 'all', label: 'Alle Tracks' },
  { id: 'applied-improv', label: 'Applied Improv' },
  { id: 'moderation', label: 'Moderation' },
  { id: 'ai-theatre', label: 'AI Theatre' },
];

export const formatFilters: { id: 'all' | WorkshopFormat; label: string }[] = [
  { id: 'all', label: 'Alle Formate' },
  { id: 'samstag', label: 'Samstags-Workshop' },
  { id: 'after-work', label: 'After-Work' },
];

/**
 * Offenes Workshop-Programm 2027 — Darmstadt
 * HINWEIS: Die folgenden 4 Termine und Preise sind als anpassbare Mustertermine angelegt.
 * Datum, Uhrzeit, Preis, Ort oder `bookingUrl` können hier zentral aktualisiert werden.
 */
export const workshops: WorkshopItem[] = [
  {
    id: 'applied-improv-praesenz-2027-03',
    title: 'Präsenz, Status & souveräne Spontaneität im Beruf',
    track: 'applied-improv',
    trackLabel: 'Applied Improv',
    format: 'samstag',
    formatBadge: 'SAMSTAG',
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
    isSampleDate: true,
  },
  {
    id: 'ai-theatre-lab-afterwork-2027-05',
    title: 'AI Theatre Lab: Live-Sparring mit KI-Agenten',
    track: 'ai-theatre',
    trackLabel: 'AI Theatre',
    format: 'after-work',
    formatBadge: 'AFTER-WORK',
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
    isSampleDate: true,
  },
  {
    id: 'event-buehnenmoderation-2027-06',
    title: 'Bühne, Panel & Großgruppe – Souverän moderieren',
    track: 'moderation',
    trackLabel: 'Moderation',
    format: 'samstag',
    formatBadge: 'SAMSTAG',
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
    isSampleDate: true,
  },
  {
    id: 'ai-theatre-leadership-2027-10',
    title: 'Human-AI Collaboration & Führung in der Praxis',
    track: 'ai-theatre',
    trackLabel: 'AI Theatre',
    format: 'samstag',
    formatBadge: 'SAMSTAG',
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
    isSampleDate: true,
  },
];

export function buildWorkshopMailto(workshop: WorkshopItem): string {
  const subject = `Platzanfrage Workshop 2027: ${workshop.title} (${workshop.dateLabel})`;
  const body = [
    'Hallo Stefan,',
    '',
    `ich möchte gerne einen Platz bzw. weitere Infos für den folgenden Workshop anfragen:`,
    `– Titel: ${workshop.title}`,
    `– Termin: ${workshop.dateLabel}, ${workshop.timeLabel}`,
    `– Ort: ${workshop.location}`,
    '',
    'Buchungstarif: [ ] Privat / Selbstzahler   [ ] Unternehmen / Business',
    'Anzahl Personen:',
    '',
    'Viele Grüße',
  ].join('\n');

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildWaitlistMailto(): string {
  const subject = 'Warteliste & Info-Service: Workshops 2027 in Darmstadt';
  const body = [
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
