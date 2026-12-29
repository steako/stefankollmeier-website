export type FormatCategory = 'organisation' | 'improv' | 'science';

export interface FormatItem {
  id: string;
  title: string;
  category: FormatCategory;
  categoryLabel: string;
  summary: string;
  audience: string;
  scale: string;
}

export const formatFilters: { id: 'all' | FormatCategory; label: string }[] = [
  { id: 'all', label: 'Alle' },
  { id: 'organisation', label: 'Organisation & Führung' },
  { id: 'improv', label: 'Impro & Serious Games' },
  { id: 'science', label: 'Science & KI' },
];

export const formats: FormatItem[] = [
  {
    id: 'forumtheater-change-konflikt',
    title: 'Forumtheater für Change & Konflikt',
    category: 'improv',
    categoryLabel: 'Impro & Serious Games',
    summary:
      'Typische Reibungspunkte aus dem Arbeitsalltag werden szenisch sichtbar gemacht. Das Publikum stoppt das Geschehen, bringt eigene Strategien ein und erprobt Handlungsalternativen live und risikofrei.',
    audience: 'Teams, Führungskräfte, Change-Initiativen',
    scale: '15–150 Pers.',
  },
  {
    id: 'ai-immersion',
    title: 'AI Immersion – Wir bauen eine KI',
    category: 'science',
    categoryLabel: 'Science & KI',
    summary:
      'Teilnehmende schlüpfen selbst in die Rolle eines neuronalen Netzes. Intuitiv und ohne Mathe-Vorwissen erleben sie, wie Sprach- und Diffusionsmodelle arbeiten — und warum sie überzeugend halluzinieren.',
    audience: 'Unternehmen, Führungsteams, Hochschulen',
    scale: '12–80 Pers.',
  },
  {
    id: 'science-stories',
    title: 'Science Stories (Technik & Wissenschaft live erleben)',
    category: 'science',
    categoryLabel: 'Science & KI',
    summary:
      'Komplexe Forschung, Patente und Technologie-Roadmaps verwandeln sich in interaktive Live-Performances — anschaulich, fachlich präzise und emotional anschlussfähig (u. a. entwickelt mit Merck).',
    audience: 'F&E, Kunden-Events, Wissenschaftsfestivals',
    scale: '30–300 Pers.',
  },
  {
    id: 'fuehrungs-teamentwicklung',
    title: 'Führungs- & Teamentwicklung',
    category: 'organisation',
    categoryLabel: 'Organisation & Führung',
    summary:
      'Systemische Begleitung von Teams und Führungskreisen zu Rollenklarheit, Entscheidungsprozessen, Zusammenarbeit, Kultur und konstruktiver Konfliktkultur — fundiert, pragmatisch und wirksam.',
    audience: 'Führungsteams, Fachbereiche, Projektgruppen',
    scale: '6–25 Pers.',
  },
  {
    id: 'gespraechssimulationen',
    title: 'Gesprächssimulationen für Führungskräfte',
    category: 'organisation',
    categoryLabel: 'Organisation & Führung',
    summary:
      'Realistische Live-Simulationen schwieriger Mitarbeiter-, Kritik-, Verhandlungs- oder Change-Gespräche mit professionellen Darsteller:innen — inklusive präzisem, sofort umsetzbarem Feedback.',
    audience: 'Führungskräfte, HR, Projektleitungen',
    scale: '4–16 Pers.',
  },
  {
    id: 'grossgruppenformate-offsites',
    title: 'Großgruppenformate & Offsites (50–300 Personen)',
    category: 'organisation',
    categoryLabel: 'Organisation & Führung',
    summary:
      'Dramaturgische Konzeption und sichere Moderation von Bereichstagen, Transformations-Kick-offs, Jahresauftakten und Strategie-Offsites — mit echter Beteiligung statt Frontalbeschallung.',
    audience: 'Gesamtbereiche, Geschäftsführung, Konzerne',
    scale: '50–300 Pers.',
  },
  {
    id: 'rent-a-persona',
    title: 'Rent-A-Persona (Live-Personas in Workshops)',
    category: 'improv',
    categoryLabel: 'Impro & Serious Games',
    summary:
      'Statt statischer Steckbriefe sitzen glaubwürdig gespielte Zielgruppen-Personas mit am Tisch. Teams interviewen, challengen und testen Ideen direkt im Dialog — mehr auf rent-a-persona.de.',
    audience: 'Produktentwicklung, UX, Marketing, Strategie',
    scale: '6–30 Pers.',
  },
  {
    id: 'kooperative-spiele',
    title: 'Kooperative Brett- & Kartenspiele (z. B. Space Ship Challenge)',
    category: 'improv',
    categoryLabel: 'Impro & Serious Games',
    summary:
      'Durchdachte Serious Games machen Entscheidungsdruck, Schnittstellen, Informationsflüsse und Teamdynamiken unmittelbar sichtbar — und liefern starke Anker für die gemeinsame Reflexion.',
    audience: 'Projektteams, Abteilungen, Leadership-Programme',
    scale: '8–60 Pers.',
  },
  {
    id: 'interaktive-krimis',
    title: 'Interaktive Krimis (z. B. Startup-Milieu)',
    category: 'improv',
    categoryLabel: 'Impro & Serious Games',
    summary:
      'Maßgeschneiderte Mitmach-Krimis als Team- oder Kundenevent: Gemeinsam ermitteln, Hypothesen prüfen, kommunizieren und unter Zeitdruck Entscheidungen treffen — lebendig, intelligent und verbindend.',
    audience: 'Teams, Tagungen, Netzwerk-Abende',
    scale: '12–120 Pers.',
  },
  {
    id: 'walking-acts-tagungsbegleitung',
    title: 'Walking Acts & Tagungsbegleitung',
    category: 'improv',
    categoryLabel: 'Impro & Serious Games',
    summary:
      'Fein dosierte, augenzwinkernde Impulse zwischen den Programmpunkten: Sie öffnen Gespräche, spiegeln Themen des Tages charmant zurück und halten die Energie auf Konferenzen und Messen hoch.',
    audience: 'Konferenzen, Messen, Corporate Events',
    scale: '30–500 Pers.',
  },
  {
    id: 'konferenzmoderation-wissenschaft',
    title: 'Konferenzmoderation & Wissenschafts-Interviews',
    category: 'science',
    categoryLabel: 'Science & KI',
    summary:
      'Strukturierte, schlagfertige und fachlich neugierige Moderation von Symposien, Panels und Podiumsdiskussionen — auf Augenhöhe mit Forschenden, Vorständen und einem vielschichtigen Publikum.',
    audience: 'Kongresse, Forschungsverbünde, Politik & Kultur',
    scale: '50–500+ Pers.',
  },
];
