import type { Lang } from './i18n';

export type FormatCategory = 'organisation' | 'improv' | 'science';

export interface FormatItem {
  id: string;
  title: string;
  category: FormatCategory;
  categoryLabel: string;
  summary: string;
  audience: string;
  scale: string;
  image: string;
  alt: string;
}

export function getFormatFilters(lang: Lang): { id: 'all' | FormatCategory; label: string }[] {
  if (lang === 'en') {
    return [
      { id: 'all', label: 'All offers' },
      { id: 'organisation', label: 'Organization & AI' },
      { id: 'improv', label: 'Improv & Serious Games' },
      { id: 'science', label: 'Science & Stage' },
    ];
  }

  return [
    { id: 'all', label: 'Alle Angebote' },
    { id: 'organisation', label: 'Organisation & KI' },
    { id: 'improv', label: 'Impro & Serious Games' },
    { id: 'science', label: 'Science & Bühne' },
  ];
}

export function getFormats(lang: Lang): FormatItem[] {
  if (lang === 'en') {
    return [
      {
        id: 'enterprise-ai-change',
        title: 'Enterprise AI Adoption & Organizational Change',
        category: 'organisation',
        categoryLabel: 'Organization & AI',
        summary:
          'Practical guidance for leadership teams adopting AI in product development, decision-making, and daily collaboration — informed by real corporate reorganizations and lived leadership experience.',
        audience: 'Executives, leadership teams, product & IT',
        scale: '6–60 people',
        image: '/images/live/corporate-live-experiment.webp',
        alt: 'Corporate AI adoption and leadership session with an audience',
      },
      {
        id: 'leadership-team-development',
        title: 'Leadership & Team Development',
        category: 'organisation',
        categoryLabel: 'Organization & AI',
        summary:
          'Systemic support for teams and leadership circles around clear roles, decision processes, culture, and constructive conflict — grounded, pragmatic, and built to last.',
        audience: 'Leadership teams, departments, project groups',
        scale: '6–25 people',
        image: '/images/live/network-complexity.webp',
        alt: 'Visual metaphor of interconnected nodes representing team systems and complexity',
      },
      {
        id: 'conversation-simulations',
        title: 'Executive Conversation Simulations',
        category: 'organisation',
        categoryLabel: 'Organization & AI',
        summary:
          'Realistic live simulations of demanding feedback, change, or negotiation conversations with professional performers — followed by sharp, immediately actionable reflection.',
        audience: 'Leaders, HR, project leads',
        scale: '4–16 people',
        image: '/images/live/szene-dialog.webp',
        alt: 'Two performers enacting a nuanced workplace dialogue on stage',
      },
      {
        id: 'large-group-offsites',
        title: 'Large-Group Formats & Offsites (50–300 People)',
        category: 'organisation',
        categoryLabel: 'Organization & AI',
        summary:
          'Dramaturgical design and confident hosting for town halls, transformation kick-offs, annual meetings, and strategy offsites — real participation instead of passive slide decks.',
        audience: 'Divisions, executive boards, enterprises',
        scale: '50–300 people',
        image: '/images/live/ideation-wall.webp',
        alt: 'Workshop wall filled with structured sticky notes and ideas',
      },
      {
        id: 'forum-theatre-change',
        title: 'Forum Theatre for Change & Conflict',
        category: 'improv',
        categoryLabel: 'Improv & Serious Games',
        summary:
          'Real friction points from daily work are staged and paused. The audience steps in, tests alternative behaviors live, and discovers workable options without organizational risk.',
        audience: 'Teams, leaders, change initiatives',
        scale: '15–150 people',
        image: '/images/live/applied-improv-live.webp',
        alt: 'Performers playing an applied improvisation scene in front of participants',
      },
      {
        id: 'cooperative-serious-games',
        title: 'Cooperative Serious Games (e.g., Space Ship Challenge)',
        category: 'improv',
        categoryLabel: 'Improv & Serious Games',
        summary:
          'Thoughtfully designed board and card games reveal decision pressure, handoffs, information flow, and team dynamics directly — creating strong anchors for debriefing.',
        audience: 'Project teams, departments, leadership programs',
        scale: '8–60 people',
        image: '/images/live/serious-games-table.webp',
        alt: 'Cooperative board game set up on a workshop table',
      },
      {
        id: 'interactive-mysteries',
        title: 'Interactive Mystery Events',
        category: 'improv',
        categoryLabel: 'Improv & Serious Games',
        summary:
          'Custom-written interactive mysteries (such as startup scenarios) for team or client gatherings: investigating together, testing hypotheses, and deciding under time pressure.',
        audience: 'Teams, conferences, networking evenings',
        scale: '12–120 people',
        image: '/images/live/barcamp-circle.webp',
        alt: 'Relaxed interactive barcamp gathering with participants conversing',
      },
      {
        id: 'walking-acts',
        title: 'Walking Acts & Conference Encounters',
        category: 'improv',
        categoryLabel: 'Improv & Serious Games',
        summary:
          'Subtle, witty interludes between sessions that spark conversations, mirror the themes of the day warmly, and keep energy high across conferences and exhibitions.',
        audience: 'Conferences, trade shows, corporate events',
        scale: '30–500 people',
        image: '/images/live/bowties-stage.webp',
        alt: 'Row of colorful bow ties representing playful stage character details',
      },
      {
        id: 'ai-immersion',
        title: 'AI Immersion — Building an AI Together',
        category: 'science',
        categoryLabel: 'Science & Stage',
        summary:
          'Participants step into the role of a neural network themselves. Without requiring math prerequisites, they feel how language and diffusion models work — and why they convincingly hallucinate.',
        audience: 'Companies, leadership teams, universities',
        scale: '12–80 people',
        image: '/images/live/ai-immersion.webp',
        alt: 'Participants forming a human neural network from input to output',
      },
      {
        id: 'science-stories',
        title: 'Science Stories — Experiencing Research Live',
        category: 'science',
        categoryLabel: 'Science & Stage',
        summary:
          'Complex research, patents, and technology roadmaps become engaging live performances — vivid, factually grounded, and emotionally resonant (including work with Merck).',
        audience: 'R&D, client events, science festivals',
        scale: '30–300 people',
        image: '/images/live/buehne-science-stories.webp',
        alt: 'Ensemble performing an interactive science and AI story on stage',
      },
      {
        id: 'conference-hosting-science',
        title: 'Conference Hosting & Science Interviews',
        category: 'science',
        categoryLabel: 'Science & Stage',
        summary:
          'Structured, quick-witted, and genuinely curious hosting for symposia, panels, and public discussions — equally comfortable with researchers, executives, and broad audiences.',
        audience: 'Congresses, research networks, culture',
        scale: '50–500+ people',
        image: '/images/live/konferenz-moderation.webp',
        alt: 'Stage moderation of a panel discussion at a large conference',
      },
    ];
  }

  return [
    {
      id: 'enterprise-ai-change',
      title: 'KI im Unternehmen & Organisationswandel',
      category: 'organisation',
      categoryLabel: 'Organisation & KI',
      summary:
        'Praxisnahe Begleitung für Führungsteams, die KI in Produktentwicklung, Entscheidungsprozessen und Alltag wirksam verankern — gespeist aus eigener Führungsverantwortung und mehreren realen Organisationsveränderungen.',
      audience: 'Geschäftsführung, Führungsteams, Produkt & IT',
      scale: '6–60 Pers.',
      image: '/images/live/corporate-live-experiment.webp',
      alt: 'Interaktive KI-Session und Live-Experiment im Unternehmensraum',
    },
    {
      id: 'fuehrungs-teamentwicklung',
      title: 'Führungs- & Teamentwicklung',
      category: 'organisation',
      categoryLabel: 'Organisation & KI',
      summary:
        'Systemische Begleitung von Teams und Führungskreisen zu Rollenklarheit, Entscheidungsprozessen, Zusammenarbeit, Kultur und konstruktiver Konfliktkultur — fundiert, pragmatisch und wirksam.',
      audience: 'Führungsteams, Fachbereiche, Projektgruppen',
      scale: '6–25 Pers.',
      image: '/images/live/network-complexity.webp',
      alt: 'Vernetztes Geflecht als Bild für komplexe Team- und Organisationssysteme',
    },
    {
      id: 'gespraechssimulationen',
      title: 'Gesprächssimulationen für Führungskräfte',
      category: 'organisation',
      categoryLabel: 'Organisation & KI',
      summary:
        'Realistische Live-Simulationen schwieriger Mitarbeiter-, Kritik-, Verhandlungs- oder Change-Gespräche mit professionellen Darsteller:innen — inklusive präzisem, sofort umsetzbarem Feedback.',
      audience: 'Führungskräfte, HR, Projektleitungen',
      scale: '4–16 Pers.',
      image: '/images/live/szene-dialog.webp',
      alt: 'Zwei Darstellerinnen in einer präzisen Dialog- und Konfliktszene',
    },
    {
      id: 'grossgruppenformate-offsites',
      title: 'Großgruppenformate & Offsites (50–300 Personen)',
      category: 'organisation',
      categoryLabel: 'Organisation & KI',
      summary:
        'Dramaturgische Konzeption und sichere Moderation von Bereichstagen, Transformations-Kick-offs, Jahresauftakten und Strategie-Offsites — mit echter Beteiligung statt Frontalbeschallung.',
      audience: 'Gesamtbereiche, Geschäftsführung, Konzerne',
      scale: '50–300 Pers.',
      image: '/images/live/ideation-wall.webp',
      alt: 'Strukturierte Workshop-Wand mit Post-its und Ideenentwicklung',
    },
    {
      id: 'forumtheater-change-konflikt',
      title: 'Forumtheater für Change & Konflikt',
      category: 'improv',
      categoryLabel: 'Impro & Serious Games',
      summary:
        'Typische Reibungspunkte aus dem Arbeitsalltag werden szenisch sichtbar gemacht. Das Publikum stoppt das Geschehen, bringt eigene Strategien ein und erprobt Handlungsalternativen live und risikofrei.',
      audience: 'Teams, Führungskräfte, Change-Initiativen',
      scale: '15–150 Pers.',
      image: '/images/live/applied-improv-live.webp',
      alt: 'Applied Improvisation und Forumtheater live vor Publikum im Seminarraum',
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
      image: '/images/live/serious-games-table.webp',
      alt: 'Kooperatives Brett- und Kartenspiel aufgebaut auf einem Workshop-Tisch',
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
      image: '/images/live/barcamp-circle.webp',
      alt: 'Entspannte Barcamp- und Gesprächsrunde im Workshop-Kontext',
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
      image: '/images/live/bowties-stage.webp',
      alt: 'Sammlung farbiger Fliegen als Symbol für Bühnen- und Walking-Act-Charaktere',
    },
    {
      id: 'ai-immersion',
      title: 'AI Immersion – Wir bauen eine KI',
      category: 'science',
      categoryLabel: 'Science & Bühne',
      summary:
        'Teilnehmende schlüpfen selbst in die Rolle eines neuronalen Netzes. Intuitiv und ohne Mathe-Vorwissen erleben sie, wie Sprach- und Diffusionsmodelle arbeiten — und warum sie überzeugend halluzinieren.',
      audience: 'Unternehmen, Führungsteams, Hochschulen',
      scale: '12–80 Pers.',
      image: '/images/live/ai-immersion.webp',
      alt: 'AI Immersion — Menschen bilden gemeinsam ein neuronales Netz',
    },
    {
      id: 'science-stories',
      title: 'Science Stories (Technik & Wissenschaft live erleben)',
      category: 'science',
      categoryLabel: 'Science & Bühne',
      summary:
        'Komplexe Forschung, Patente und Technologie-Roadmaps verwandeln sich in interaktive Live-Performances — anschaulich, fachlich präzise und emotional anschlussfähig (u. a. entwickelt mit Merck).',
      audience: 'F&E, Kunden-Events, Wissenschaftsfestivals',
      scale: '30–300 Pers.',
      image: '/images/live/buehne-science-stories.webp',
      alt: 'Ensemble bei einer interaktiven Science- und KI-Bühnenshow',
    },
    {
      id: 'konferenzmoderation-wissenschaft',
      title: 'Konferenzmoderation & Wissenschafts-Interviews',
      category: 'science',
      categoryLabel: 'Science & Bühne',
      summary:
        'Strukturierte, schlagfertige und fachlich neugierige Moderation von Symposien, Panels und Podiumsdiskussionen — auf Augenhöhe mit Forschenden, Vorständen und einem vielschichtigen Publikum.',
      audience: 'Kongresse, Forschungsverbünde, Politik & Kultur',
      scale: '50–500+ Pers.',
      image: '/images/live/konferenz-moderation.webp',
      alt: 'Podiums- und Konferenzmoderation auf einer großen Bühne',
    },
  ];
}
