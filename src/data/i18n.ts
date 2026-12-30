export type Lang = 'de' | 'en';

export interface SiteStrings {
  nav: {
    subtitle: string;
    services: string;
    science: string;
    offers: string;
    workshops: string;
    about: string;
    aiTheatre: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
    skipToMain: string;
  };
  hero: {
    kicker: string;
    headline: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    facts: string[];
    portraitAlt: string;
    captionLeft: string;
    captionRight: string;
  };
  pillars: {
    kicker: string;
    headline: string;
    lead: string;
    items: {
      eyebrow: string;
      title: string;
      image: string;
      alt: string;
      points: { lead: string; text: string }[];
      note: string;
    }[];
  };
  science: {
    kicker: string;
    headline: string;
    lead: string;
    contexts: {
      tag: string;
      image: string;
      alt: string;
      title: string;
      description: string;
      examples: string[];
    }[];
  };
  formats: {
    kicker: string;
    headline: string;
    lead: string;
    countSuffix: (visible: number, total: number) => string;
    audienceLabel: string;
    filterAria: string;
  };
  workshopsTeaser: {
    kicker: string;
    headline: string;
    lead: string;
    cta: string;
    privateLabel: string;
    businessLabel: string;
    detailsLabel: string;
  };
  aiTheatre: {
    kicker: string;
    headline: string;
    leadPrefix: string;
    leadStrong: string;
    leadSuffix: string;
    stats: { label: string; value: string }[];
    ctaPrimary: string;
    ctaSecondary: string;
    url: string;
    workshopHref: string;
    logoAlt: string;
  };
  highlights: {
    kicker: string;
    headline: string;
    lead: string;
    items: {
      tag: string;
      title: string;
      subtitle: string;
      description: string;
      image: string;
      alt: string;
      imageFit?: 'cover' | 'contain';
      linkLabel?: string;
      linkHref?: string;
    }[];
    featured: {
      tag: string;
      title: string;
      subtitle: string;
      description: string;
      points: string[];
      photos: { src: string; alt: string; caption: string }[];
    };
  };
  about: {
    kicker: string;
    headline: string;
    backgroundTitle: string;
    backgroundText: string;
    qualifications: string[];
    experienceTitle: string;
    experienceText: string;
    milestones: { value: string; label: string }[];
    clientsTitle: string;
    clientsSubtitle: string;
    portraitAlt: string;
    portraitCaption: string;
  };
  contact: {
    kicker: string;
    headline: string;
    lead: string;
    emailCta: string;
    copyLabel: (email: string) => string;
    copiedLabel: (email: string) => string;
    mailSubject: string;
    mailBody: string;
    directTitle: string;
    linkedInLabel: string;
    aiTheatreLabel: string;
    locationNote: string;
  };
  footer: {
    tagline: string;
    projectsTitle: string;
    legalTitle: string;
    workshopsLink: string;
    imprintLink: string;
    privacyLink: string;
    switchLabel: string;
    credits: string;
  };
}

export function getSiteStrings(lang: Lang): SiteStrings {
  if (lang === 'en') {
    return {
      nav: {
        subtitle: 'Leadership · Change · Improv · Science',
        services: 'Services',
        science: 'Science & Tech',
        offers: 'Offers',
        workshops: 'Workshops 2027',
        about: 'About',
        aiTheatre: 'AI Theatre',
        cta: 'Get in touch',
        menuOpen: 'Open menu',
        menuClose: 'Close menu',
        skipToMain: 'Skip to main content',
      },
      hero: {
        kicker: 'Organizational change, applied improvisation & science communication',
        headline: 'Making complexity tangible. Turning change into practice.',
        lead: 'I pair grounded corporate leadership and transformation experience with playful lightness — inspiring people to think freshly, collaborate openly, and put change into motion. Equally at home with executive boards, teams, research institutions, and live audiences.',
        ctaPrimary: 'Start a conversation',
        ctaSecondary: 'Explore services',
        facts: [
          'Corporate leader & hands-on change practitioner',
          'Grounded experience meets playful lightness',
          '15+ years of applied improvisation',
          '10+ years of science communication',
        ],
        portraitAlt:
          'Portrait of Stefan Kollmeier — leader, systemic organizational developer, applied improvisation practitioner, and science communicator',
        captionLeft: 'Stefan Kollmeier',
        captionRight: 'Photo: Christian Berlin',
      },
      pillars: {
        kicker: 'Three strengths, one connected approach',
        headline: 'Deep experience meets playful lightness.',
        lead: 'Whether inside a leadership team, a real-world transformation, or a research conference: people feel inspired when serious expertise and lively, human formats come together.',
        items: [
          {
            eyebrow: 'Organization & Leadership',
            title: 'Clarity in leadership, roles, and real change',
            image: '/images/live/corporate-live-experiment.webp',
            alt: 'Interactive leadership and workshop session in a corporate room',
            points: [
              {
                lead: 'Lived leadership:',
                text: 'A corporate leader myself, connecting eye-to-eye with executives, HR, specialist teams, and frontlines.',
              },
              {
                lead: 'Organizational change:',
                text: 'Practical accompaniment of multiple real-world reorganizations around structure, roles, culture, and decisions.',
              },
              {
                lead: 'Coaching & large groups:',
                text: 'Leadership workshops with live conversation simulations plus offsites and town halls for 50–300 participants.',
              },
            ],
            note: 'Grounded in corporate reality — approachable, clear, and effective.',
          },
          {
            eyebrow: 'Applied Improvisation & Serious Games',
            title: 'Inspiring teams through shared experience',
            image: '/images/live/wisag-forumtheater.webp',
            alt: 'Forum theatre workshop on stage at the WISAG EXPO',
            points: [
              {
                lead: 'Experiential workshops:',
                text: 'Interactive sessions on leadership, agility, change, complexity, and cross-functional collaboration.',
              },
              {
                lead: 'Forum theatre:',
                text: 'Making real friction in change and conflict visible on stage so leaders can test new responses safely.',
              },
              {
                lead: 'Serious games & events:',
                text: 'Cooperative games (e.g., Space Ship Challenge), interactive mystery events, and subtle conference walking acts.',
              },
            ],
            note: 'Playful in form, sharp and inspiring in impact.',
          },
          {
            eyebrow: 'Science & Tech Communication',
            title: 'Making research and AI tangible',
            image: '/images/live/science-moderation-iwasaki.webp',
            alt: 'Stefan Kollmeier hosting the international ME/CFS science symposium featuring Prof. Akiko Iwasaki',
            points: [
              {
                lead: 'Science Stories:',
                text: 'Turning complex research and technology roadmaps into memorable live performances (including work with Merck).',
              },
              {
                lead: 'AI Immersion:',
                text: 'Participants become a neural network themselves to feel how language and diffusion models work — and why they hallucinate.',
              },
              {
                lead: 'B2B, science & culture:',
                text: 'Framing complex content, researcher interviews, conference hosting, and interactive science theatre.',
              },
            ],
            note: 'For R&D teams, tech leaders, universities, and festivals.',
          },
        ],
      },
      science: {
        kicker: 'Focus: Science & technology communication',
        headline: 'Telling science with precision — without dumbing it down.',
        lead: 'Trained as an industrial engineer and active as an improviser, I bridge technical depth and human storytelling across corporate R&D, academia, and public stages.',
        contexts: [
          {
            tag: 'B2B & Corporate Tech',
            image: '/images/live/applied-improv-live.webp',
            alt: 'AI Theatre live corporate session in front of screens with an audience',
            title: 'Making complex technology understandable internally and for clients',
            description:
              'Whether engineering, biotech, pharma, industrial deep tech, or AI: we translate complex technical systems, product strategies, and innovations into shared experiences that business units, executives, and customers can genuinely understand and discuss.',
            examples: [
              'Making complex technology & innovation tangible',
              'Tech storytelling (e.g., biotech, engineering, AI)',
              'Interactive formats for clients, sales & specialist teams',
            ],
          },
          {
            tag: 'Business-to-Science',
            image: '/images/live/science-mecfs-symposium.webp',
            alt: 'Stefan Kollmeier presenting the ME/CFS Symposium 2025 – Research',
            title: 'Building bridges between research, industry, and practice',
            description:
              'Academia and industry rarely speak the same language. I design transfer formats, conduct sharp yet warm interviews with researchers, and host symposia at eye level.',
            examples: [
              'Transfer workshops bridging R&D and business',
              'Conference & panel moderation',
              'Science interviews & interactive keynotes',
            ],
          },
          {
            tag: 'Culture & Public',
            image: '/images/live/wissenschaftstheater-buehne.webp',
            alt: 'Ensemble under stage lights performing science and improvisational theatre',
            title: 'Science theatre and lively spaces for public dialogue',
            description:
              'On theatre, festival, and museum stages, interactive performances open up current questions about science, society, and AI in a thoughtful, approachable, and memorable way.',
            examples: [
              'Science Stories live on stage',
              'Theatrical Turing tests with guest experts',
              'Festivals & cultural collaborations',
            ],
          },
        ],
      },
      formats: {
        kicker: 'Selected offers & formats',
        headline: 'Tailored formats for teams, stages, and organizations.',
        lead: 'Every format blends sound organizational experience with playful lightness — adapted to your culture, context, and group size.',
        countSuffix: (visible, total) => `Showing ${visible} of ${total} formats`,
        audienceLabel: 'For:',
        filterAria: 'Filter offers by category',
      },
      workshopsTeaser: {
        kicker: 'Open workshops 2027 · Darmstadt',
        headline: 'A studio for presence, facilitation & AI.',
        lead: 'Dedicated Saturday workshops and compact after-work sessions in small groups — held among other venues at the Kultur einer Digitalstadt studio in Darmstadt (in German; in-house sessions available in English).',
        cta: 'View all 2027 dates & details',
        privateLabel: 'Private',
        businessLabel: 'Company',
        detailsLabel: 'Details',
      },
      aiTheatre: {
        kicker: 'Sister project · AI Theatre',
        headline: 'Theatrical Turing tests for the age of artificial intelligence.',
        leadPrefix: 'Since 2023, the ensemble ',
        leadStrong: 'AI Theatre',
        leadSuffix:
          ' has been putting AI to the live test with “theatrical Turing tests” — exploring collaboration, creativity, leadership, and facilitation to spark honest conversations in boardrooms and theatres alike.',
        stats: [
          { label: 'Active since', value: '2023' },
          { label: 'Formats', value: 'Stage & Lab' },
          { label: 'Languages', value: 'German & English' },
        ],
        ctaPrimary: 'Visit ai-theatre.com',
        ctaSecondary: 'AI Theatre Lab 2027',
        url: 'https://ai-theatre.com/en/',
        workshopHref: '/en/workshops#ai-theatre-lab-afterwork-2027-05',
        logoAlt: 'AI Theatre logo',
      },
      highlights: {
        kicker: 'Selected flagship projects',
        headline: 'Where substance and stagecraft meet.',
        lead: 'Three projects that show how grounded organizational work, live theatre, and bold curiosity create lasting resonance.',
        items: [
          {
            tag: 'International press · ESSEC',
            title: 'AI Theatre in the Financial Times',
            subtitle: 'Executive BrAIn Seminar · December 2026',
            description:
              'Our interactive live experiment on human-AI collaboration at ESSEC Business School was featured in the Financial Times — illustrating how theatre makes AI questions tangible for leaders.',
            image: '/images/live/financial-times-feature.webp',
            alt: 'Excerpt from the Financial Times article featuring AI Theatre',
            linkLabel: 'Visit ai-theatre.com',
            linkHref: 'https://ai-theatre.com/en/',
          },
          {
            tag: 'Corporate · Leadership',
            title: 'WISAG EXPO Forum Theatre',
            subtitle: 'Mainz, Munich & Berlin',
            description:
              'Interactive forum theatre workshops for leaders on the WISAG EXPO stages in three cities — turning real leadership dilemmas into vivid, inspiring moments for reflection.',
            image: '/images/live/wisag-forumtheater.webp',
            alt: 'Forum theatre workshop on stage at the WISAG EXPO',
          },
        ],
        featured: {
          tag: 'Artistic flagship project · Inclusion',
          title: 'Life on Pause',
          subtitle: 'Relaxed Performance & inclusion for people with ME/CFS',
          description:
            'An artistic theatre and improvisation project designed from the ground up as a Relaxed Performance — actively including people living with ME/CFS and other chronic illnesses instead of shutting them out. Cultural spaces become gentler, more accessible, and emotionally resonant for everyone in the room.',
          points: [
            'Relaxed seating with deck chairs, beanbags, and space to lie down or take breaks at any time',
            'Air purifiers and a calm, low-stimulation lighting and sound atmosphere throughout',
            'Centering the lived reality of ME/CFS (such as navigating life at Bell Score 50) with empathy and stage craft',
          ],
          photos: [
            {
              src: '/images/live/life-on-pause-relaxed.webp',
              alt: 'Theatre auditorium set up for a Relaxed Performance with deck chairs, beanbags, air purifiers, and a bed on stage',
              caption: 'Relaxed Performance setup: deck chairs, beanbags & air purifiers',
            },
            {
              src: '/images/live/life-on-pause-stage.webp',
              alt: 'Performer lying on a bed on stage under a projection reading Bell Score 50',
              caption: 'Stage moment: bringing life at Bell Score 50 to the theatre',
            },
          ],
        },
      },
      about: {
        kicker: 'About Stefan',
        headline: 'Sound experience. Playful lightness. Inspiring change.',
        backgroundTitle: 'Background & qualifications',
        backgroundText:
          'I bring the dual perspective of a corporate leader and systemic organizational developer, having accompanied numerous real transformation processes from the inside — from structure and role questions to culture and collaboration. Alongside genuine curiosity for science and technology, I draw on over 15 years of experience in applied improvisation and experiential AI formats. The result: encounters that are analytically grounded and inspire people with playful lightness.',
        qualifications: [
          'Dipl.-Wirtschaftsingenieur (Industrial Engineering, TU Darmstadt)',
          'Certified Systemic Organizational Developer',
          'Agile Coach & UX / Design Thinking Practitioner',
          'Certified Applied Improvisation Practitioner',
        ],
        experienceTitle: 'Experience & network',
        experienceText:
          'More than 15 years of corporate experience in operations, controlling, strategy, and leadership keep every format grounded in reality. For larger simulations, forum theatre, or international productions, I draw on a trusted global network of theatre artists, facilitators, and musicians.',
        milestones: [
          {
            value: '15+ years',
            label: 'Corporate leadership, operations, controlling & strategy',
          },
          {
            value: 'Multiple changes',
            label: 'Real-world organizational transformations accompanied',
          },
          {
            value: '2 festivals & 3 conferences',
            label: 'International improv festivals & Applied Improvisation conferences organized',
          },
          {
            value: 'Global network',
            label: 'Experienced theatre artists, trainers & live musicians',
          },
        ],
        clientsTitle: 'Selected clients & partners',
        clientsSubtitle: 'Business · Science · Culture',
        portraitAlt: 'Smiling portrait of Stefan Kollmeier in a white shirt',
        portraitCaption: 'Stefan Kollmeier · Darmstadt & Rhine-Main',
      },
      contact: {
        kicker: 'Contact',
        headline: 'Let’s have a conversation.',
        lead: 'Whether you are planning an organizational change, a leadership offsite, a forum theatre workshop, a science story, or an AI experience session — send a brief email and I will get back to you personally.',
        emailCta: 'Write an email',
        copyLabel: (email) => `Copy ${email}`,
        copiedLabel: (email) => `Copied ${email}`,
        mailSubject: 'Introductory conversation — stefankollmeier.de',
        mailBody:
          'Hello Stefan,\n\nI would love to schedule a brief, no-obligation conversation regarding:\n\nBest regards,',
        directTitle: 'Direct links',
        linkedInLabel: 'LinkedIn Profile',
        aiTheatreLabel: 'ai-theatre.com',
        locationNote:
          'Based in Darmstadt / Frankfurt area — working across DACH in German and across Europe in English.',
      },
      footer: {
        tagline:
          'Leadership, organizational change, applied improvisation & science communication — Darmstadt & Europe.',
        projectsTitle: 'Links & Profiles',
        legalTitle: 'Pages & Legal',
        workshopsLink: 'Workshops 2027',
        imprintLink: 'Legal Notice (DE)',
        privacyLink: 'Privacy Policy (DE)',
        switchLabel: 'Deutsch',
        credits:
          'Photo credits: Christian Berlin (Impro bewegt) · Roland Lentz · Jens Walther · Klaus Mai · Markus Scholz (marsfoto.de)',
      },
    };
  }

  return {
    nav: {
      subtitle: 'Führung · Wandel · Improv · Science',
      services: 'Leistungen',
      science: 'Science & Tech',
      offers: 'Angebote',
      workshops: 'Workshops 2027',
      about: 'Über mich',
      aiTheatre: 'AI Theatre',
      cta: 'Gespräch anfragen',
      menuOpen: 'Menü öffnen',
      menuClose: 'Menü schließen',
      skipToMain: 'Zum Hauptinhalt springen',
    },
    hero: {
      kicker: 'Organisationswandel, Applied Improvisation & Science-Kommunikation',
      headline: 'Komplexität begreifbar machen. Veränderung spielbar.',
      lead: 'Ich verbinde fundierte Führungs- und Konzernerfahrung mit spielerischer Leichtigkeit – und inspiriere Menschen dazu, gemeinsam neue Wege zu denken und Veränderung wirklich anzugehen. Auf Augenhöhe mit Geschäftsführung, Teams, Wissenschaft und Kultur.',
      ctaPrimary: 'Kennenlernen & Anfragen',
      ctaSecondary: 'Leistungen entdecken',
      facts: [
        'Selbst Führungskraft & anschlussfähig auf allen Ebenen',
        'Fundierte Erfahrung trifft spielerische Leichtigkeit',
        '15+ Jahre Applied Improvisation',
        '10+ Jahre Wissenschaftskommunikation',
      ],
      portraitAlt:
        'Portrait von Stefan Kollmeier — Führungskraft, systemischer Organisationsentwickler, Applied Improvisation Practitioner und Science-Kommunikator',
      captionLeft: 'Stefan Kollmeier',
      captionRight: 'Foto: Christian Berlin',
    },
    pillars: {
      kicker: 'Drei Feldstärken, ein verbundener Ansatz',
      headline: 'Fundierte Erfahrung trifft spielerische Leichtigkeit.',
      lead: 'Ob im Führungskreis, in der Organisationsentwicklung oder auf einer Forschungskonferenz: Menschen lassen sich inspirieren, wenn fachliche Tiefe und lebendige Erfahrung zusammenspielen.',
      items: [
        {
          eyebrow: 'Organisation & Führung',
          title: 'Klarheit in Führung, Rollen & echtem Wandel',
          image: '/images/live/corporate-live-experiment.webp',
          alt: 'Interaktive Führungs- und Workshopsession im Unternehmensraum',
          points: [
            {
              lead: 'Eigene Führungspraxis:',
              text: 'Als Führungskraft im Konzern bin ich auf Augenhöhe mit Geschäftsführung, HR, Fachbereichen und Teams anschlussfähig.',
            },
            {
              lead: 'Organisationsveränderungen:',
              text: 'Praxiserfahrung aus vielen realen Veränderungen rund um Struktur, Rollen, Zusammenarbeit, Kultur und Entscheidungen.',
            },
            {
              lead: 'Coaching & Großgruppen:',
              text: 'Führungskräftetraining mit Live-Gesprächssimulationen sowie Offsites und Kick-offs für 50–300 Teilnehmende.',
            },
          ],
          note: 'Geerdet in Konzernrealität — klar, menschlich und wirksam.',
        },
        {
          eyebrow: 'Applied Improvisation & Serious Games',
          title: 'Mit spielerischer Leichtigkeit inspirieren',
          image: '/images/live/wisag-forumtheater.webp',
          alt: 'Forumtheater-Workshop auf der Bühne der WISAG EXPO',
          points: [
            {
              lead: 'Erlebnisbasierte Workshops:',
              text: 'Lebendige Formate zu Führung, Agilität, Change, Komplexität und vertrauensvoller Zusammenarbeit.',
            },
            {
              lead: 'Forumtheater:',
              text: 'Typische Konflikte und Veränderungshürden werden szenisch sichtbar, damit Teams neue Strategien sicher erproben.',
            },
            {
              lead: 'Serious Games & Events:',
              text: 'Kooperative Spiele (z. B. Space Ship Challenge), interaktive Krimis und fein dosierte Walking Acts.',
            },
          ],
          note: 'Spielerisch in der Form, präzise und inspirierend in der Wirkung.',
        },
        {
          eyebrow: 'Science- & Technik-Kommunikation',
          title: 'Forschung & KI unmittelbar greifbar machen',
          image: '/images/live/science-moderation-iwasaki.webp',
          alt: 'Stefan Kollmeier moderiert das internationale ME/CFS-Wissenschaftssymposium mit Prof. Akiko Iwasaki',
          points: [
            {
              lead: 'Science Stories:',
              text: 'Komplexe Forschung und Technologie als erlebnisreiche Live-Performance aufbereitet (u. a. mit Merck).',
            },
            {
              lead: 'AI Immersion:',
              text: 'Teilnehmende werden selbst zum neuronalen Netz und erleben intuitiv, wie Sprach- und Diffusionsmodelle funktionieren.',
            },
            {
              lead: 'B2B, Wissenschaft & Kultur:',
              text: 'Übersetzung komplexer Themen, Interviews mit Forschenden, Konferenzmoderation und interaktives Wissenschaftstheater.',
            },
          ],
          note: 'Für F&E, Tech-Verantwortliche, Hochschulen und Festivals.',
        },
      ],
    },
    science: {
      kicker: 'Fokus: Science- & Technik-Kommunikation',
      headline: 'Wissenschaft präzise erzählen — ohne sie zu vereinfachen.',
      lead: 'Als Wirtschaftsingenieur und Impro-Performer verbinde ich technisches Verständnis mit szenischer Dramaturgie — von F&E-Abteilungen bis zum Kulturfestival.',
      contexts: [
        {
          tag: 'B2B & Corporate Tech',
          image: '/images/live/applied-improv-live.webp',
          alt: 'AI Theatre Live-Session im Unternehmensraum vor den Screens mit Publikum',
          title: 'Technologien intern & bei Kunden greifbar machen',
          description:
            'Ob Ingenieurwesen, Biotech, Pharma, industrielle Hochtechnologie oder KI: Komplexe technische Zusammenhänge, Produktstrategien und Innovationen übersetzen wir in erlebbare Formate, die Fachbereiche, Management und Kunden wirklich verstehen und diskutieren können.',
          examples: [
            'Komplexe Technik & Innovation greifbar machen',
            'Technologie-Storytelling (z. B. Biotech, Engineering, KI)',
            'Interaktive Formate für Kunden, Vertrieb & Fachbereiche',
          ],
        },
        {
          tag: 'Business-to-Science',
          image: '/images/live/science-mecfs-symposium.webp',
          alt: 'Stefan Kollmeier moderiert das ME/CFS Symposium 2025 – Research',
          title: 'Brücken bauen zwischen Forschung, Industrie & Anwendung',
          description:
            'Forschungsergebnisse und industrielle Fragestellungen sprechen oft unterschiedliche Sprachen. Ich entwickle Transfer-Formate, führe präzise Interviews mit Forschenden und moderiere Symposien auf Augenhöhe.',
          examples: [
            'Transfer-Workshops F&E ↔ Business',
            'Konferenz- & Podiumsmoderation',
            'Wissenschafts-Interviews & Keynotes',
          ],
        },
        {
          tag: 'Kultur & Öffentlichkeit',
          image: '/images/live/wissenschaftstheater-buehne.webp',
          alt: 'Ensemble im Scheinwerferlicht beim Wissenschafts- und Improvisationstheater',
          title: 'Wissenschaftstheater & lebendige Wissensräume',
          description:
            'Auf Festival-, Theater- und Museumsbühnen entstehen interaktive Performances, die aktuelle Fragen zu Forschung, Gesellschaft und KI für ein breites Publikum sinnlich, klug und nahbar eröffnen.',
          examples: [
            'Science Stories live auf der Bühne',
            'Theatrale Turing Tests mit Gästen',
            'Festivals & Kulturkooperationen',
          ],
        },
      ],
    },
    formats: {
      kicker: 'Ausgewählte Angebote & Formate',
      headline: 'Maßgeschneiderte Formate für Teams, Bühnen & Großgruppen.',
      lead: 'Jedes Format verbindet fundierte Erfahrung mit spielerischer Leichtigkeit — zugeschnitten auf Ihre Situation, Kultur und Gruppengröße.',
      countSuffix: (visible, total) => `${visible} von ${total} Angeboten`,
      audienceLabel: 'Für:',
      filterAria: 'Angebote nach Kategorie filtern',
    },
    workshopsTeaser: {
      kicker: 'Offene Workshops 2027 · Darmstadt',
      headline: 'Werkstatt für Präsenz, Moderation & KI.',
      lead: 'Feste Samstags-Workshops und kompakte After-Work-Formate in kleiner Gruppe — u. a. im Atelier von Kultur einer Digitalstadt in Darmstadt.',
      cta: 'Alle Termine & Infos 2027',
      privateLabel: 'Privat',
      businessLabel: 'Unternehmen',
      detailsLabel: 'Details',
    },
    aiTheatre: {
      kicker: 'Schwesterprojekt · AI Theatre',
      headline: 'Theatrale Turing Tests für die Ära der Künstlichen Intelligenz.',
      leadPrefix: 'Seit 2023 testet das Ensemble ',
      leadStrong: 'AI Theatre',
      leadSuffix:
        ' mit „theatralen Turing Tests“ die Grenzen von KI in Kollaboration, Kreativität, Führung und Facilitation — um Künstliche Intelligenz in Unternehmen und auf Theaterbühnen offen, kritisch und spielerisch besprechbar zu machen.',
      stats: [
        { label: 'Aktiv seit', value: '2023' },
        { label: 'Setup', value: 'Bühne & Lab' },
        { label: 'Sprachen', value: 'Deutsch & Englisch' },
      ],
      ctaPrimary: 'Zu ai-theatre.com',
      ctaSecondary: 'AI Theatre Lab 2027',
      url: 'https://ai-theatre.com/',
      workshopHref: '/workshops#ai-theatre-lab-afterwork-2027-05',
      logoAlt: 'Logo von AI Theatre',
    },
    highlights: {
      kicker: 'Ausgewählte Leuchtturmprojekte',
      headline: 'Wo Substanz und Bühne zusammenkommen.',
      lead: 'Drei Projekte, die zeigen, wie fundierte Arbeit, Live-Theater und spielerische Leichtigkeit echte Resonanz erzeugen.',
      items: [
        {
          tag: 'Internationale Presse · ESSEC',
          title: 'AI Theatre in der Financial Times',
          subtitle: 'Executive BrAIn Seminar · Dezember 2026',
          description:
            'Unser interaktives Live-Experiment zur Mensch-KI-Kollaboration an der ESSEC Business School wurde in der Financial Times gefeatured — als Beispiel dafür, wie Theater KI-Fragen für Führungskräfte greifbar macht.',
          image: '/images/live/financial-times-feature.webp',
          alt: 'Ausschnitt aus dem Financial-Times-Artikel über AI Theatre',
          linkLabel: 'Zu ai-theatre.com',
          linkHref: 'https://ai-theatre.com/',
        },
        {
          tag: 'Corporate · Führung',
          title: 'WISAG EXPO Forumtheater',
          subtitle: 'Mainz, München & Berlin',
          description:
            'Interaktive Forumtheater-Workshops für Führungskräfte auf der großen Bühne der WISAG EXPO in Mainz, München und Berlin — reale Führungssituationen lebendig und inspirierend erlebbar gemacht.',
          image: '/images/live/wisag-forumtheater.webp',
          alt: 'Forumtheater-Workshop auf der Bühne der WISAG EXPO',
        },
      ],
      featured: {
        tag: 'Künstlerisches Leuchtturmprojekt · Inklusion',
        title: 'Life on Pause',
        subtitle: 'Relaxed Performance & Inklusion von ME/CFS-Betroffenen',
        description:
          'Ein künstlerisches Theater- und Improvisationsprojekt, das konsequent als Relaxed Performance gedacht ist und Menschen mit ME/CFS sowie anderen chronischen Erkrankungen aktiv einbezieht. Statt auszugrenzen, schafft der Abend echte Teilhabe, eine reizarme Atmosphäre und spürbares gegenseitiges Verständnis.',
        points: [
          'Flexible Sitz- und Liegemöglichkeiten mit Liegestühlen, Sitzsäcken und jederzeitigen Pausen',
          'Luftfilter im Raum sowie eine bewusste, reizarme Licht- und Tonatmosphäre',
          'Sichtbarmachen der Lebensrealität von Betroffenen (u. a. Leben mit Bell Score 50) mit Würde und Tiefe',
        ],
        photos: [
          {
            src: '/images/live/life-on-pause-relaxed.webp',
            alt: 'Theaterraum eingerichtet als Relaxed Performance mit Liegestühlen, Sitzsäcken, Luftfiltern und Bett auf der Bühne',
            caption: 'Relaxed Performance: Liegestühle, Sitzsäcke & Luftfilter',
          },
          {
            src: '/images/live/life-on-pause-stage.webp',
            alt: 'Darstellerin liegt auf einem Bett auf der Bühne unter der Projektion Bell Score 50',
            caption: 'Bühnenszene: Lebensrealität mit Bell Score 50',
          },
        ],
      },
    },
    about: {
      kicker: 'Über mich & Profil',
      headline: 'Fundierte Erfahrung. Spielerische Leichtigkeit. Echte Inspiration.',
      backgroundTitle: 'Hintergrund & Qualifikationen',
      backgroundText:
        'Ich bringe die Doppelperspektive als Führungskraft und systemischer Organisationsentwickler mit und habe zahlreiche reale Transformationsprozesse von innen heraus begleitet – von Struktur- und Rollenfragen bis zu Kultur und Zusammenarbeit. Hinzu kommen echte Neugier auf Wissenschaft und Technologie sowie über 15 Jahre Erfahrung in Applied Improvisation und erlebnisbasierten KI-Formaten. Das Ergebnis: Begegnungen, die analytisch fundiert sind und Menschen mit spielerischer Leichtigkeit inspirieren.',
      qualifications: [
        'Dipl.-Wirtschaftsingenieur (TU Darmstadt)',
        'Zertifizierter Systemischer Organisationsentwickler',
        'Agile Coach & UX / Design Thinking Practitioner',
        'Certified Applied Improvisation Practitioner',
      ],
      experienceTitle: 'Erfahrung & Netzwerk',
      experienceText:
        'Über 15 Jahre Konzern-, Operations-, Controlling- und Strategieerfahrung bilden das Fundament für realistische, anschlussfähige Konzepte. Für größere Simulationen, Forumtheater oder internationale Produktionen arbeite ich mit einem gewachsenen weltweiten Netzwerk aus Theaterkünstler:innen, Trainer:innen und Musiker:innen.',
      milestones: [
        {
          value: '15+ Jahre',
          label: 'Konzern-, Führungs-, Operations-, Controlling- & Strategieerfahrung',
        },
        {
          value: 'Viele Veränderungen',
          label: 'Reale Organisationsveränderungen praktisch begleitet',
        },
        {
          value: '2 Festivals & 3 Konferenzen',
          label: 'Internationale Impro-Festivals & Applied-Improv-Konferenzen mitorganisiert',
        },
        {
          value: 'Weltweit',
          label: 'Netzwerk an professionellen Theaterkünstler:innen & Musiker:innen',
        },
      ],
      clientsTitle: 'Ausgewählte Kunden & Partner',
      clientsSubtitle: 'Wirtschaft · Wissenschaft · Kultur',
      portraitAlt: 'Freundliches Portrait von Stefan Kollmeier im weißen Hemd',
      portraitCaption: 'Stefan Kollmeier · Darmstadt & Rhein-Main',
    },
    contact: {
      kicker: 'Kontakt',
      headline: 'Lassen Sie uns ins Gespräch kommen.',
      lead: 'Ob konkrete Organisationsveränderung, Führungskräfte-Offsite, Forumtheater, Science-Story oder ein inspirierendes KI-Format: Eine kurze E-Mail genügt, ich melde mich zeitnah persönlich zurück.',
      emailCta: 'E-Mail schreiben',
      copyLabel: (email) => `${email} kopieren`,
      copiedLabel: (email) => `${email} kopiert`,
      mailSubject: 'Unverbindliches Erstgespräch — stefankollmeier.de',
      mailBody:
        'Hallo Stefan,\n\nich interessiere mich für ein unverbindliches Kennenlernen / ein Format zum Thema:\n\nViele Grüße',
      directTitle: 'Direktlinks',
      linkedInLabel: 'LinkedIn Profil',
      aiTheatreLabel: 'ai-theatre.com',
      locationNote:
        'Standort: Darmstadt / Rhein-Main · tätig im gesamten DACH-Raum sowie auf Englisch in Europa.',
    },
    footer: {
      tagline:
        'Führung, Organisationsentwicklung, Applied Improvisation & Science-Kommunikation — Darmstadt & Europa.',
      projectsTitle: 'Links & Profile',
      legalTitle: 'Seiten & Rechtliches',
      workshopsLink: 'Workshops 2027',
      imprintLink: 'Impressum',
      privacyLink: 'Datenschutz',
      switchLabel: 'English',
      credits:
        'Bildnachweise: Christian Berlin (Impro bewegt) · Roland Lentz · Jens Walther · Klaus Mai · Markus Scholz (marsfoto.de)',
    },
  };
}
